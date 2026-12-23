import { ArrowUpRight, Mail, MessageCircle, CalendarDays } from "lucide-react";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
import SocialLinks from "../social-links";

export const revalidate = 86400;
export const metadata = {
  title: "Contact Us | The Sheikh Academy",
  description: "Contact The Sheikh Academy about classes, tutor preferences, schedules or your two free trial lessons.",
};

export default async function Contact() {
  const { contact } = await getSiteSharedData();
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
            <p>Ask a quick question about a teacher, a course or a change to your schedule.</p>
            <span>Chat on WhatsApp <ArrowUpRight size={18} /></span>
          </a>
          <a href={"mailto:" + contact.email} data-reveal-self="card">
            <Mail /><h2>Email</h2>
            <p>Share your learning goals or ask about lesson plans for your family.</p>
            <span>{contact.email} <ArrowUpRight size={18} /></span>
          </a>
          <a href="/#trial" data-reveal-self="card">
            <CalendarDays /><h2>Book a Free Trial</h2>
            <p>Request two free 30-minute classes. We’ll contact you within 24 hours to confirm a time.</p>
            <span>Open the trial form <ArrowUpRight size={18} /></span>
          </a>
        </div>
        <div className="contact-follow" data-stage="">
          <h2 data-reveal="heading">Follow the academy</h2>
          <div data-reveal="up" data-delay="1">
            <SocialLinks social={contact} className="founder-social-bar" />
          </div>
        </div>
      </div>
    </InnerPage>
  );
}
