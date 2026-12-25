import type { ReactNode } from "react";
import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, UsersRound } from "lucide-react";
import { articles } from "../articles";
import { classSessions, contact } from "../content";
import { courseImageProps, mediaUrl } from "../media";
import PricingSection from "../pricing-section";
import PageShareActions from "../page-share-actions";
import { getPricingData } from "../site-data";
import { coursePageRoutes, type CoursePageRoute } from "./course-routes";
import { type CoursePageContent } from "./course-content";
import "./course-single.css";

export const courseOrigin = "https://thesheikhacademy.com";

// The approved source only needs inline emphasis and code. Render as React
// text rather than interpolating HTML so course copy cannot inject markup.
function Inline({ text }: { text: string }) {
  const pieces = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return <>{pieces.map((piece, i) => {
    if (piece.startsWith("**") && piece.endsWith("**")) return <strong key={i}>{piece.slice(2, -2)}</strong>;
    if (piece.startsWith("*") && piece.endsWith("*")) return <i key={i}>{piece.slice(1, -1)}</i>;
    if (piece.startsWith("`") && piece.endsWith("`")) return <span key={i}>{piece.slice(1, -1)}</span>;
    return piece;
  })}</>;
}

function SectionTitle({ label, children }: { label: string; children: ReactNode }) {
  return <div className="course-section-heading" data-reveal-self="up"><span className="label">{label}</span><h2>{children}</h2></div>;
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default async function CourseSingle({ course, details }: { course: CoursePageRoute; details: CoursePageContent }) {
  const { durations, plans } = await getPricingData();
  const starter = plans.find(plan => plan.id === "starter")?.prices[30];
  const bookHref = "/book/?course=" + encodeURIComponent(course.pageSlug);
  const courseUrl = courseOrigin + "/courses/" + course.pageSlug + "/";
  const trackHref = "/courses/" + course.trackSlug + "/";
  const whatsapp = contact.whatsapp + "?text=" + encodeURIComponent(`Hello The Sheikh Academy! I'd like to arrange two free 30-minute lessons in ${course.title}.`);
  const lessons = classSessions.filter(session => session.course === course.title);
  const related = details.relatedNames.map(name => coursePageRoutes.find(item => item.title === name)).filter((item): item is CoursePageRoute => Boolean(item && item.id !== course.id));
  const posts = details.relatedPosts.map(slug => articles.find(post => post.slug === slug)).filter((post): post is (typeof articles)[number] => Boolean(post));
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Courses", item: courseOrigin + "/courses/" },
      { "@type": "ListItem", position: 2, name: course.track, item: courseOrigin + trackHref },
      { "@type": "ListItem", position: 3, name: course.title, item: courseUrl },
    ],
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: details.promise,
    url: courseUrl,
    image: courseOrigin + course.image,
    inLanguage: "en",
    provider: { "@type": "EducationalOrganization", name: "The Sheikh Academy", url: courseOrigin + "/" },
    educationalLevel: details.level,
    teaches: details.modules.map(module => module.title),
    coursePrerequisites: details.prerequisites.join(" "),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      location: { "@type": "VirtualLocation", url: courseUrl },
    },
    ...(starter ? { offers: {
      "@type": "Offer",
      category: "Paid",
      price: String(starter.monthly),
      priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: starter.monthly, priceCurrency: "USD", billingDuration: "P1M" },
      url: courseOrigin + "/pricing/",
    } } : {}),
    syllabusSections: details.modules.map(module => ({ "@type": "Syllabus", name: `Module ${module.number} — ${module.title}` })),
  };

  return (
    <article className="course-single">
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbs} />
      <div className="inner-banner course-single-banner">
        <div className="shell course-hero-grid" data-stage="">
          <div className="course-hero-copy">
            <nav className="course-breadcrumb" aria-label="Breadcrumb">
              <a href="/courses/">Courses</a><span aria-hidden="true">/</span>
              <a href={trackHref}>{course.track}</a><span aria-hidden="true">/</span>
              <span aria-current="page">{course.title}</span>
            </nav>
            <div className="course-title-share">
              <PageShareActions title={course.title} url={courseUrl} category={course.track} />
              <h1>{course.title}</h1>
            </div>
            <p className="course-hero-promise">{details.promise}</p>
          </div>
          <figure className="course-hero-art">
            <img {...courseImageProps(course.pageSlug)} sizes="(max-width: 767px) 90vw, (max-width: 1023px) min(76vw, 640px), min(36vw, 768px)" alt={course.imageAlt} fetchPriority="high" decoding="async" />
          </figure>
          <div className="course-hero-details">
            <dl className="course-meta-strip">
              <div><dt>Level</dt><dd>{details.level}</dd></div>
              <div><dt>Format</dt><dd>One-to-one, live</dd></div>
              <div><dt>Language</dt><dd>English</dd></div>
              <div><dt>Starts</dt><dd>On request</dd></div>
            </dl>
            <div className="course-hero-actions">
              <a href={bookHref} className="control gold">Book a Free Trial <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="/pricing/" className="text-link">See plans and prices <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>

      <section className="shell course-block course-who">
        <SectionTitle label="Who it is for">Is this course <em>for you?</em></SectionTitle>
        <div className="course-prose course-fit">
          <div className="course-fit-intro">
            {details.whoFor.map((line, i) => <p key={i}><Inline text={line} /></p>)}
          </div>
          <aside className="course-requirements">
            <h3><ClipboardCheck aria-hidden="true" /> Prerequisites</h3>
            <ul className="course-check-list">{details.prerequisites.map((line, i) => <li key={i}><CheckCircle2 size={20} aria-hidden="true" /><span><Inline text={line} /></span></li>)}</ul>
            <p><strong>Not sure this is the right level?</strong> <a href={bookHref}>Book the free trial</a> and the teacher will place you in the first lesson.</p>
          </aside>
          {details.profiles.length > 0 && (
            <div className="course-profiles">
              <h3><UsersRound aria-hidden="true" /> Students who benefit from this course</h3>
              <ul>{details.profiles.map((line, i) => (
                <li key={i}><CheckCircle2 size={20} aria-hidden="true" /><span><Inline text={line} /></span></li>
              ))}</ul>
            </div>
          )}
        </div>
      </section>

      <section className="course-band course-outcomes">
        <div className="shell course-block">
          <SectionTitle label="Learning outcomes">By the end of this course <em>you will be able to</em></SectionTitle>
          <ol className="course-outcome-grid">
            {details.outcomes.map((line, i) => <li key={i}><span className="journey-num" aria-hidden="true"><span>{String(i + 1).padStart(2, "0")}</span></span><span><Inline text={line} /></span></li>)}
          </ol>
        </div>
      </section>

      <section className="shell course-block course-curriculum">
        <SectionTitle label="Curriculum">How the course <em>is structured</em></SectionTitle>
        <p className="course-intro">The course is taught in modules. Each module takes several lessons, ends with a short checkpoint with your teacher, and can be slowed down or repeated without changing your plan.</p>
        <dl className="course-curriculum-meta">
          <div><dt>Level</dt><dd>{details.level}</dd></div>
          <div><dt>Typical pace</dt><dd>{details.recommendedFrequency} {details.recommendedFrequency === 1 ? "class" : "classes"} per week</dd></div>
        </dl>
        <div className="course-modules">
          {details.modules.map((module, i) => <div key={module.number} className="course-module-wrap">
            {module.stage && (i === 0 || details.modules[i - 1].stage !== module.stage) && <p className="course-stage-heading">{module.stage}</p>}
            <div className="course-module">
              <h3><span className="journey-num" aria-hidden="true"><span>{module.number}</span></span><span><small>Module {module.number}</small>{module.title}</span></h3>
              <ul>{module.lessons.map((lesson, i) => <li key={i}><Inline text={lesson} /></li>)}</ul>
              <p className="course-checkpoint"><strong>Checkpoint:</strong> <Inline text={module.checkpoint} /></p>
            </div>
          </div>)}
        </div>
        <p className="course-note">Your teacher adjusts the pace after the first two lessons, and the academy confirms the plan with you before you pay for anything beyond the free trial.</p>
      </section>

      <section className="course-band course-assessment">
        <div className="shell course-block">
          <SectionTitle label="Assessment">How progress <em>is checked</em></SectionTitle>
          <ul className="course-assessment-grid">{details.assessment.map((line, i) => <li key={i}><BookOpen size={21} aria-hidden="true" /><p><Inline text={line} /></p></li>)}</ul>
        </div>
      </section>

      <section className="shell course-block course-teacher">
        <SectionTitle label="Teacher">Who will teach <em>this course</em></SectionTitle>
        <div className="course-prose">
          <ul className="course-check-list">
            <li><CheckCircle2 size={20} aria-hidden="true"/><span>Your teacher is matched to your level and your preferred time after the free trial request.</span></li>
            <li><CheckCircle2 size={20} aria-hidden="true"/><span>You can ask for a male or a female teacher when you book.</span></li>
          </ul>
        </div>
      </section>

      {lessons.length > 0 && <section className="course-band course-sample-lessons">
        <div className="shell course-block">
          <SectionTitle label="Sample lesson">{lessons.some(session => session.recording) ? <>Watch a lesson <em>from this course</em></> : <>A lesson <em>outline</em></>}</SectionTitle>
          <div className="course-lesson-grid">
            {lessons.map(session => <figure key={session.id} className="course-lesson">
              {session.recording && <video controls playsInline preload="none" poster={course.image} aria-label={session.title}>
                <source src={session.recording.webm.replace(/\.webm$/, ".mp4")} type="video/mp4" />
                <source src={session.recording.webm} type="video/webm" />
                Your browser does not support video playback.
              </video>}
              <figcaption><h3>{session.title}</h3><p>{session.summary}</p></figcaption>
            </figure>)}
          </div>
        </div>
      </section>}

      <section className="shell course-block course-price-note" aria-label="Course pricing information">
        <div className="course-price-panel">
          <div className="course-price-copy">
            <h2>Every course is taught <em>one-to-one.</em></h2>
            <p>Plans for 1, 2, 3 or 4 classes per week. 45- and 60-minute classes available.</p>
          </div>
          {starter && <div className="course-price-start"><p>From <strong>${starter.monthly}</strong> / month</p><span>{starter.perClass.replace("/class", "")} per 30-minute class</span></div>}
          <a className="control gold" href="/pricing/">See all plans <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
      <PricingSection durations={durations} plans={plans} courseSlug={course.pageSlug} recommendedFrequency={details.recommendedFrequency} currentPricesOnly />

      <section className="faq course-faq">
        <div className="shell faq-inner">
          <div className="faq-intro">
            <span className="label">FAQs</span>
            <h2>Questions about <em>{course.title}</em></h2>
            <a href={bookHref} className="text-link">Book a Free Trial <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="faq-list">
            {details.faq.map(({ q, a }) => <details name="questions" key={q}><summary>{q}<span className="faq-toggle" aria-hidden="true" /></summary><p><Inline text={a} /></p></details>)}
          </div>
        </div>
      </section>

      <section className="shell course-block course-related">
        <SectionTitle label="Next">Continue <em>from here</em></SectionTitle>
        <div className="course-related-grid">
          {related.map(item => <article className="course-related-card" key={item.id}>
            <img {...courseImageProps(item.pageSlug)} loading="lazy" decoding="async" alt={item.imageAlt} />
            <div><span className="eyebrow">{item.track}</span><h3><a href={`/courses/${item.pageSlug}/`}>{item.title}</a></h3></div>
          </article>)}
        </div>
        {posts.length > 0 && <ul className="course-reading-links">
          {posts.map(post => <li key={post.slug}>
            <a href={`/${post.slug}/`}>
              <img src={mediaUrl(post.art, 400)} alt="" width={400} height={220} loading="lazy" decoding="async" />
              <span><small>Related reading</small><strong>{post.title}</strong></span><ArrowRight size={18} aria-hidden="true" />
            </a>
          </li>)}
        </ul>}
      </section>

      <div className="shell course-closing-wrap">
        <section className="academy-cta">
          <div><h2>Two free lessons, <em>then decide.</em></h2><p>Meet the teacher, try a lesson and talk through your goals. No card is needed to book the trial.</p></div>
          <div className="academy-actions"><a href={bookHref} className="control gold">Book a Free Trial <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="text-link" href={whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} aria-hidden="true" /></a></div>
        </section>
      </div>
    </article>
  );
}
