import { Header, TrialProvider, Whatsapp } from "../interactive";
import PricingSection from "../pricing-section";
import SiteFooter from "../site-footer";
import { getPricingData } from "../site-data";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("Class Pricing | The Sheikh Academy", "Compare monthly Quran, Arabic and Islamic studies lesson plans by duration and weekly frequency. Start with two free lessons.", "/pricing/");
export const revalidate = 86400;

export default async function Pricing() {
  const { contact, programs, durations, plans } = await getPricingData();

  return (
    <TrialProvider contact={contact} programs={programs}>
      <Header page="pricing" />
      <main className="subpage">
        <PricingSection durations={durations} plans={plans} standalone />
      </main>
      <SiteFooter contact={contact} programs={programs} />
      <Whatsapp />
    </TrialProvider>
  );
}
