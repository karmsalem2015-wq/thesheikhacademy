"use client";

import { createContext, useContext, useRef, useEffect } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Newspaper } from "lucide-react";
import { thumbImageProps } from "./media";
import type { MenuGroup } from "./catalog";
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

export function MegaLinks({kind, groups, expanded, active, toggle, close}: Props) {
  const topics = useContext(BlogTopics);
  const isBlog = kind === "blogs";
  const label = isBlog ? "Blog" : "Courses";
  const href = "/" + kind + "/";
  const id = kind + "-menu";
  const Icon = isBlog ? Newspaper : BookOpen;
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(timer.current);
  useEffect(() => cancel, []);

  return (
    <div className="mega-entry"
      onPointerEnter={e => {
        cancel();
        if (e.pointerType === "mouse" && window.matchMedia("(min-width:1024px)").matches && !expanded) {
          timer.current = window.setTimeout(() => toggle(true), 120);
        }
      }}
      onPointerLeave={e => {
        cancel();
        if (e.pointerType === "mouse" && window.matchMedia("(min-width:1024px)").matches) {
          timer.current = window.setTimeout(() => toggle(false), 200);
        }
      }}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) { cancel(); toggle(false); }
      }}
      onKeyDown={e => {
        if (e.key === "Escape" && expanded) {
          e.stopPropagation();
          cancel();
          toggle(false);
          button.current?.focus();
        }
      }}>
      <a href={href} onClick={close} aria-current={active ? "page" : undefined}>
        <Icon />{label}
      </a>
      <button type="button" ref={button} aria-label={label + " categories"} aria-expanded={expanded}
        aria-controls={expanded ? id : undefined} onClick={() => {cancel(); toggle(!expanded);}}>
        <ChevronDown />
      </button>
      {expanded && (
        <div className="mega-flyout" id={id}>
          <div className={"mega-grid mega-" + kind}>
            {(groups ?? topics).map(group => (
              <div key={group.href} className="mega-column">
                <a href={group.href} onClick={close} className="mega-topic">
                  {group.title}<ArrowUpRight aria-hidden="true" size={16} />
                </a>
                {group.links.map(item => (
                  <a key={item.href} href={item.href} onClick={close} className="mega-item">
                    <img {...thumbImageProps(item.art)} sizes="54px" alt="" />
                    <span>{item.title}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
          <a href={href} className="mega-all" onClick={close}>
            {isBlog ? "View all articles" : "Explore all courses"} <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
