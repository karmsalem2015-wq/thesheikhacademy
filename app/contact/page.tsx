import { ArrowUpRight, Mail, MessageCircle, CalendarDays, Phone, Clock, ShieldCheck } from "lucide-react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
import SocialLinks from "../social-links";
import TrialConcierge from "../trial-concierge";
import { pageMetadata } from "../seo";

export const revalidate = 86400;
export const metadata = pageMetadata("Contact Us | The Sheikh Academy", "Contact The Sheikh Academy about courses, tutors, schedules and your two free trial lessons.", "/contact/");
const dialCodes = getCountries().map(code => [code, "+" + getCountryCallingCode(code)] as const);

export default async function Contact() {
  const { contact, programs } = await getSiteSharedData();
  const digits = contact.whatsapp.match(/wa\.me\/(\d+)/)?.[1];
  const telephone = digits ? "+" + digits : null;
  return (
    <InnerPage page="contact">
      <div className="inner-banner" data-stage="">
        <div className="shell">
          <div className="eyebrow" data-reveal="up">Contact us</div>
          <h1 data-reveal="heading" data-delay="1">Talk to <em>our team</em></h1>
          <p className="contact-lead" data-reveal="up" data-delay="2">Tell us who the lessons are for, what you’d like to study and which times work for you. Include your time zone so we can help you find a class.</p>
        </div>
      </div>
      <div className="shell inner-content">
        <div className="info-grid contact-options">
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" data-reveal-self="card">
            <MessageCircle /><h2>WhatsApp</h2>
            <p>Ask our academy team about courses and schedules.</p>
            <span>Chat on WhatsApp <ArrowUpRight size={18} /></span>
          </a>
          <a href={"mailto:" + contact.email} data-reveal-self="card">
            <Mail /><h2>Email</h2>
            <p>Share your learning goals or ask about lesson plans for your family.</p>
            <span>{contact.email} <ArrowUpRight size={18} /></span>
          </a>
          {telephone && <a href={"tel:" + telephone} data-reveal-self="card">
            <Phone/><h2>Phone</h2>
            <p>Contact the academy using our published number.</p>
            <span>{telephone}<ArrowUpRight size={18}/></span>
          </a>}
          <a href="/book/" data-reveal-self="card">
            <CalendarDays /><h2>Book a Free Trial</h2>
            <p>Request two free 30-minute classes. No card or payment required.</p>
            <span>Open the booking page <ArrowUpRight size={18} /></span>
          </a>
        </div>
        <div className="booking-page contact-form-wrap" data-stage="">
          <div className="booking-info">
            <div className="label" data-reveal="up">We're here to help</div>
            <h2 data-reveal="heading">Let’s <em>get in touch</em></h2>
            <ul className="booking-benefits">
              <li><Clock aria-hidden="true"/><div><strong>Online contact available 24/7</strong><p>Send a message at a time that works for you and include your time zone.</p></div></li>
              <li><ShieldCheck aria-hidden="true"/><div><strong>Two free, no-obligation lessons</strong><p>We’ll match you with an available teacher and agree on a schedule together.</p></div></li>
            </ul>
            <SocialLinks social={contact} className="founder-social-bar" />
          </div>
          <TrialConcierge contact={contact} programs={programs} dialCodes={dialCodes}/>
        </div>
      </div>
    </InnerPage>
  );
}
