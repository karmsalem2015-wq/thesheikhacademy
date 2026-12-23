import { ArrowRight, BookOpen, Compass, GraduationCap, Layers, MessageCircle, Telescope, Users, Video } from "lucide-react";
import { getSiteSharedData } from "../site-data";
import InnerPage from "../inner-page";
import { MEDIA, mediaSrcSet, mediaUrl } from "../media";
import { TrialButton } from "../interactive";

export const revalidate = 86400;
export const metadata = {
  title: "About Us | The Sheikh Academy",
  description: "Meet Sheikh Muhammad Othman Al-Tawil and learn how our teachers guide children and adults through private online lessons.",
};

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
            <a className="control gold" href="/courses/" data-reveal="up" data-delay="3">Explore Courses <ArrowRight size={18} /></a>
          </div>
          <figure className="academy-portrait" data-reveal="right" data-delay="2">
            <img src={mediaUrl("founder", 600)} srcSet={mediaSrcSet("founder", MEDIA.founder.widths)}
              sizes="(max-width:767px) 200px, min(26vw, 340px)" width={600} height={667} alt="" fetchPriority="high" />
            <figcaption>Sheikh Muhammad Othman Al-Tawil<small>Founder · Al-Azhar University graduate</small></figcaption>
          </figure>
        </div>
      </div>
      <dl className="shell academy-stats" aria-label="Academy at a glance">
        {stats.map(({ label, value, Icon }) => (
          <div key={label} data-reveal-self="card">
            <dt><Icon aria-hidden="true" />{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className="shell academy-purpose" aria-label="Our mission and vision" data-stage="">
        <div data-reveal="left">
          <h2><Compass aria-hidden="true" />Our Mission</h2>
          <p>We help students who speak other languages connect with the Quran, learn Arabic and understand Islamic teachings. Our teachers explain each step in familiar words and give every student time to ask questions.</p>
        </div>
        <div data-reveal="right" data-delay="1">
          <h2><Telescope aria-hidden="true" />Our Vision</h2>
          <p>We want families everywhere to have access to Islamic education in a language they understand, so they can carry what they learn from the Quran into everyday life.</p>
        </div>
      </section>
      <section className="shell inner-content academy-approach" data-stage="">
        <h2 data-reveal="heading">What happens in a lesson?</h2>
        <div className="info-grid">
          <div data-reveal-self="card"><Video /><h3>Meet one-to-one</h3><p>Join your teacher on Zoom. Tell them what you already know and what you want to work on.</p></div>
          <div data-reveal-self="card"><BookOpen /><h3>Practice together</h3><p>Read a passage, try a conversation or explore a question about faith. Your teacher adapts the pace as you go.</p></div>
          <div data-reveal-self="card"><MessageCircle /><h3>Leave with a next step</h3><p>Review corrections with your teacher and choose a manageable task to practice before your next class.</p></div>
        </div>
        <div className="academy-actions" data-reveal-self="up"><TrialButton /><a className="text-link" href="/#classes">Watch our teachers in action <ArrowRight size={18} /></a></div>
      </section>
    </InnerPage>
  );
}
