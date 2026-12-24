"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, House, BookOpenText, Feather, MoonStar, Users, Mail, Tags, CalendarCheck } from "lucide-react";
import {
  contact as defaultContact,
  programs as defaultPrograms,
  type ContactInfo,
  type ProgramGroup,
} from "./content";
import { courseGroups } from "./catalog";
import { bookingHref } from "./booking";
import { coursePageHref } from "./courses/course-routes";
import { MegaLinks, type Panel } from "./mega-links";
import { MEDIA, cardImageProps, mediaSrcSet, mediaUrl } from "./media";

interface SiteContextValue {
  openTrial: (course?: string, plan?: string, duration?: number) => void;
  contact: ContactInfo;
  programs: readonly ProgramGroup[];
}

export const SiteContext = createContext<SiteContextValue>({
  openTrial: () => {},
  contact: defaultContact,
  programs: defaultPrograms,
});

export function TrialProvider({
  children,
  contact = defaultContact,
  programs = defaultPrograms,
}: {
  children: React.ReactNode;
  contact?: ContactInfo;
  programs?: readonly ProgramGroup[];
}) {
  return (
    <SiteContext.Provider value={{
      openTrial: (course, plan, duration) => window.location.assign(bookingHref(course, plan, duration)),
      contact, programs,
    }}>
      {children}
    </SiteContext.Provider>
  );
}

export function TrialButton({ compact = false, course, icon = "arrow" }: { compact?: boolean; course?: string; icon?: "arrow" | "calendar" }) {
  return (
    <a
      className={"control pf-control gold" + (compact ? " header-cta" : "")}
      href={bookingHref(course)}
    >
      {icon === "calendar" ? <CalendarCheck size={18} aria-hidden="true" /> : null}
      Book a Free Trial
      {icon === "arrow" && (compact ? <ArrowUpRight size={18} aria-hidden="true" /> : <ArrowRight size={19} aria-hidden="true" />)}
    </a>
  );
}

export function Header({ course, page }: { course?: string; page?: "pricing" | "blogs" | "about" | "contact" | "courses" | "book" }) {
  const { openTrial, programs } = useContext(SiteContext);
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [solid, setSolid] = useState(false);
  const active = page ?? "home";
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.getElementById("home") ?? document.querySelector(".inner-banner, .reading-cover, .pricing-band.is-standalone");
    const update = () => setSolid(!hero || window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [page]);

  function reset() {
    setMenu(false);
    setPanel(null);
  }

  useEffect(() => {
    if (!menu) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const lock = () => {
      document.body.style.overflow = mq.matches ? "hidden" : "";
    };
    const onResize = () => {
      if (!mq.matches) {
        setMenu(false);
        setPanel(null);
      }
      lock();
    };
    lock();
    mq.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      mq.removeEventListener("change", onResize);
    };
  }, [menu]);

  useEffect(() => {
    if (!menu && !panel) return;
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) reset();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (panel) setPanel(null);
      else if (menu) {
        reset();
        mobileToggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, panel]);

  function toggle(kind: Panel, open: boolean) {
    setPanel(previous => open ? kind : previous === kind ? null : previous);
  }

  return (
    <header
      ref={header}
      data-solid={solid || !!panel || menu}
      data-menu-open={menu || undefined}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) reset();
      }}
    >
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <filter id="brand-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  4 4 2 0 -0.68" />
        </filter>
      </svg>
      <div className="shell header-bar flex items-center justify-between gap-3">
        <a className="brand" href="/" onClick={reset}>
          <img
            src={mediaUrl(MEDIA.logo.file, 240)}
            srcSet={mediaSrcSet(MEDIA.logo.file, MEDIA.logo.widths)}
            sizes={MEDIA.logo.sizes}
            alt="The Sheikh Academy home"
            width={MEDIA.logo.width}
            height={MEDIA.logo.height}
            className="w-full h-auto"
            fetchPriority="high"
            decoding="async"
          />
        </a>
        <a className="mobile-brand-name" href="/" onClick={reset}>
          The Sheikh <span>Academy</span>
        </a>
        <nav aria-label="Main" id="menu" className={menu ? "expanded" : ""}>
          <div className="nav-links">
            <a onClick={reset} aria-current={active === "home" ? "page" : undefined} href="/">
              <House />
              Home
            </a>
            <MegaLinks kind="courses" groups={courseGroups(programs)} active={active === "courses"}
              expanded={panel === "courses"} toggle={open => toggle("courses", open)} close={reset} />
            <a onClick={reset} aria-current={active === "about" ? "page" : undefined} href="/about/">
              <Users />
              About
            </a>
            <a onClick={reset} aria-current={active === "pricing" ? "page" : undefined} href="/pricing/">
              <Tags />
              Pricing
            </a>
            <MegaLinks kind="blogs" active={active === "blogs"}
              expanded={panel === "blogs"} toggle={open => toggle("blogs", open)} close={reset} />
            <a onClick={reset} aria-current={active === "contact" ? "page" : undefined} href="/contact/">
              <Mail />
              Contact Us
            </a>
          </div>
          <div className="mobile-menu-foot">
            <a
              href={bookingHref(course)}
              className="control pf-control gold mobile-menu-cta"
              onClick={reset}
            >
              Book a Free Trial <ArrowRight size={19} aria-hidden="true" />
            </a>
            <span className="mobile-menu-note">2 free 30-min classes &bull; No card required</span>
          </div>
        </nav>
        <div className="header-actions flex items-center gap-2">
          <TrialButton compact course={course} />
          <button
            ref={mobileToggle}
            className="mobile-toggle"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => { setPanel(null); setMenu(!menu); }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

