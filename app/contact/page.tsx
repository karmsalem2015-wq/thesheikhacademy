import { ArrowRight, ArrowUpRight, Globe, Mail, MessageCircle, Phone, Clock, ShieldCheck, Users } from "lucide-react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
import TrialConcierge from "../trial-concierge";
import { pageMetadata, siteUrl } from "../seo";

export const revalidate = 86400;
export const metadata = pageMetadata("Contact Us | The Sheikh Academy", "Contact The Sheikh Academy about courses, tutors, schedules and your two free trial lessons.", "/contact/");
const dialCodes = getCountries().map(code => [code, "+" + getCountryCallingCode(code)] as const);

export default async function Contact() {
  const { contact, programs } = await getSiteSharedData();
  const digits = contact.whatsapp.match(/wa\.me\/(\d+)/)?.[1];
  const telephone = digits ? "+" + digits : null;
  const methods = [
    ...(telephone ? [{ title: "Phone", label: telephone, href: "tel:" + telephone, Icon: Phone }] : []),
    { title: "Email", label: contact.email, href: "mailto:" + contact.email, Icon: Mail },
    { title: "Website", label: new URL(siteUrl).hostname, href: "/", Icon: Globe },
  ];
  return (
    <InnerPage page="contact">
      <div className="inner-banner" data-stage="">
        <div className="shell contact-heading">
          <div>
            <div className="eyebrow" data-reveal="up">Contact us</div>
            <h1 data-reveal="heading" data-delay="1">Talk to <em>our team</em></h1>
            <p className="contact-lead" data-reveal="up" data-delay="2">Need help choosing a course, finding a teacher or changing a lesson time? Send us a message anytime. Include your time zone so we can suggest a schedule that works for you.</p>
          </div>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="control gold">
            <MessageCircle size={20} aria-hidden="true" /> Chat on WhatsApp
          </a>
        </div>
      </div>
      <address className="shell contact-method-grid" aria-label="Direct contact">
        {methods.map(({ title, label, href, Icon }) => (
          <a key={title} href={href} className="contact-method-card">
            <span className="academy-icon"><Icon aria-hidden="true" /></span>
            <span><strong>{title}</strong>{label}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </address>
      <div className="shell inner-content">
        <div className="booking-page contact-form-wrap" data-stage="">
          <div className="booking-info">
            <div className="label" data-reveal="up">Free trial</div>
            <h2 data-reveal="heading">Your first <em>two lessons</em></h2>
            <ul className="booking-benefits">
              <li><Users aria-hidden="true"/><div><strong>Tell us about the student</strong><p>Choose a course and tell us the student’s age. You can request a male or female teacher.</p></div></li>
              <li><Clock aria-hidden="true"/><div><strong>Agree on a time</strong><p>We’ll contact you to confirm an available teacher and arrange two 30-minute lessons in your time zone. We’ll send you a private Zoom link.</p></div></li>
              <li><ShieldCheck aria-hidden="true"/><div><strong>Decide after the trial</strong><p>Discuss your level and weekly schedule with the teacher. You can try both lessons without a card or a commitment to continue.</p></div></li>
            </ul>
            <a href="/courses/" className="text-link">Compare courses <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <TrialConcierge contact={contact} programs={programs} dialCodes={dialCodes}/>
        </div>
        <section className="contact-support" aria-labelledby="student-support">
          <div>
            <h2 id="student-support">Already taking <em>lessons?</em></h2>
            <p>For a missing Zoom link or a schedule change, message us with your course, lesson date and local time. If you need to reschedule, let us know in advance so we can check your teacher’s availability.</p>
          </div>
          <a href={"mailto:" + contact.email + "?subject=Lesson%20support"} className="text-link"><Mail size={18} aria-hidden="true" /> Email student support</a>
        </section>
      </div>
    </InnerPage>
  );
}
