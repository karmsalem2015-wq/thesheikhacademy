import InnerPage from "./inner-page";
import { ArrowRight, BookOpen, CalendarCheck } from "lucide-react";
export default function NotFound() {
  return (
    <InnerPage page="courses">
      <section className="inner-banner">
        <div className="shell not-found-page">
          <div className="eyebrow">404 · Page not found</div>
          <h1>Every journey <em>has a way back.</em></h1>
          <p className="contact-lead">The page you are looking for may have moved. Explore our courses or return to the academy home page.</p>
          <div className="not-found-actions">
            <a className="control gold" href="/">Back to Home <ArrowRight size={18}/></a>
            <a className="control secondary" href="/courses/"><BookOpen size={18}/>Explore Courses</a>
            <a className="control secondary" href="/book/"><CalendarCheck size={18}/>Book a Free Trial</a>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
