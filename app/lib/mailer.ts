import nodemailer from "nodemailer";
import { contact } from "../content";
import type { EmailDeliveryState, TrialRequestRecord } from "./trial-store";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildWhatsAppReplyLink(record: TrialRequestRecord): string {
  const digits = `${record.countryDialCode}${record.whatsapp}`.replace(/\D/g, "");
  const greeting = encodeURIComponent(
    `Assalamu Alaikum ${record.firstName}, this is The Sheikh Academy confirming your two free 30-minute trial classes for ${record.course} (Ref: ${record.reference}). What times work best for you?`,
  );
  return digits ? `https://wa.me/${digits}?text=${greeting}` : contact.whatsapp;
}

function buildEmailHtml(record: TrialRequestRecord): string {
  const fullName = escapeHtml(`${record.firstName} ${record.lastName}`);
  const waLink = buildWhatsAppReplyLink(record);
  const rows: [string, string][] = [
    ["Reference", record.reference],
    ["Student Name", `${record.firstName} ${record.lastName}`],
    ["Course", record.course],
    ["Student Gender", record.studentGender],
    ["Preferred Tutor", `${record.tutorGender} Tutor`],
    ["Student Age", `${record.studentAge} years`],
    ["Email", record.email],
    ["Country", `${record.countryName} (${record.countryDialCode})`],
    ["WhatsApp", `${record.countryDialCode} ${record.whatsapp}`],
    ["Time Zone", record.timezone || "Not detected"],
    ["Notes", record.note || "—"],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e6e2d5;color:#4b6056;font-size:13px;font-weight:700;width:36%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e6e2d5;color:#083a2c;font-size:14px;font-weight:600;">${escapeHtml(val)}</td>
        </tr>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f6f2e8;font-family:Arial,Helvetica,sans-serif;color:#083a2c;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4decb;">
      <tr>
        <td style="background:#042a1f;padding:24px 28px;border-bottom:3px solid #f7cd73;">
          <div style="color:#f7cd73;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">The Sheikh Academy · New Free Trial</div>
          <h1 style="margin:8px 0 0;color:#fffcf3;font-size:22px;font-weight:600;">${fullName}</h1>
          <div style="margin-top:6px;color:#d0e2d7;font-size:13px;">${escapeHtml(record.course)} · Ref ${escapeHtml(record.reference)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${rowsHtml}
          </table>
          <div style="margin-top:22px;text-align:center;">
            <a href="${escapeHtml(waLink)}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#f4ba4b;color:#102f21;text-decoration:none;font-weight:700;font-size:14px;">Reply on WhatsApp →</a>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 28px;background:#faf7ef;color:#5c6f65;font-size:12px;text-align:center;">
          Saved to Dashboard · Submitted at ${escapeHtml(record.createdAt)}
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText(record: TrialRequestRecord): string {
  return [
    `New Free Trial Request — The Sheikh Academy (${record.reference})`,
    `Student: ${record.firstName} ${record.lastName}`,
    `Course: ${record.course}`,
    `Student Gender: ${record.studentGender}`,
    `Preferred Tutor: ${record.tutorGender}`,
    `Student Age: ${record.studentAge}`,
    `Email: ${record.email}`,
    `Country: ${record.countryName} (${record.countryDialCode})`,
    `WhatsApp: ${record.countryDialCode} ${record.whatsapp}`,
    `Time Zone: ${record.timezone || "Not detected"}`,
    `Notes: ${record.note || "None"}`,
    `Submitted At: ${record.createdAt}`,
  ].join("\n");
}

export async function sendTrialNotificationEmail(
  record: TrialRequestRecord,
): Promise<{ state: EmailDeliveryState; error?: string }> {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.trim();
  const to = process.env.TRIAL_NOTIFY_EMAIL?.trim() || contact.email;

  if (!user || !pass) {
    console.info(
      `[trial-mailer] Request ${record.reference} saved to dashboard store. Configure GMAIL_USER and GMAIL_APP_PASSWORD in .env.local to deliver Gmail notifications to ${to}.`,
    );
    return { state: "skipped_unconfigured" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"The Sheikh Academy" <${user}>`,
      to,
      replyTo: record.email,
      subject: `New Free Trial [${record.reference}] — ${record.firstName} ${record.lastName} (${record.course})`,
      text: buildEmailText(record),
      html: buildEmailHtml(record),
    });

    return { state: "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown SMTP error";
    console.error(`[trial-mailer] Failed to send ${record.reference}:`, message);
    return { state: "failed", error: message };
  }
}
