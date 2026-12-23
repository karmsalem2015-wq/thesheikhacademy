import { ArrowUpRight, Mail, MessageCircle, Phone, Clock, ShieldCheck } from "lucide-react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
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
          <p className="contact-lead" data-reveal="up" data-delay="2">Tell us about your learning goals. Our team is available online 24/7 to help with courses and schedules.</p>
        </div>
      </div>
      <div className="shell inner-content">
        <div className="booking-page contact-form-wrap" data-stage="">
          <div className="booking-info">
            <div className="label" data-reveal="up">We're here to help</div>
            <h2 data-reveal="heading">Let’s <em>get in touch</em></h2>
            <ul className="booking-benefits">
              <li><Clock aria-hidden="true"/><div><strong>Online contact available 24/7</strong><p>Send a message at a time that works for you and include your time zone.</p></div></li>
              <li><ShieldCheck aria-hidden="true"/><div><strong>Two free, no-obligation lessons</strong><p>We’ll match you with an available teacher and agree on a schedule together.</p></div></li>
            </ul>
          </div>
          <TrialConcierge contact={contact} programs={programs} dialCodes={dialCodes}/>
        </div>
        <section className="contact-methods" aria-labelledby="contact-methods-title" data-stage="">
          <div className="academy-section-heading">
            <div className="label">Direct contact</div>
            <h2 id="contact-methods-title">Other ways to <em>reach us</em></h2>
          </div>
          <div className="contact-method-grid">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="contact-method-card" data-reveal-self="card">
              <div className="contact-method-head"><span className="academy-icon"><MessageCircle aria-hidden="true"/></span><h3>WhatsApp</h3><ArrowUpRight aria-hidden="true" size={18}/></div>
              <p>{telephone ?? "Message the academy"}</p>
            </a>
            <a href={"mailto:" + contact.email} className="contact-method-card" data-reveal-self="card">
              <div className="contact-method-head"><span className="academy-icon"><Mail aria-hidden="true"/></span><h3>Email</h3><ArrowUpRight aria-hidden="true" size={18}/></div>
              <p>{contact.email}</p>
            </a>
            {telephone && <a href={"tel:" + telephone} className="contact-method-card" data-reveal-self="card">
              <div className="contact-method-head"><span className="academy-icon"><Phone aria-hidden="true"/></span><h3>Phone</h3><ArrowUpRight aria-hidden="true" size={18}/></div>
              <p>{telephone}</p>
            </a>}
          </div>
        </section>
      </div>
    </InnerPage>
  );
}
