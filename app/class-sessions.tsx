"use client";

import { useContext, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, AudioLines, BookA, BookMarked, BookOpen, BookOpenText,
  CalendarCheck, CalendarDays, Check, Clock, Gift, GraduationCap, Languages,
  LibraryBig, ListChecks, MessagesSquare, Mic, Play, Repeat2, ScrollText,
  Users, Video, type LucideIcon,
} from "lucide-react";
import { classSessions as defaultSessions, type ClassSession } from "./content";
import { SiteContext } from "./interactive";
import { mediaSrcSet, mediaUrl, thumbImageProps, courseImageProps } from "./media";
import { coursePageRoutes } from "./courses/course-routes";

const STAGE_WIDTHS = [400, 640, 800, 960, 1200] as const;
const STAGE_SIZES = "(max-width: 1023px) 90vw, min(48vw, 820px)";

const highlightIcons: Record<string, LucideIcon> = {
  "One-to-One": MessagesSquare,
  Tajweed: AudioLines,
  "English Guidance": Languages,
  "Short Surahs": BookMarked,
  "Group Lesson": Users,
  Arabic: Languages,
  Vocabulary: BookA,
  Reading: BookOpenText,
  "Arabic & English": Languages,
  "Prophetic Seerah": ScrollText,
  "Guided Reading": LibraryBig,
  "Read Along": BookOpen,
  Pronunciation: Mic,
  "Guided Repetition": Repeat2,
  "Retention Plan": CalendarCheck,
  "Verse-by-Verse": ListChecks,
};