const PROGRAM_ICONS = {
  quran: BookOpenText,
  arabic: Feather,
  islam: MoonStar,
} as const;

export function Programs() {
  const { openTrial, programs } = useContext(SiteContext);
  return (
    <div className="programs grid md:grid-cols-3 gap-6">
      {programs.map((p) => {
        const img = cardImageProps(p.art);
        const Icon = PROGRAM_ICONS[p.art];
        return (
          <article key={p.id} id={p.id} className="program-card" data-reveal-self="card">
            <div className="program-media">
              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes={img.sizes}
                width={img.width}
                height={img.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div className="program-badge">
                <span className="program-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <div className="program-heading">
                  <h3>{p.title}</h3>
                  <span>{p.courses.length} courses</span>
                </div>
              </div>
            </div>
            <div className="course-list">
              {p.courses.map((c) => (
                <a key={c.slug} href={coursePageHref(c.slug)} aria-label={"Explore " + c.title}>
                  <span>{c.title}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
            <a href="/book/" className="program-foot">
              <span>Try 2 free lessons</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function FAQColumns({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const columns = root.current?.querySelectorAll(".faq-list");
    if (!columns) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    function groupQuestions() {
      columns?.forEach((column, index) => {
        column.querySelectorAll("details").forEach(item => {
          item.name = desktop.matches ? `questions-${index}` : "questions";
        });
      });
    }
    const first = root.current?.querySelector("details");
    if (first && desktop.matches) first.open = false;
    groupQuestions();
    desktop.addEventListener("change", groupQuestions);
    return () => desktop.removeEventListener("change", groupQuestions);
  }, []);
  return <div className="faq-columns" ref={root}>{children}</div>;
}

export function Whatsapp() {
  const { contact } = useContext(SiteContext);
  const [visible, setVisible] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const home = document.getElementById("home");
    const hero = home ?? document.querySelector<HTMLElement>(".inner-banner, .reading-cover, .pricing-band.is-standalone");
    const footer = document.getElementById("footer");
    const trial = document.getElementById("how") ?? document.querySelector(".booking-page, #trial");
    const mobile = window.matchMedia("(max-width: 1023px)");
    let frame = 0;
    function sync() {
      frame = 0;
      const heroRect = hero?.getBoundingClientRect();
      const footerRect = footer?.getBoundingClientRect();
      const afterHero = heroRect ? heroRect.bottom <= (home ? window.innerHeight * .8 : 0) && window.scrollY > 0 : window.scrollY > 140;
      const footerVisible = Boolean(footerRect && footerRect.top < window.innerHeight && footerRect.bottom > 0);
      const trialRect = trial?.getBoundingClientRect();
      const atForm = trialRect && trialRect.top < window.innerHeight && trialRect.bottom > window.innerHeight - 80;
      const show = afterHero && !footerVisible && !atForm;
      const button = link.current;
      if (show && button && mobile.matches) {
        // Check the resting position, even while the button is lifted over a control.
        const bottom = window.innerHeight - parseFloat(getComputedStyle(button).bottom);
        const top = bottom - button.offsetHeight;
        let lift = 0;
        const x = button.offsetLeft + button.offsetWidth / 2;
        for (const y of [top, (top + bottom) / 2, bottom]) {
          const action = document.elementsFromPoint(x, y).find(el =>
            el.matches("main .control, main .plan-cta, main .duration-bar"));
          if (action) {
            lift = bottom - action.getBoundingClientRect().top + 8;
            break;
          }
        }
        const offset = `${Math.ceil(lift)}px`;
        if (button.style.getPropertyValue("--wa-lift") !== offset) button.style.setProperty("--wa-lift", offset);
      }
      setVisible(show);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onScroll) : undefined;
    if (hero) observer?.observe(hero);
    if (footer) observer?.observe(footer);
    if (trial) observer?.observe(trial);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a
      ref={link}
      className="whatsapp"
      data-visible={visible}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M16 2A13.8 13.8 0 0 0 4.1 22.8L2 30.3l7.7-2A13.9 13.9 0 1 0 16 2Zm0 2.4A11.5 11.5 0 1 1 10.1 26l-4.7 1.1 1.2-4.6A11.5 11.5 0 0 1 16 4.4Z"
        />
        <path d="M11.3 9.4q.8-.2 1.2.6l1.4 3.2q.2.5-.2 1l-1.1 1.4q-.3.3.1.9 1.9 3 5.2 4.1.5.2.8-.2l1.5-1.9q.3-.4.9-.1l3.1 1.5q.4.2.3.9-.3 2.7-3.7 3-2 .1-5.2-1.6-4.3-2.4-6.6-7.2-1.3-3.4 1.1-5.4.4-.3 1.2-.2Z" />
      </svg>
    </a>
  );
}
