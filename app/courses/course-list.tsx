"use client";

import { useContext, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { SiteContext } from "../interactive";
import { courseDetails } from "../catalog";
import { cardImageProps, courseImageProps } from "../media";
import { coursePageHref, coursePageRoutes } from "./course-routes";
import { bookingHref } from "../booking";

export default function CourseList({ category }: { category?: string }) {
  const { programs } = useContext(SiteContext);
  const [query, setQuery] = useState("");
  const current = programs.find(p => p.id === category);
  const intros: Record<string, string> = { quran: "Explore recitation, memorization and understanding of the Quran, with guided lessons for children and adults.", arabic: "Develop your Arabic reading, speaking, grammar and writing skills, one practical step at a time.", islam: "Explore Islamic beliefs, worship, Hadith and Seerah through structured one-to-one study." };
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
            {current && <p className="track-intro" data-reveal="up" data-delay="2">{intros[current.id]}</p>}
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
          {results.map(({ course, program, detail }) => {
            const route = coursePageRoutes.find(c => c.id === course.slug);
            const image = route ? courseImageProps(route.pageSlug) : cardImageProps(detail?.art ?? program.art);
            return (
            <article key={course.slug} id={course.slug} className="catalog-card" data-reveal-self="card">
              <img {...image} loading="lazy" decoding="async" alt={route?.imageAlt ?? ""} />
              <div>
                <a className="eyebrow" href={`/courses/${program.id}/`}>{program.title}</a>
                <h2>{course.title}</h2>
                <p>{detail?.description}</p>
                <a className="catalog-details" aria-label={`View details for ${course.title}`} href={coursePageHref(course.slug)}>
                  View Course Details <ArrowRight size={18} aria-hidden="true"/>
                </a>
              </div>
            </article>
          );})}
          {current && results.length === current.courses.length && <article className="catalog-card catalog-cta" data-reveal-self="card">
            <div><div className="eyebrow">Two free lessons</div><h2>Find your starting point</h2><p>Start with two free 30-minute lessons. Your teacher can help you choose the course.</p><a className="control gold" href={bookingHref()}>Book a Free Trial <ArrowRight size={18}/></a></div>
          </article>}
        </div>
      </div>
    </>
  );
}