export default function ClassSessions({
  sessions = defaultSessions,
}: {
  sessions?: readonly ClassSession[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const { openTrial } = useContext(SiteContext);

  const active = sessions[activeIndex] ?? sessions[0];
  if (!active) return null;
  const clip = active.recording;

  const actualPoster = clip ? clip.webm.replace("/videos/", "/media/lesson-").replace(/\.webm$/, ".webp") : undefined;
  const courseRoute = coursePageRoutes.find(c => c.title === active.course);
  const coursePoster = courseRoute ? courseImageProps(courseRoute.pageSlug) : undefined;
  const posterSrc = coursePoster?.src || active.poster || actualPoster || mediaUrl(active.art, 960);
  const posterSrcSet = coursePoster?.srcSet ?? (active.poster || actualPoster
    ? undefined
    : mediaSrcSet(
        active.art,
        active.art === "hero" ? [640, 800, 960, 1200] : STAGE_WIDTHS,
      ));

  function selectSession(index: number) {
    if (index !== activeIndex) {
      setPlaying(false);
      setVideoFailed(false);
    }
    setActiveIndex(index);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      stage.current?.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section id="classes" className="sessions-band" data-stage="">
      <div className="shell sessions-inner">
        <div className="sessions-head">
          <div className="label" data-reveal="up">Inside our live classroom</div>
          <h2 data-reveal="heading" data-delay="1">Watch Our Teachers <em>in Action</em></h2>
        </div>

        <div className="theater-layout">
          <div className="theater-stage" ref={stage} id="lesson-preview" data-reveal-self="left">
            <div className="theater-screen">
              {playing && clip ? (
                <video
                  key={active.id}
                  className="theater-video"
                  aria-label={active.title}
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  poster={posterSrc}
                  onError={() => {
                    setPlaying(false);
                    setVideoFailed(true);
                  }}
                >
                  <source src={clip.webm.replace(/\.webm$/, ".mp4")} type="video/mp4" />
                  <source src={clip.webm} type="video/webm" />
                </video>
              ) : (
                <>
                  <img
                    key={active.id}
                    src={posterSrc}
                    srcSet={posterSrcSet}
                    sizes={posterSrcSet ? STAGE_SIZES : undefined}
                    alt=""
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="theater-poster"
                  />
                  {clip && <div className="theater-scrim" aria-hidden="true" />}

                  <div className="theater-badges">
                    <span className="theater-pill">
                      <span className="live-dot" aria-hidden="true" />
                      {active.category}
                    </span>
                    {clip && <span className="theater-dur">
                      <Clock size={13} aria-hidden="true" />
                      {clip.duration}
                    </span>}
                  </div>

                  {clip && (
                    <button
                      type="button"
                      className="theater-play"
                      aria-label={`Play ${active.title}`}
                      onClick={() => {
                        setVideoFailed(false);
                        setPlaying(true);
                      }}
                    >
                      <span className="theater-play-ring" aria-hidden="true" />
                      <span className="theater-play-core" aria-hidden="true">
                        <Play size={26} fill="currentColor" />
                      </span>
                      <span className="theater-play-label">Watch Class Clip</span>
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="theater-meta">
              <div className="theater-meta-copy" aria-live="polite" aria-atomic="true">
                {videoFailed && <p role="status">The clip couldn’t load. Press play to try again.</p>}
                <h3>{active.title}</h3>
                <p>{active.summary}</p>
              </div>
              <ul className="theater-tags" aria-label="Lesson highlights">
                {active.highlights.map((tag) => {
                  const Icon = highlightIcons[tag] ?? GraduationCap;
                  return (
                    <li key={tag}>
                      <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                      <span>{tag}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="theater-meta-foot">
                <div className="theater-offer">
                  <Gift size={22} strokeWidth={1.65} aria-hidden="true" />
                  <div><strong>2 free lessons</strong><span>30 minutes each</span></div>
                </div>
                <button
                  type="button"
                  className="theater-try control gold"
                  onClick={() => openTrial(active.course)}
                >
                  <CalendarDays size={18} aria-hidden="true" />
                  Book a Free Trial
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <aside className="theater-playlist" aria-label="Lesson previews" data-reveal-self="right">
            <div className="playlist-head">
              <div className="playlist-head-title">
                <Video size={17} aria-hidden="true" />
                <span>Choose a lesson</span>
              </div>
              <span className="playlist-counter">
                0{activeIndex + 1} / 0{sessions.length}
              </span>
            </div>

            <div className="playlist-items">
              {sessions.map((item, i) => {
                const isActive = i === activeIndex;
                const route = coursePageRoutes.find(c => c.title === item.course);
                const thumb = route ? courseImageProps(route.pageSlug, true) : thumbImageProps(item.art);
                const lessonThumb = item.recording?.webm.replace("/videos/", "/media/lesson-").replace(/\.webm$/, "-220.webp");
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="lesson-preview"
                    className={isActive ? "playlist-item is-active" : "playlist-item"}
                    onClick={() => selectSession(i)}
                  >
                    <span className="playlist-thumb">
                      <img
                        src={route ? thumb.src : lessonThumb || item.poster || thumb.src}
                        srcSet={route ? thumb.srcSet : lessonThumb || item.poster ? undefined : thumb.srcSet}
                        sizes="96px"
                        width={thumb.width}
                        height={thumb.height}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="playlist-thumb-icon" aria-hidden="true">
                        {item.recording ? <Play size={12} fill="currentColor" /> : <BookOpen size={14} />}
                      </span>
                    </span>
                    <span className="playlist-copy">
                      <span className="playlist-cat">{item.category}</span>
                      <strong>{item.shortTitle}</strong>
                      <span className="playlist-time">
                        {item.recording ? <Clock size={13} aria-hidden="true" /> : <BookOpen size={13} aria-hidden="true" />}
                        {item.recording?.duration ?? "Lesson outline"}
                      </span>
                    </span>
                    {isActive && <Check size={17} className="playlist-now" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="playlist-foot">
              <a
                href={"https://www.facebook.com/61572894801260/videos/" + (clip?.facebookId ? clip.facebookId + "/" : "")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-7h-2.54V12h2.54V9.8c0-2.51 1.5-3.9 3.78-3.9 1.1 0 2.25.2 2.25.2v2.47H15.2c-1.24 0-1.64.77-1.64 1.56V12h2.78l-.45 2.88h-2.33v7A10 10 0 0 0 22 12Z" />
                </svg>
                {clip?.facebookId ? "Full lesson on Facebook" : "More videos on Facebook"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
