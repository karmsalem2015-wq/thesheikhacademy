"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import "./motion.css";

const TARGET_SELECTOR = "[data-stage], [data-reveal-self]";

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduced.matches) {
      delete root.dataset.motion;
      return;
    }

    root.dataset.motion = "ready";

    const observed = new WeakSet<Element>();
    const justEnteredStages = new WeakSet<Element>();

    const revealInstant = (el: HTMLElement) => {
      el.dataset.instant = "true";
      el.dataset.in = "true";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const enteringStages: HTMLElement[] = [];
        const enteringSelf: HTMLElement[] = [];

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.dataset.in === "true") continue;

          if (el.hasAttribute("data-stage")) {
            enteringStages.push(el);
            justEnteredStages.add(el);
          } else {
            enteringSelf.push(el);
          }
        }

        for (const stage of enteringStages) {
          stage.dataset.in = "true";
        }

        if (enteringSelf.length > 0) {
          // Sort simultaneous entries visually (top-to-bottom, then left-to-right)
          // so desktop rows ripple cleanly across while stacked mobile items reveal on scroll.
          enteringSelf.sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            if (Math.abs(ra.top - rb.top) > 28) return ra.top - rb.top;
            return ra.left - rb.left;
          });

          enteringSelf.forEach((el, idx) => {
            const parentStage = el.closest("[data-stage]");
            const stageJustOpened = parentStage ? justEnteredStages.has(parentStage) : false;
            const baseOffset = stageJustOpened ? 130 : 0;
            const delay = Math.min(baseOffset + idx * 85, 380);
            el.style.setProperty("--d", `${delay}ms`);
            el.dataset.in = "true";
          });
        }

        if (enteringStages.length > 0) {
          window.setTimeout(() => {
            for (const s of enteringStages) justEnteredStages.delete(s);
          }, 50);
        }
      },
      {
        // Require the element to enter at least 15% inside the viewport from the bottom
        // so sections never trigger early while still off-screen, yet tall mobile sections still fire.
        rootMargin: "0px 0px -15% 0px",
        threshold: 0.01,
      },
    );

    const registerAll = () => {
      const vh = window.innerHeight || 800;
      const targets = document.querySelectorAll<HTMLElement>(TARGET_SELECTOR);
      const visibleNow: HTMLElement[] = [];

      for (const el of targets) {
        if (observed.has(el) || el.dataset.in === "true") continue;
        observed.add(el);

        const rect = el.getBoundingClientRect();
        // Already scrolled past above viewport (e.g. reload mid-page or #hash jump): show immediately
        if (rect.bottom <= 0) {
          revealInstant(el);
          continue;
        }
        // Currently visible on initial paint (e.g. inner page top banner): animate smoothly now
        if (rect.top < vh * 0.85 && rect.bottom > 0) {
          visibleNow.push(el);
          continue;
        }
        // Below the fold: wait strictly until the user scrolls into this section
        observer.observe(el);
      }

      if (visibleNow.length > 0) {
        requestAnimationFrame(() => {
          let selfIdx = 0;
          for (const el of visibleNow) {
            if (el.hasAttribute("data-reveal-self")) {
              el.style.setProperty("--d", `${Math.min(selfIdx * 80, 320)}ms`);
              selfIdx += 1;
            }
            el.dataset.in = "true";
          }
        });
      }
    };

    registerAll();

    // Observe dynamic DOM additions (e.g. live search filtering on /courses/)
    const main = document.querySelector("main");
    let mut: MutationObserver | undefined;
    if (main) {
      mut = new MutationObserver(() => registerAll());
      mut.observe(main, { childList: true, subtree: true });
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        delete root.dataset.motion;
        observer.disconnect();
        mut?.disconnect();
      }
    };
    reduced.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      mut?.disconnect();
      reduced.removeEventListener("change", onMotionChange);
    };
  }, [pathname]);

  return null;
}
