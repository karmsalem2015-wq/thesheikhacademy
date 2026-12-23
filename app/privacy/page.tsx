import PolicyPage from "../policy-page";
import { pageMetadata } from "../seo";
export const metadata = pageMetadata("Privacy Policy | The Sheikh Academy", "Information about the personal details provided through The Sheikh Academy's trial request form and how to contact the academy.", "/privacy/");
export default function Privacy() {
  return <PolicyPage title="Privacy Policy" intro="Information about the personal details you share when contacting the academy or requesting trial lessons." sections={[
    {title:"Information you provide",body:"The trial request form asks for the student's name, age, gender, preferred tutor gender, course, email address, country and WhatsApp number, with an optional note. Please provide only details needed to arrange the lessons. A parent or guardian should submit a request on behalf of a child."},
    {title:"How the information is used",body:"These details are used to respond to your request, discuss your learning needs and coordinate a suitable teacher and class schedule. The academy may use your stated contact methods to follow up about your request."},
    {title:"Payments and external services",body:"The website does not request a payment card or collect payment. Payment arrangements are agreed directly with the academy. Links to WhatsApp, email and social platforms open their own services; those services have their own privacy notices."},
    {title:"Questions and your personal information",body:"You can contact the academy to ask about the information you have provided, request a correction or ask about deletion and any applicable privacy rights. The academy will handle requests in accordance with applicable requirements."}
  ]}/>;
}
