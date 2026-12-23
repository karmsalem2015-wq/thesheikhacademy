import InnerPage from "./inner-page";
import { contact } from "./content";

export default function PolicyPage({ title, intro, sections }: {title:string;intro:string;sections:readonly {title:string;body:string}[]}) {
  return <InnerPage page="about">
    <div className="inner-banner"><div className="shell"><div className="eyebrow">The Sheikh Academy</div><h1>{title}</h1><p className="contact-lead">{intro}</p></div></div>
    <div className="shell inner-content policy-content">
      {sections.map(s=><section key={s.title}><h2>{s.title}</h2><p>{s.body}</p></section>)}
      <section><h2>Contact us</h2><p>If you have questions about this policy, contact The Sheikh Academy directly at <a className="text-link" href={"mailto:"+contact.email}>{contact.email}</a> or via <a className="text-link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p></section>
    </div>
  </InnerPage>;
}
