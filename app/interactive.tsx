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
import { MegaLinks, type Panel } from "./mega-links";
import { MEDIA, cardImageProps, mediaSrcSet, mediaUrl } from "./media";

interface SiteContextValue {
  openTrial: (course?: string, plan?: string) => void;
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
  const modal = useRef<HTMLDialogElement>(null);
  const [course, setCourse] = useState("");
  const [plan, setPlan] = useState("");
  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const message = encodeURIComponent(
    "Hello The Sheikh Academy! " +
      (name.trim() ? "My name is " + name.trim() + ". " : "") +
      "I’d like to arrange two free 30-minute lessons" +
      (course ? " in " + course : "") +
      (plan ? " (interested in " + plan + ")" : "") +
      "." +
      (time.trim() ? " My preferred time is " + time.trim() + "." : ""),
  );

  return (
    <SiteContext.Provider
      value={{
        openTrial: (selection = "", selectedPlan = "") => {
          setCourse(selection);
          setPlan(selectedPlan);
          modal.current?.showModal();
        },
        contact,
        programs,
      }}
    >
      {children}
      <dialog
        ref={modal}
        aria-labelledby="trial-title"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="trial-box grid gap-4">
          <button className="close" aria-label="Close" onClick={() => modal.current?.close()}>
            <X />
          </button>
          <h2 id="trial-title">Book a Free Trial</h2>
          <p>Request two free 30-minute lessons. Our team will confirm your times with you.</p>
          {plan && (
            <div className="trial-plan-chip">
              Selected plan: <strong>{plan}</strong>
            </div>
          )}
          <label>
            Your name
            <input
              autoComplete="given-name"
              placeholder="Student or parent"
              value={name}
              maxLength={70}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Course
            <select value={course} onChange={(e) => setCourse(e.target.value)}>
              <option value="">Help me choose</option>
              {programs.map((p) => (
                <optgroup key={p.id} label={p.title}>
                  {p.courses.map((c) => (
                    <option key={c.slug}>{c.title}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            Preferred time and time zone
            <input
              placeholder="e.g. Saturday mornings, London"
              value={time}
              maxLength={110}
              onChange={(e) => setTime(e.target.value)}
            />
          </label>
          <a
            className="control gold"
            href={contact.whatsapp + "?text=" + message}
            target="_blank"
            rel="noopener noreferrer"
          >
            Continue on WhatsApp <ArrowUpRight size={18} />
          </a>
          <a
            className="text-link mx-auto"
            href={"mailto:" + contact.email + "?subject=Free%20trial%20request&body=" + message}
          >
            Request by email instead
          </a>
        </div>
      </dialog>
    </SiteContext.Provider>
  );
}

export function TrialButton({ compact = false, course, icon = "arrow" }: { compact?: boolean; course?: string; icon?: "arrow" | "calendar" }) {
  const { openTrial } = useContext(SiteContext);
  return (
    <button
      className={"control pf-control gold" + (compact ? " header-cta" : "")}
      onClick={() => openTrial(course)}
    >
      {icon === "calendar" ? <CalendarCheck size={18} aria-hidden="true" /> : null}
      Book a Free Trial
      {icon === "arrow" && (compact ? <ArrowUpRight size={18} aria-hidden="true" /> : <ArrowRight size={19} aria-hidden="true" />)}
    </button>
  );
}

export function Header({ course, page }: { course?: string; page?: "pricing" | "blogs" | "about" | "contact" | "courses" }) {
  const { openTrial, programs } = useContext(SiteContext);
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [solid, setSolid] = useState(!!page);
  const active = page ?? "home";
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (page) return;
    const hero = document.getElementById("home");
    if (!hero) return;
    const update = () => setSolid(hero.getBoundingClientRect().bottom <= (header.current?.offsetHeight ?? 0));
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
            <button
              type="button"
              className="control pf-control gold mobile-menu-cta"
              onClick={() => {
                reset();
                openTrial(course);
              }}
            >
              Book a Free Trial <ArrowRight size={19} aria-hidden="true" />
            </button>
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
                <button
                  key={c.slug}
                  aria-label={"Request a trial for " + c.title}
                  onClick={() => openTrial(c.title)}
                >
                  <span>{c.title}</span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </div>
            <button
              className="program-foot"
              aria-label={"Try two free lessons in " + p.title}
              onClick={() => openTrial(p.courses[0]?.title)}
            >
              <span>Try 2 free lessons</span>
              <ArrowRight size={16} />
            </button>
          </article>
        );
      })}
    </div>
  );
}

export function Whatsapp() {
  const { contact } = useContext(SiteContext);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = linkRef.current;
    if (!el) return;
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const remote = document.querySelector<HTMLElement>("#home .remote");

    const syncDesktopHeight = () => {
      const target = document.querySelector<HTMLElement>("#home .remote");
      if (!desktopMq.matches || !target) {
        el.style.removeProperty("--wa-desktop-bottom");
        return;
      }
      const r = target.getBoundingClientRect();
      const remoteCenterDocY = r.top + window.scrollY + r.height / 2;
      const waH = el.offsetHeight || 56;
      const rawBottom = Math.round(window.innerHeight - remoteCenterDocY - waH / 2);
      const clamped = Math.max(40, Math.min(rawBottom, Math.round(window.innerHeight * 0.42)));
      el.style.setProperty("--wa-desktop-bottom", `${clamped}px`);
    };

    syncDesktopHeight();
    const raf = window.requestAnimationFrame(syncDesktopHeight);
    document.fonts?.ready.then(syncDesktopHeight);
    const ro = remote ? new ResizeObserver(syncDesktopHeight) : null;
    if (remote && ro) ro.observe(remote);
    const hero = document.getElementById("home");
    if (hero && ro) ro.observe(hero);
    window.addEventListener("resize", syncDesktopHeight, { passive: true });
    desktopMq.addEventListener("change", syncDesktopHeight);

    return () => {
      window.cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", syncDesktopHeight);
      desktopMq.removeEventListener("change", syncDesktopHeight);
    };
  }, []);

  return (
    <a
      ref={linkRef}
      className="whatsapp"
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
