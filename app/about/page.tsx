import { pageMetadata } from "../seo";
import { ArrowRight, BookOpen, Compass, GraduationCap, Layers, MessageCircle, Telescope, Users, Video } from "lucide-react";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
import { MEDIA, mediaSrcSet, mediaUrl } from "../media";
import { TrialButton } from "../interactive";

export const revalidate = 86400;
export const metadata = pageMetadata("About Us | The Sheikh Academy", "Meet Sheikh Muhammad Othman Al-Tawil and learn how our teachers guide children and adults through private online lessons.", "/about/");

export default async function About() {
  const { programs } = await getSiteSharedData();
  const stats = [
    { label: "Students", value: "250+", Icon: Users },
    { label: "Teachers", value: "100", Icon: GraduationCap },
    { label: "Courses", value: programs.reduce((sum, p) => sum + p.courses.length, 0), Icon: BookOpen },
    { label: "Study tracks", value: programs.length, Icon: Layers },
  ];
  return (
    <InnerPage page="about">
      <div className="inner-banner academy-banner" data-stage="">
        <div className="shell academy-intro">
          <div>
            <div className="eyebrow" data-reveal="up">About us</div>
            <h1 data-reveal="heading" data-delay="1">The Sheikh <em>Academy</em></h1>
            <p data-reveal="up" data-delay="2">Sheikh Muhammad Othman Al-Tawil founded the academy to help students understand the words they recite. Children and adults learn Quran, Arabic and Islamic studies in private online lessons, with explanations in English.</p>
            <div className="academy-intro-actions" data-reveal="up" data-delay="3">
              <TrialButton icon="calendar" />
              <a className="control secondary" href="/courses/"><BookOpen size={18} aria-hidden="true" /> Explore Courses</a>
            </div>
          </div>
          <figure className="academy-portrait" data-reveal="right" data-delay="2">
            <img
              src={mediaUrl(MEDIA.founder.file, 600)}
              srcSet={mediaSrcSet(MEDIA.founder.file, MEDIA.founder.widths)}
              sizes="(max-width: 767px) min(84vw, 320px), min(32vw, 370px)"
              width={MEDIA.founder.width}
              height={MEDIA.founder.height}
              alt="Sheikh Muhammad Othman Al-Tawil"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <span className="academy-portrait-role"><GraduationCap aria-hidden="true" /> Founder &amp; Lead Teacher</span>
              <strong>Sheikh Muhammad Othman Al-Tawil</strong>
              <small>Al-Azhar University graduate</small>
            </figcaption>
          </figure>
        </div>
      </div>
      <dl className="shell academy-stats" aria-label="Academy at a glance">
        {stats.map(({ label, value, Icon }) => (
          <div className="academy-stat" key={label} data-reveal-self="card">
            <dt><span className="academy-icon"><Icon aria-hidden="true" /></span><span>{label}</span></dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className="shell academy-purpose" aria-labelledby="academy-purpose-heading" data-stage="">
        <div className="academy-section-heading">
          <div className="label" data-reveal="up">Our purpose</div>
          <h2 id="academy-purpose-heading" data-reveal="heading" data-delay="1">A meaningful education, rooted in faith</h2>
        </div>
        <div className="academy-purpose-grid">
          <div className="academy-purpose-card" data-reveal="left">
            <div className="academy-purpose-title"><span className="academy-icon"><Compass aria-hidden="true" /></span><h3>Our Mission</h3></div>
            <p>We help students who speak other languages connect with the Quran, learn Arabic and understand Islamic teachings. Our teachers explain each step in familiar words and give every student time to ask questions.</p>
          </div>
          <div className="academy-purpose-card" data-reveal="right" data-delay="1">
            <div className="academy-purpose-title"><span className="academy-icon"><Telescope aria-hidden="true" /></span><h3>Our Vision</h3></div>
            <p>We want families everywhere to have access to Islamic education in a language they understand, so they can carry what they learn from the Quran into everyday life.</p>
          </div>
        </div>
      </section>
      <section className="shell inner-content academy-approach" data-stage="">
        <div className="academy-section-heading">
          <div className="label" data-reveal="up">Your learning experience</div>
          <h2 data-reveal="heading" data-delay="1">What happens in a lesson?</h2>
        </div>
        <div className="info-grid academy-lesson-grid">
          <div data-reveal-self="card"><div className="academy-lesson-top"><span className="academy-icon"><Video aria-hidden="true" /></span><span aria-hidden="true">01</span></div><h3>Meet one-to-one</h3><p>Join your teacher on Zoom. Tell them what you already know and what you want to work on.</p></div>
          <div data-reveal-self="card"><div className="academy-lesson-top"><span className="academy-icon"><BookOpen aria-hidden="true" /></span><span aria-hidden="true">02</span></div><h3>Practice together</h3><p>Read a passage, try a conversation or explore a question about faith. Your teacher adapts the pace as you go.</p></div>
          <div data-reveal-self="card"><div className="academy-lesson-top"><span className="academy-icon"><MessageCircle aria-hidden="true" /></span><span aria-hidden="true">03</span></div><h3>Leave with a next step</h3><p>Review corrections with your teacher and choose a manageable task to practice before your next class.</p></div>
        </div>
        <div className="academy-cta" data-reveal-self="up">
          <div>
            <div className="eyebrow">Start your journey</div>
            <h2>Ready to learn with us?</h2>
            <p>Meet a teacher and discover the right starting point for you or your child.</p>
          </div>
          <div className="academy-actions"><TrialButton /><a className="text-link" href="/#classes">Watch our teachers in action <ArrowRight size={18} /></a></div>
        </div>
      </section>
    </InnerPage>
  );
}
