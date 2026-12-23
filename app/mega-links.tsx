"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookA,
  BookMarked,
  BookOpen,
  BookOpenText,
  ChevronDown,
  Compass,
  Feather,
  FileText,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Languages,
  MessageCircle,
  MoonStar,
  Newspaper,
  PenTool,
  ScrollText,
  Smile,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import type { MenuGroup } from "./catalog";
import type { SceneArt } from "./media";
import "./mega-links.css";

const BlogTopics = createContext<MenuGroup[]>([]);

export function BlogMenuProvider({ value, children }: { value: MenuGroup[]; children: React.ReactNode }) {
  return <BlogTopics.Provider value={value}>{children}</BlogTopics.Provider>;
}
export type Panel = "courses" | "blogs";

type Props = {
  kind: Panel;
  groups?: MenuGroup[];
  expanded: boolean;
  active: boolean;
  toggle: (open: boolean) => void;
  close: () => void;
};

const GROUP_ICONS: Record<string, LucideIcon> = {
  "Quran Studies": BookOpenText,
  "Arabic Language": Feather,
  "Islamic Studies": MoonStar,
  Memorization: BookMarked,
};

const COURSE_SLUG_ICONS: Record<string, LucideIcon> = {
  "master-the-art-of-quran-recitation": BookOpen,
  "quran-for-kids": Smile,
  "memorize-the-quran-effectively": BookMarked,
  "noorani-qaida-for-adults": BookA,
  "quranic-tafsir-made-simple": ScrollText,
  "arabic-for-beginners-course": Languages,
  "quranic-arabic": Sparkles,
  "conversational-arabic": MessageCircle,
  "arabic-grammar-made-easy-course": GraduationCap,
  "arabic-calligraphy-workshop-course": PenTool,
  "islamic-studies-program-course": Compass,
  "foundations-of-islamic-beliefs-course": Sun,
  "hadith-studies-course": ScrollText,
  "prophetic-seerah-course": Landmark,
  "fiqh-of-worship-course": HeartHandshake,
};

const ART_FALLBACK_ICONS: Record<SceneArt, LucideIcon> = {
  hero: BookOpen,
  kids: Smile,
  quran: BookMarked,
  arabic: PenTool,
  meaning: Sparkles,
  islam: MoonStar,
  qaida: BookA,
  conversation: MessageCircle,
};

function resolveItemIcon(isBlog: boolean, href: string, art: SceneArt): LucideIcon {
  if (isBlog) return FileText;
  const hashIndex = href.indexOf("#");
  const slug = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
  return COURSE_SLUG_ICONS[slug] ?? ART_FALLBACK_ICONS[art] ?? BookOpen;
}

export function MegaLinks({ kind, groups, expanded, active, toggle, close }: Props) {
  const topics = useContext(BlogTopics);
  const isBlog = kind === "blogs";
  const label = isBlog ? "Blog" : "Courses";
  const href = "/" + kind + "/";
  const id = kind + "-menu";
  const Icon = isBlog ? Newspaper : BookOpen;
  const entry = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(timer.current);
  useEffect(() => cancel, []);
  useEffect(() => {
    if (!expanded || window.matchMedia("(min-width:1024px)").matches) return;
    entry.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [expanded]);

  return (
    <div
      ref={entry}
      className="mega-entry"
      onPointerEnter={(e) => {
        cancel();
        if (e.pointerType === "mouse" && window.matchMedia("(min-width:1024px)").matches && !expanded) {
          timer.current = window.setTimeout(() => toggle(true), 110);
        }
      }}
      onPointerLeave={(e) => {
        cancel();
        if (e.pointerType === "mouse" && window.matchMedia("(min-width:1024px)").matches) {
          timer.current = window.setTimeout(() => toggle(false), 180);
        }
      }}
      onBlur={(e) => {
        if (
          window.matchMedia("(min-width:1024px)").matches &&
          e.relatedTarget &&
          !e.currentTarget.contains(e.relatedTarget)
        ) {
          cancel();
          toggle(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && expanded) {
          e.stopPropagation();
          cancel();
          toggle(false);
          button.current?.focus();
        }
      }}
    >
      <a href={href} onClick={close} aria-current={active ? "page" : undefined}>
        <Icon />
        {label}
      </a>
      <button
        type="button"
        ref={button}
        aria-label={label + " categories"}
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        onClick={() => {
          cancel();
          toggle(!expanded);
        }}
      >
        <ChevronDown />
      </button>
      {expanded && (
        <div className="mega-flyout" id={id}>
          <div className={"mega-grid mega-" + kind}>
            {(groups ?? topics).map((group) => {
              const GroupIcon = GROUP_ICONS[group.title] ?? (isBlog ? Newspaper : BookOpenText);
              return (
                <div key={group.href} className="mega-column">
                  <a href={group.href} onClick={close} className="mega-topic">
                    <span className="mega-topic-label">
                      <GroupIcon size={15} strokeWidth={1.85} aria-hidden="true" />
                      {group.title}
                    </span>
                    <ArrowUpRight className="mega-topic-arrow" aria-hidden="true" size={14} />
                  </a>
                  <div className="mega-list">
                    {group.links.map((item) => {
                      const ItemIcon = resolveItemIcon(isBlog, item.href, item.art);
                      return (
                        <a key={item.href} href={item.href} onClick={close} className="mega-item">
                          <span className="mega-icon" aria-hidden="true">
                            <ItemIcon size={14} strokeWidth={1.8} />
                          </span>
                          <span className="mega-item-text">{item.title}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <a href={href} className="mega-all" onClick={close}>
            {isBlog ? "View all articles" : "Explore all courses"}{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
