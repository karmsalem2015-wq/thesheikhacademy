import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { CheckCircle2, CalendarCheck, ShieldCheck, Gift, MessageCircle } from "lucide-react";
import InnerPage from "../inner-page";
import TrialConcierge from "../trial-concierge";
import { getSiteSharedData } from "../site-data";
import { pageMetadata } from "../seo";
import "../inner-page.css";

export const revalidate = 86400;
export const metadata = pageMetadata("Book Two Free Trial Lessons | The Sheikh Academy", "Request two free 30-minute Quran, Arabic or Islamic studies lessons. No card or payment required; agree a schedule and plan with your teacher.", "/book/");
const dialCodes = getCountries().map(code => [code, "+" + getCountryCallingCode(code)] as const);

export default async function Booking() {
  const { contact, programs } = await getSiteSharedData();
  return (
    <InnerPage page="book">
      <div className="inner-banner" data-stage="">
        <div className="shell">
          <div className="eyebrow" data-reveal="up">Your first step</div>
          <h1 data-reveal="heading">Book your <em>free trial</em></h1>
          <p className="contact-lead" data-reveal="up">Two free 30-minute lessons. No payment method, no card and no obligation to subscribe.</p>
        </div>
      </div>
      <section className="shell inner-content booking-page booking-route">
        <TrialConcierge contact={contact} programs={programs} dialCodes={dialCodes} readBookingSelection/>
        <div className="booking-info">
          <div className="label">What to expect</div>
          <h2>Find the right <em>learning plan</em></h2>
          <ul className="booking-benefits">
            <li><Gift aria-hidden="true"/><div><strong>Two free lessons</strong><p>Meet your teacher and discuss your goals, level and preferred course.</p></div></li>
            <li><CalendarCheck aria-hidden="true"/><div><strong>Flexible scheduling</strong><p>Agree the days and times that suit you and your teacher.</p></div></li>
            <li><CheckCircle2 aria-hidden="true"/><div><strong>Choose your plan afterwards</strong><p>Discuss the course, schedule and paid plan before deciding whether to continue.</p></div></li>
            <li><ShieldCheck aria-hidden="true"/><div><strong>No card required</strong><p>No payments are collected by this website.</p></div></li>
          </ul>
          <a className="text-link" href="/pricing/">View plans and prices</a>
          <a className="text-link" href={"mailto:" + contact.email}>Contact by email</a>
          <a className="text-link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>Ask us on WhatsApp</a>
        </div>
      </section>
    </InnerPage>
  );
}
