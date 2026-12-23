import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { sendTrialNotificationEmail } from "../../lib/mailer";
import { checkTrialPhone } from "../../lib/trial-phone";
import {
  listTrialRequests,
  saveTrialRequest,
  updateTrialEmailDelivery,
  type GenderOption,
} from "../../lib/trial-store";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;
const rateBuckets = new Map<string, number[]>();

function jsonNoStore(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function parseGender(value: unknown): GenderOption | null {
  if (value === "Male" || value === "Female") return value;
  return null;
}

function clientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return true;
}

function safeSecretEqual(expected: string, provided: string): boolean {
  const a = createHash("sha256").update(expected, "utf8").digest();
  const b = createHash("sha256").update(provided, "utf8").digest();
  return timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  const secret =
    process.env.DASHBOARD_SECRET?.trim() || process.env.REVALIDATE_SECRET?.trim();
  if (!secret) {
    return jsonNoStore(
      { ok: false, error: "Dashboard API secret is not configured." },
      503,
    );
  }
  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token || !safeSecretEqual(secret, token)) {
    return jsonNoStore({ ok: false, error: "Unauthorized." }, 401);
  }

  const items = await listTrialRequests();
  return jsonNoStore({ ok: true, count: items.length, items }, 200);
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request);
  if (!checkRateLimit(ip)) {
    return jsonNoStore(
      { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
      429,
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return jsonNoStore({ ok: false, error: "Invalid request payload." }, 400);
  }

  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;

  // Honeypot field for bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return jsonNoStore({ ok: true, reference: "TSA-OK" }, 200);
  }

  const firstName = cleanText(body.firstName, 60);
  const lastName = cleanText(body.lastName, 60);
  const studentGender = parseGender(body.studentGender);
  const tutorGender = parseGender(body.tutorGender);
  const email = cleanText(body.email, 120).toLowerCase();
  const phone = checkTrialPhone(
    typeof body.whatsapp === "string" && body.whatsapp.length <= 64 ? body.whatsapp : "",
    typeof body.countryCode === "string" ? body.countryCode : "",
  );
  const course = cleanText(body.course, 100);
  const note = cleanText(body.note, 600);
  const timezone = cleanText(body.timezone, 64);
  const parsedAge = Number(body.studentAge);

  const fieldErrors: Record<string, string> = {};
  if (firstName.length < 2) fieldErrors.firstName = "Please enter your first name.";
  if (lastName.length < 2) fieldErrors.lastName = "Please enter your last name.";
  if (!studentGender) fieldErrors.studentGender = "Select student gender.";
  if (!tutorGender) fieldErrors.tutorGender = "Select preferred tutor gender.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!phone.valid) fieldErrors.whatsapp = phone.error;
  else if (body.countryDialCode !== phone.dial) fieldErrors.countryDialCode = "Check the calling code.";
  if (!Number.isInteger(parsedAge) || parsedAge < 3 || parsedAge > 100) {
    fieldErrors.studentAge = "Enter an age between 3 and 100.";
  }
  if (!course) fieldErrors.course = "Please choose a course.";

  if (!phone.valid || Object.keys(fieldErrors).length > 0) {
    return jsonNoStore(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors },
      400,
    );
  }

  // The existing local store is not durable on Vercel. Never pretend that a
  // submission has been saved if persistence fails; let the UI offer a direct
  // handoff to the academy while the approved dashboard integration is pending.
  let saved: Awaited<ReturnType<typeof saveTrialRequest>>;
  try {
    saved = await saveTrialRequest({
    firstName,
    lastName,
    studentGender: studentGender!,
    tutorGender: tutorGender!,
    email,
    countryName: phone.countryName,
    countryDialCode: phone.dial,
    whatsapp: phone.national,
    studentAge: parsedAge,
    course,
    note,
    timezone,
  });

  } catch {
    return jsonNoStore({ ok: false, error: "We could not confirm your request online. Please contact the academy directly using the options below." }, 503);
  }
  const { record, duplicate } = saved;

  if (duplicate) {
    return jsonNoStore(
      {
        ok: true,
        duplicate: true,
        id: record.id,
        reference: record.reference,
        emailDelivery: record.emailDelivery,
        createdAt: record.createdAt,
      },
      200,
    );
  }

  const mailResult = await sendTrialNotificationEmail(record);
  await updateTrialEmailDelivery(record.id, mailResult.state, mailResult.error);

  return jsonNoStore(
    {
      ok: true,
      id: record.id,
      reference: record.reference,
      savedToDashboard: true,
      emailDelivery: mailResult.state,
      createdAt: record.createdAt,
    },
    201,
  );
}
