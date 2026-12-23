import PolicyPage from "../policy-page";
import { pageMetadata } from "../seo";
export const metadata=pageMetadata("Refund & Cancellation Policy | The Sheikh Academy","First-month unused-lesson refunds and cancellation arrangements.","/refund/");
export default function Refund() {
  return <PolicyPage title="Refund & Cancellation Policy" intro="Our policy for unused paid lessons and how to request a cancellation." sections={[
    {title:"Free trial",body:"Your two trial lessons are free. No payment details or commitment to subscribe are required."},
    {title:"First paid month",body:"During your first paid month, you can request a refund for the unused portion of your plan. The value of lessons already delivered is deducted from the amount paid. Contact the academy so it can confirm the remaining balance and arrange your refund."},
    {title:"After the first month",body:"Voluntary refunds are not available under this policy after the first paid month. This policy does not restrict any mandatory consumer rights or other remedies available under applicable law."},
    {title:"Rescheduling and cancellation",body:"If you need to change lesson times, agree a new schedule with your teacher in advance, subject to availability. Contact the academy directly to cancel a paid plan and confirm the cancellation arrangements."}
  ]}/>;
}
