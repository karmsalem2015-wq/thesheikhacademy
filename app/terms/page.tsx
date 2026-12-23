import PolicyPage from "../policy-page";
import { pageMetadata } from "../seo";
export const metadata=pageMetadata("Terms of Learning | The Sheikh Academy","Terms for free trial lessons, lesson schedules and payment arrangements.","/terms/");
export default function Terms() {
  return <PolicyPage title="Terms of Learning" intro="How trial lessons, scheduling and paid lessons are arranged with The Sheikh Academy." sections={[
    {title:"Two free trial lessons",body:"Each trial request is for two free 30-minute lessons. No card or other payment method is required and there is no obligation to subscribe. Trial times are confirmed by the academy."},
    {title:"Your study plan",body:"During the trial lessons, you and your teacher can discuss your goals, level, suitable course, class length and availability. Paid lessons begin only once arrangements have been agreed with the academy."},
    {title:"Scheduling",body:"Lesson days and times are agreed with your teacher, subject to availability. Request changes or rescheduling in advance by contacting your teacher."},
    {title:"Payment and cancellation",body:"Payments are arranged directly with the academy outside the website. Please review the price, plan and terms before paying. For first-month refund arrangements, see the academy’s refund policy. These terms do not limit any mandatory rights under applicable law."}
  ]}/>;
}
