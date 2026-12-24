import { pageMetadata } from "../seo";
import { ArrowRight, BookOpen, Compass, GraduationCap, Layers, MessageCircle, Telescope, Users, Video } from "lucide-react";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
import { MEDIA, courseImageProps, mediaSrcSet, mediaUrl } from "../media";
import { TrialButton } from "../interactive";
import { classSessions } from "../content";
import "./about.css";

export const revalidate = 86400;
export const metadata = pageMetadata("About Us | The Sheikh Academy", "Meet our male and female teachers, watch a sample lesson and explore how children and adults learn Quran, Arabic and Islamic studies online in English.", "/about/");

const tracks = [
  { slug: "quran", title: "Quran Studies", image: "quranic-tafsir", text: "Start with letters and short vowels, refine your Tajweed or build a Hifz routine. Your teacher listens as you read and helps you hear the difference between similar sounds." },
  { slug: "arabic", title: "Arabic Language", image: "arabic-calligraphy", text: "Practice introducing yourself, read your first sentence or study the grammar of a Quranic verse. Your goal shapes the words and exercises you work on." },
  { slug: "islam", title: "Islamic Studies", image: "prophetic-seerah", text: "Explore a story from the Prophet’s life, discuss a hadith or walk through the steps of prayer. Bring questions from home and connect each lesson to daily practice." },
];

export default async function About() {
  const { programs } = await getSiteSharedData();
  const sample = classSessions.find(session => session.id === "recitation-tajweed");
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
            <p data-reveal="up" data-delay="2">We teach Quran, Arabic and Islamic studies in English to children and adults around the world. In a private Zoom lesson, you have time to read aloud, ask a question and try again with your teacher.</p>
            <p className="academy-choice" data-reveal="up" data-delay="2"><Users size={20} aria-hidden="true" /> Request a male or female teacher for your lessons.</p>
            <div className="academy-intro-actions" data-reveal="up" data-delay="3">
              <TrialButton icon="calendar" />
              <a className="control secondary" href="/courses/"><BookOpen size={18} aria-hidden="true" /> Explore Courses</a>
            </div>
          </div>
          {sample?.recording && <figure className="academy-sample" data-reveal="right" data-delay="2">
            <video controls playsInline preload="none" poster="/media/lesson-recitation-tajweed.webp" aria-label={sample.title}>
              <source src={sample.recording.webm.replace(/\.webm$/, ".mp4")} type="video/mp4" />
              <source src={sample.recording.webm} type="video/webm" />
            </video>
            <figcaption>
              <span className="eyebrow">Inside a lesson · {sample.recording.duration}</span>
              <strong>{sample.shortTitle}</strong>
              <p>{sample.summary}</p>
            </figcaption>
          </figure>}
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
      <section className="shell academy-team" data-stage="">
        <div className="academy-section-heading">
          <div className="label" data-reveal="up">Our teachers</div>
          <h2 data-reveal="heading">Who will teach <em>you or your child?</em></h2>
        </div>
        <div className="academy-team-grid">
          <div>
            <h3>Finding the right teacher</h3>
            <p>Tell us the student’s age, what they can already do and when they can meet. You can ask for a male or female teacher. Our team checks availability for your course and confirms a time in your time zone.</p>
            <p>During two free 30-minute lessons, you can meet the teacher, see how they explain a difficult point and agree on a starting level before choosing a plan.</p>
          </div>
          <div>
            <h3>Teaching children</h3>
            <p>A child learning a short surah listens to a phrase, repeats it and tries it again with less help. Families can practice the same phrase together between classes.</p>
            <h3>Teaching adults</h3>
            <p>You might read Arabic confidently but struggle to understand it, or know a Tajweed rule and miss it while reading. Your teacher starts with an example you can work through together.</p>
          </div>
        </div>
      </section>
      <section className="academy-paths">
        <div className="shell">
          <div className="academy-section-heading">
            <div className="label">What we teach</div>
            <h2>Three ways to <em>start learning</em></h2>
          </div>
          <div className="academy-track-list">
            {tracks.map(track => (
              <a key={track.slug} href={`/courses/${track.slug}/`} data-reveal-self="card">
                <img {...courseImageProps(track.image)} alt="" loading="lazy" decoding="async" />
                <h3>{track.title}<ArrowRight size={18} aria-hidden="true" /></h3>
                <p>{track.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="shell about-founder" data-stage="">
        <img src={mediaUrl(MEDIA.founder.file, 600)} srcSet={mediaSrcSet(MEDIA.founder.file, MEDIA.founder.widths)}
          sizes="(max-width: 767px) min(75vw, 320px), 340px" width={MEDIA.founder.width} height={MEDIA.founder.height}
          alt="Sheikh Muhammad Othman Al-Tawil" loading="lazy" decoding="async" data-reveal="left" />
        <div data-reveal="right">
          <div className="label">Founder &amp; lead teacher</div>
          <h2>Sheikh Muhammad <em>Othman Al-Tawil</em></h2>
          <p>Sheikh Muhammad studied Islamic sciences and Arabic at Al-Azhar University. He founded The Sheikh Academy to help people who grew up speaking other languages learn the Quran and understand what they read.</p>
          <p>In the sample lesson above, he listens as a student recites Surah Al-Baqarah. He pauses at a word, models the sound and gives the student time to repeat it. That exchange is at the heart of our one-to-one lessons.</p>
          <a className="text-link" href="/courses/quran-recitation/">Explore Quran Recitation <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </section>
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
          <h2 data-reveal="heading" data-delay="1">How you’ll see <em>your progress</em></h2>
        </div>
        <div className="info-grid academy-lesson-grid">
          <div data-reveal-self="card"><div className="academy-lesson-top"><span className="academy-icon"><Video aria-hidden="true" /></span><h3>Set a goal</h3><span aria-hidden="true">01</span></div><p>Choose one thing to work toward with your teacher, such as reading a short passage without prompting.</p></div>
          <div data-reveal-self="card"><div className="academy-lesson-top"><span className="academy-icon"><BookOpen aria-hidden="true" /></span><h3>Practice together</h3><span aria-hidden="true">02</span></div><p>Read a passage, try a conversation or explore a question about faith. Your teacher adapts the pace as you go.</p></div>
          <div data-reveal-self="card"><div className="academy-lesson-top"><span className="academy-icon"><MessageCircle aria-hidden="true" /></span><h3>Check your progress</h3><span aria-hidden="true">03</span></div><p>At each module checkpoint, try the skill again. Your teacher helps you decide what to review and when to move on.</p></div>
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
