import { Header, TrialProvider, Whatsapp } from "./interactive";
import SiteFooter from "./site-footer";
import { getSiteSharedData } from "./site-data";
import "./inner-page.css";

export default async function InnerPage({ page, children }: {
  page: "courses" | "about" | "contact" | "blogs" | "book";
  children: React.ReactNode;
}) {
  const { programs, contact } = await getSiteSharedData();
  return (
    <TrialProvider contact={contact} programs={programs}>
      <Header page={page} />
      <main className="inner-page">{children}</main>
      <SiteFooter contact={contact} programs={programs} />
      <Whatsapp />
    </TrialProvider>
  );
}
