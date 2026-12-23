"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import "./motion.css";

// Observe only the elements that need a reveal. No CSS hides content before
// an observer fires, so a disabled/failed/delayed script cannot blank a page.
const TARGET_SELECTOR = "[data-reveal], [data-reveal-self]";

export default function ScrollMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || typeof IntersectionObserver === "undefined") return;
    let observer: IntersectionObserver | undefined;
    let mutation: MutationObserver | undefined;
    let timer = 0;
    let idle: number | undefined;
    const observed = new WeakSet<Element>();
    const alreadyVisible = new WeakSet<Element>();
    const start = () => {
      if (reduced.matches || observer) return;
      root.dataset.motion = "ready";
      observer = new IntersectionObserver(entries => {
        const incoming = entries.filter(e => e.isIntersecting)
          .map(e => e.target as HTMLElement).sort((a,b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
        incoming.forEach((el, i) => {
          observer?.unobserve(el);
          if (el.dataset.in === "true") return;
          if (alreadyVisible.has(el)) el.dataset.instant = "true";
          if (el.hasAttribute("data-reveal-self")) el.style.setProperty("--d", `${Math.min(i * 65, 260)}ms`);
          el.dataset.in = "true";
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
      const register = () => {
        document.querySelectorAll<HTMLElement>(TARGET_SELECTOR).forEach(el => {
          if (el.dataset.in === "true" || observed.has(el)) return;
          observed.add(el);
          const rect = el.getBoundingClientRect();
          if (rect.bottom <= 0) {
            el.dataset.instant = "true";
            el.dataset.in = "true";
          } else {
            // Do not briefly hide the content that has already been painted.
            if (rect.top < window.innerHeight * .90) alreadyVisible.add(el);
            observer?.observe(el);
          }
        });
      };
      register();
      const main = document.querySelector("main");
      if (main) {
        mutation = new MutationObserver(register);
        mutation.observe(main, {childList: true, subtree:true});
      }
    };
    // Allow the native hero paint and its high-priority image to start first.
    timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(start,{timeout: 650});
      else start();
    }, 120);
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      delete root.dataset.motion;
      observer?.disconnect();
      mutation?.disconnect();
    };
    reduced.addEventListener("change", onMotionChange);
    return () => {
      clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      observer?.disconnect();
      mutation?.disconnect();
      delete root.dataset.motion;
      reduced.removeEventListener("change",onMotionChange);
    };
  }, [pathname]);
  return null;
}
