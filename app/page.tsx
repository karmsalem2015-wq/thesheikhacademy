import { preload } from "react-dom";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import {
  ArrowRight,
  MessageCircle,
  Mail,
  GraduationCap,
  BookOpenText,
  ClipboardList,
  CalendarClock,
  Video,
  Gift,
  ShieldCheck,
} from "lucide-react";
import { TrialButton, TrialProvider, Programs, Whatsapp, FAQColumns } from "./interactive";
import Showcase from "./showcase";
import Benefits from "./benefits";
import TrialConcierge from "./trial-concierge";
import PricingSection from "./pricing-section";
import ClassSessions from "./class-sessions";
import SiteFooter from "./site-footer";
import { MEDIA, mediaSrcSet, mediaUrl } from "./media";
import ArticleCards from "./article-cards";
import { getBlogsData, getHomepageData } from "./site-data";
import { pageMetadata, jsonLd } from "./seo";

export const revalidate = 86400;
export const metadata = pageMetadata("Online Quran, Arabic & Islamic Studies | The Sheikh Academy", "Learn Quran recitation, Arabic and Islamic studies online with English-speaking teachers. Try two free 30-minute lessons at The Sheikh Academy.", "/");

// Only send the region codes and dial prefixes to the browser.
const dialCodes = getCountries().map((code) => [code, "+" + getCountryCallingCode(code)] as const);

