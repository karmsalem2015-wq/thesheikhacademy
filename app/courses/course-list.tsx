"use client";

import { useContext, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { SiteContext } from "../interactive";
import { courseDetails } from "../catalog";
import { cardImageProps } from "../media";

export default function CourseList({ category }: { category?: string }) {
  const { programs, openTrial } = useContext(SiteContext);
  const [query, setQuery] = useState("");
  const current = programs.find(p => p.id === category);
  const keywords = query.toLowerCase().trim().split(/\s+/);
  const results = (current ? [current] : programs).flatMap(program =>
    program.courses.map(course => ({ program, course, detail: courseDetails[course.slug] }))
  ).filter(({program, course, detail}) => {
    const terms = [course.title, program.title, detail?.description].join(" ").toLowerCase();
    return keywords.every(word => terms.includes(word));
  });
  return (
    <>
      <div className="inner-banner" data-stage="">
        <div className="shell browse-heading">
          <div>
            <div className="eyebrow" data-reveal="up">{current ? "Our courses" : "One-to-one lessons"}</div>
            <h1 data-reveal="heading" data-delay="1">{current ? current.title : <>Explore our <em>courses</em></>}</h1>
          </div>
          <label className="catalog-search" data-reveal="right" data-delay="2">
            <Search size={20} />
            <input aria-label="Search courses" type="search" value={query} placeholder="Search courses or topics"
              onChange={e => setQuery(e.target.value)} />
          </label>
        </div>
      </div>
      <div className="shell inner-content">
        <div className="browse-bar" data-reveal-self="up">
          <div className="browse-links" role="group" aria-label="Course categories">
            <a aria-current={!current ? "page" : undefined} href="/courses/">All courses</a>
            {programs.map(p => <a key={p.id} aria-current={p === current ? "page" : undefined} href={`/courses/${p.id}/`}>{p.title}</a>)}
          </div>
          <span role="status">{results.length} {results.length === 1 ? "course" : "courses"}</span>
        </div>
        {results.length === 0 && (
          <div className="empty-results">
            <h2>No courses match your search</h2>
            <button className="control gold" onClick={() => setQuery("")}>Clear search</button>
          </div>
        )}
        <div className="course-results">
          {results.map(({ course, program, detail }) => (
            <article key={course.slug} id={course.slug} className="catalog-card" data-reveal-self="card">
              <img {...cardImageProps(detail?.art ?? program.art)} loading="lazy" alt="" />
              <div>
                <a className="eyebrow" href={`/courses/${program.id}/`}>{program.title}</a>
                <h2>{course.title}</h2>
                <p>{detail?.description}</p>
                <button aria-label={`Book a free trial for ${course.title}`} onClick={() => openTrial(course.title)}>
                  Book a Free Trial <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
