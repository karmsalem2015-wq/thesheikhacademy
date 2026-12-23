"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Gift, Pause, Play } from "lucide-react";
import { Header, TrialButton } from "./interactive";
import {
  contact as defaultContact,
  featured as defaultFeatured,
  type ContactInfo,
  type FeaturedSlide,
} from "./content";
import { pickScenePreloadUrl, sceneImageProps, thumbImageProps } from "./media";
import { useCourseDock } from "./use-course-dock";
import SocialLinks from "./social-links";
import "./showcase.css";

export default function Showcase({
  children,
  slides = defaultFeatured,
  social = defaultContact,
}: {
  children: React.ReactNode;
  slides?: readonly FeaturedSlide[];
  social?: ContactInfo;
}) {
  const count = slides.length;
  const loop = (n: number) => (n + count) % count;
  const [position, setPosition] = useState({ index: 0, from: -1, dir: 1 });
  const [paused, setPaused] = useState(false);
  const [inactive, setInactive] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useCourseDock(track);
  const gesture = useRef<[number, number] | null>(null);
  const { index, from, dir } = position;
  const current = slides[index];
  const playing = !paused && !inactive && !hover && !focus;

  function move(target: number, direction: number) {
    if (loop(target) !== index) setPosition({ index: loop(target), from: index, dir: direction });
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setPaused(motion.matches);
    preference();
    motion.addEventListener("change", preference);
    let visible = false;
    const visibility = () =>
      setInactive(!visible || document.hidden || !!document.querySelector("dialog[open]"));
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibility();
    });
    viewport.observe(section.current!);
    const dialog = new MutationObserver(visibility);
    dialog.observe(document.querySelector("dialog")!, { attributeFilter: ["open"] });
    document.addEventListener("visibilitychange", visibility);
    return () => {
      viewport.disconnect();
      dialog.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      motion.removeEventListener("change", preference);
    };
  }, []);

  useEffect(() => {
    const strip = track.current!;
    const tab = strip.children[index] as HTMLElement;
    function center(resizing = false) {
      strip.scrollTo({
        left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
        behavior:
          resizing || matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
      });
    }
    center();
    let width = strip.clientWidth;
    const resize = new ResizeObserver(() => {
      if (width !== strip.clientWidth) {
        width = strip.clientWidth;
        center(true);
      }
    });
    resize.observe(strip);

    // Preload only the exact responsive WebP width needed for the active viewport & DPR.
    const nextArt = slides[loop(index + 1)].art;
    const next = new window.Image();
    next.fetchPriority = "low";
    next.src = pickScenePreloadUrl(nextArt, window.innerWidth, window.devicePixelRatio);

    return () => resize.disconnect();
  }, [index, slides, count]);

  return (
    <>
      <Header course={current.course} />
      <section
        ref={section}
        id="home"
        className="hero relative isolate text-white"
        aria-roledescription="carousel"
        aria-label="Featured courses"
        data-art={current.art}
        data-running={playing}
        style={{ "--direction": dir } as CSSProperties}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            const d = e.key === "ArrowRight" ? 1 : -1;
            e.preventDefault();
            move(index + d, d);
            if (track.current?.contains(e.target as Node))
              (track.current.children[loop(index + d)] as HTMLElement).focus({
                preventScroll: true,
              });
          }
        }}
        onFocus={(e) =>
          setFocus(e.target.matches(":focus-visible") && !e.target.closest(".playback"))
        }
        onBlur={() => setFocus(false)}
        onTouchStart={(e) => {
          const t = e.touches[0];
          gesture.current = track.current?.contains(e.target as Node)
            ? null
            : [t.clientX, t.clientY];
        }}
        onTouchEnd={(e) => {
          if (!gesture.current) return;
          const t = e.changedTouches[0],
            dx = t.clientX - gesture.current[0],
            dy = t.clientY - gesture.current[1];
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4)
            move(index - Math.sign(dx), -Math.sign(dx));
          gesture.current = null;
        }}
      >
        <div className="cinema" aria-hidden="true">
          {[from, index]
            .filter((i) => i >= 0)
            .map((i) => {
              const art = slides[i].art;
              const img = sceneImageProps(art);
              const isActive = i === index;
              return (
                <div
                  key={i}
                  className={"scene " + (isActive ? "enter" : "leave")}
                  data-frame={art}
                >
                  <picture>
                    {img.mobileSource && (
                      <source
                        type="image/webp"
                        media={img.mobileSource.media}
                        srcSet={img.mobileSource.srcSet}
                        sizes={img.mobileSource.sizes}
                      />
                    )}
                    <img
                      src={img.src}
                      srcSet={img.srcSet}
                      sizes={img.sizes}
                      loading="eager"
                      decoding={isActive ? "sync" : "async"}
                      fetchPriority={isActive ? "high" : "low"}
                      alt=""
                    />
                  </picture>
                </div>
              );
            })}
          <div className="sunbeam" />

          <div className="motes">
            {Array.from({ length: 24 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 40 + ((i * 47) % 60) + "%",
                  top: 26 + ((i * 31) % 69) + "%",
                  animationDelay: -i * 1.7 + "s",
                  animationDuration: 6 + (i % 6) + "s",
                }}
              />
            ))}
          </div>
        </div>
        <SocialLinks className="social-rail" social={social} />
        <div className="shell hero-content">
          <div key={index} className="caption" aria-live={playing ? "off" : "polite"}>
            <div className="eyebrow flex items-center gap-3">
              {children}
              {current.label}
            </div>
            <h1>
              <span>{current.title[0]}</span> <em>{current.title[1]}</em>
            </h1>
            <p>{current.copy}</p>
          </div>
          <div
            className="pf-actions flex flex-wrap gap-4"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <TrialButton course={current.course} />
            <a className="control secondary" href="/courses/">
              <BookOpen size={19} />
              Explore Courses
            </a>
          </div>
          <div className="offer flex items-center gap-3">
            <Gift size={18} />2 free trial classes <span />
            30 minutes each
          </div>
        </div>
        <div className="shell reel">
          <div
            className="track"
            ref={track}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            {slides.map((course, i) => {
              const thumb = thumbImageProps(course.art);
              return (
                <button
                  key={course.slug}
                  aria-label={course.label}
                  aria-pressed={i === index}
                  onClick={() => move(i, i > index ? 1 : -1)}
                >
                  <span className="film">
                    <img
                      src={thumb.src}
                      srcSet={thumb.srcSet}
                      sizes={thumb.sizes}
                      alt=""
                      width={thumb.width}
                      height={thumb.height}
                      loading={i < 4 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </span>
                  <span>{course.tab}</span>
                </button>
              );
            })}
          </div>
          <div className="remote">
            <button aria-label="Previous course" onClick={() => move(index - 1, -1)}>
              <ArrowLeft size={19} />
            </button>
            <button
              className="playback"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused(!paused)}
            >
              <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle
                  key={index}
                  cx="22"
                  cy="22"
                  r="21"
                  pathLength="100"
                  onAnimationEnd={() => move(index + 1, 1)}
                />
              </svg>
              {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
            </button>
            <button aria-label="Next course" onClick={() => move(index + 1, 1)}>
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