function Ornament() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      aria-hidden="true"
    >
      <path d="M16 1 20.5 5.5H26.5V12L31 16 26.5 20.5V26.5H20.5L16 31 11.5 26.5H5.5V20.5L1 16 5.5 11.5V5.5H11.5Z" />
      <path
        d="m16 6 2.7 7.3L26 16l-7.3 2.7L16 26l-2.7-7.3L6 16l7.3-2.7Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default async function Home() {
  const [homepage, { articles }] = await Promise.all([getHomepageData(), getBlogsData()]);
  const {
    contact,
    programs,
    featured,
    steps,
    faqs,
    pricingDurations,
    pricingPlans,
    classSessions,
  } = homepage;
  const midpoint = Math.ceil(faqs.length / 2);

  preload(mediaUrl(MEDIA.heroMobile.file, 640), {
    as: "image",
    type: "image/webp",
    media: MEDIA.heroMobile.media,
    imageSrcSet: mediaSrcSet(MEDIA.heroMobile.file, MEDIA.heroMobile.widths),
    imageSizes: MEDIA.heroMobile.sizes,
    fetchPriority: "high",
  });
  preload(mediaUrl(MEDIA.heroDesktop.file, 1440), {
    as: "image",
    type: "image/webp",
    media: "(min-width: 541px)",
    imageSrcSet: mediaSrcSet(MEDIA.heroDesktop.file, MEDIA.heroDesktop.widths),
    imageSizes: MEDIA.heroDesktop.sizes,
    fetchPriority: "high",
  });

  return (
    <TrialProvider contact={contact} programs={programs}>
      <main>
        <Showcase slides={featured} social={contact}>
          <Ornament />
        </Showcase>
        <Benefits />
        <section className="courses-band" id="courses" data-stage="">
          <div className="shell courses-inner">
            <div className="label" data-reveal="up">Our courses</div>
            <h2 data-reveal="heading" data-delay="1">What would you like to learn?</h2>
            <Programs />
          </div>
        </section>
        <section className="founder" id="about" data-stage="">
          <div className="shell founder-inner">
            <div className="founder-grid">
              <div className="portrait" data-reveal="left">
                <div className="portrait-frame">
                  <img
                    src={mediaUrl(MEDIA.founder.file, 600)}
                    srcSet={mediaSrcSet(MEDIA.founder.file, MEDIA.founder.widths)}
                    sizes={MEDIA.founder.sizes}
                    alt="Sheikh Muhammad Othman Al-Tawil"
                    width={MEDIA.founder.width}
                    height={MEDIA.founder.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="portrait-brand" aria-hidden="true">
                    <img
                      src={mediaUrl(MEDIA.logo.file, 240)}
                      srcSet={mediaSrcSet(MEDIA.logo.file, MEDIA.logo.widths)}
                      sizes="74px"
                      alt=""
                      width={MEDIA.logo.width}
                      height={MEDIA.logo.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <div className="portrait-caption">
                    <strong>Founder &amp; Lead Teacher</strong>
                    <span>Al-Azhar University Graduate</span>
                  </div>
                </div>
              </div>
              <div className="founder-panel" data-reveal="right" data-delay="1">
                <div>
                  <div className="founder-heading">
                    <div className="label" data-reveal="up" data-delay="1">About the founder</div>
                    <h2 data-reveal="heading" data-delay="2">
                      Sheikh Muhammad <em>Othman Al-Tawil</em>
                    </h2>
                  </div>
                  <p className="founder-intro" data-reveal="up" data-delay="2">
                    Visionary founder of The Sheikh Academy, dedicated to helping non-Arabic
                    speakers worldwide connect deeply with the Quran, Arabic language, and Islamic
                    teachings through clear, approachable lessons.
                  </p>
                </div>
                <div className="founder-cards">
                  <div className="founder-card" data-reveal="card" data-delay="3">
                    <div className="founder-card-head">
                      <span className="pillar-icon" aria-hidden="true">
                        <GraduationCap size={18} strokeWidth={1.75} />
                      </span>
                      <h3>Studies at Al-Azhar University</h3>
                    </div>
                    <p>
                      Educated in Islamic sciences and the Arabic language at Al-Azhar University
                      under esteemed scholars, building a deep mastery in Quranic and Arabic
                      teaching.
                    </p>
                  </div>
                  <div className="founder-card" data-reveal="card" data-delay="4">
                    <div className="founder-card-head">
                      <span className="pillar-icon" aria-hidden="true">
                        <BookOpenText size={18} strokeWidth={1.75} />
                      </span>
                      <h3>Message from the Founder</h3>
                    </div>
                    <p>
                      “Our mission is to deliver world-class education that harmonizes authentic
                      Islamic principles with modern teaching methods for a thriving global
                      community.”
                    </p>
                  </div>
                </div>
                <div className="pf-actions founder-actions flex flex-wrap items-center gap-4" data-reveal="up" data-delay="5">
                  <TrialButton />
                  <a className="founder-link" href="#how">
                    How our classes work <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
            <div className="founder-social-bar" role="group" aria-label="Follow The Sheikh Academy" data-reveal-self="up">
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.8 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.6v3.2h2.8V21h3.4Z" />
                </svg>
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.85L2 22l5.3-1.39A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.14.82.84-3.06-.2-.31a8.18 8.18 0 1 1 7 3.87Zm4.49-6.12c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.19-.54.06a6.7 6.7 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.7c-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.06 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.66-1.17.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
                </svg>
              </a>
              <a
                href={contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.75 2.75 0 0 0-1.94-1.95C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.66.45A2.75 2.75 0 0 0 2.4 7.2 28.8 28.8 0 0 0 2 12c0 1.64.14 3.27.4 4.8a2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.66.45 7.66.45s5.95 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95c.26-1.53.4-3.16.4-4.8 0-1.64-.14-3.27-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
                </svg>
              </a>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07Zm0 1.8c-3.15 0-3.52.01-4.77.07-.99.05-1.53.21-1.89.35-.47.18-.81.4-1.16.75-.35.35-.57.69-.75 1.16-.14.36-.3.9-.35 1.89-.06 1.25-.07 1.62-.07 4.77s.01 3.52.07 4.77c.05.99.21 1.53.35 1.89.18.47.4.81.75 1.16.35.35.69.57 1.16.75.36.14.9.3 1.89.35 1.25.06 1.62.07 4.77.07s3.52-.01 4.77-.07c.99-.05 1.53-.21 1.89-.35.47-.18.81-.4 1.16-.75.35-.35.57-.69.75-1.16.14-.36.3-.9.35-1.89.06-1.25.07-1.62.07-4.77s-.01-3.52-.07-4.77c-.05-.99-.21-1.53-.35-1.89a3.1 3.1 0 0 0-.75-1.16 3.1 3.1 0 0 0-1.16-.75c-.36-.14-.9-.3-1.89-.35-1.25-.06-1.62-.07-4.77-.07Zm0 3.14a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm6.24-1.99a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section id="how" className="how-band" data-stage="">
          <div className="shell how-inner">
            <div className="how-grid">
              <div className="how-story">
                <div>
                  <div className="label" data-reveal="up">How it works</div>
                  <h2 data-reveal="heading" data-delay="1">
                    How The Sheikh <em>Academy Works</em>
                  </h2>
                  <p className="how-lead" data-reveal="up" data-delay="2">
                    Start with two complimentary 30-minute classes—personally matched to your
                    course, schedule, and preferred teacher.
                  </p>
                </div>
                <ol className="journey-list">
                  {steps.map(([title, desc], i) => {
                    const StepIcons = [ClipboardList, CalendarClock, Video, Gift];
                    const StepIcon = StepIcons[i] ?? Gift;
                    return (
                      <li key={title} className="journey-step" data-reveal-self="item">
                        <div className="journey-num" aria-hidden="true">
                          <span>0{i + 1}</span>
                        </div>
                        <div className="journey-body">
                          <div className="journey-title-row">
                            <StepIcon size={17} strokeWidth={1.75} aria-hidden="true" />
                            <h3>{title}</h3>
                          </div>
                          <p>{desc}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <div className="how-trust" data-reveal-self="up">
                  <span>
                    <ShieldCheck size={16} aria-hidden="true" />2 Free 30-Min Classes
                  </span>
                  <span>24h Confirmation</span>
                  <span>No Card Required</span>
                </div>
              </div>
              <TrialConcierge programs={programs} contact={contact} dialCodes={dialCodes} />
            </div>
          </div>
        </section>
        <PricingSection durations={pricingDurations} plans={pricingPlans} />
        <ClassSessions sessions={classSessions} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(([question,answer])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))})}}/>
        <section id="faq" className="faq" aria-labelledby="faq-title" data-stage="">
          <div className="shell faq-inner">
            <div className="faq-intro">
              <div className="label" data-reveal="up">FAQs</div>
              <h2 id="faq-title" data-reveal="heading" data-delay="1">Before your <em>first lesson</em></h2>
              <p data-reveal="up" data-delay="2">Have another question? Talk to our team about your goals or your child’s needs.</p>
              <a className="text-link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="3">
                <MessageCircle size={18} aria-hidden="true" /> Ask us on WhatsApp
              </a>
            </div>
            <FAQColumns>
              {[faqs.slice(0, midpoint), faqs.slice(midpoint)].map((group, column) => (
                <div className="faq-list" key={column}>
                  {group.map(([question, answer], index) => (
                    <details key={question} name={`questions-${column}`} open={column === 0 && index === 0} data-reveal-self="item">
                      <summary>
                        {question}
                        <span className="faq-toggle" aria-hidden="true" />
                      </summary>
                      <p>{answer}{question === "How much do lessons cost?" && <> <a href="/pricing/" className="text-link">View plans and prices.</a></>}{question.includes("refund") && <> <a href="/refund/" className="text-link">Read our refund policy.</a></>}</p>
                    </details>
                  ))}
                </div>
              ))}
            </FAQColumns>
          </div>
        </section>
        {articles.length > 0 && (
          <section id="articles" className="home-blog shell" aria-labelledby="home-blog-title" data-stage="">
            <div>
              <div className="label" data-reveal="up">Academy Blog</div>
              <h2 id="home-blog-title" data-reveal="heading" data-delay="1">Read and <em>reflect</em></h2>
            </div>
            <ArticleCards articles={articles.slice(0, 6)} />
            <a className="text-link" href="/blogs/" data-reveal-self="up">
              View All Articles <ArrowRight size={18} aria-hidden="true" />
            </a>
          </section>
        )}
        <section id="contact" className="contact-band" aria-labelledby="contact-title" data-stage="">
          <div className="shell contact-inner">
            <div className="contact-arch" aria-hidden="true" data-reveal="left">
              <img
                src={mediaUrl("meaning", 640)}
                srcSet={mediaSrcSet("meaning", [400, 640, 800, 960])}
                sizes="(max-width: 767px) 240px, min(32vw, 440px)"
                width={960}
                height={640}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span><Ornament /></span>
            </div>
            <div className="contact-copy">
              <div className="label" data-reveal="up">Contact us</div>
              <h2 id="contact-title" data-reveal="heading" data-delay="1">Ready to <em>start learning?</em></h2>
              <p data-reveal="up" data-delay="2">Choose a course and tell us when you’re free. We’ll arrange two free 30-minute lessons with a teacher who speaks English.</p>
              <a href="/book/" className="control gold" data-reveal="up" data-delay="3">
                Book a Free Trial <ArrowRight size={19} aria-hidden="true" />
              </a>
              <a className="text-link" href={"mailto:" + contact.email} data-reveal="up" data-delay="4">
                <Mail size={18} aria-hidden="true" />
                {contact.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter contact={contact} programs={programs} />
      <Whatsapp />
    </TrialProvider>
  );
}
