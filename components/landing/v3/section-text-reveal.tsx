"use client";

import { useEffect } from "react";

const TEXT_SELECTOR = "h2:not(.sr-only), h3, p, [data-reveal-text]";
const STAGGER_MS = 70;
const MAX_DELAY_MS = 350;

/**
 * Subtle, direction-aware text reveal for each section inside `main`.
 * Text fades/slides in from below when scrolling down and from above when
 * scrolling up, and resets once it leaves the viewport so it replays both ways.
 */
export function SectionTextReveal({ exclude = "#top" }: { exclude?: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>(`main section:not(${exclude})`));
    const targets = sections.flatMap((section) =>
      Array.from(section.querySelectorAll<HTMLElement>(TEXT_SELECTOR)).filter(
        // Skip text that already has its own enter animation (e.g. live-swapped cards).
        (el) => !el.closest("[aria-live]") && !el.parentElement?.closest("[data-reveal]"),
      ),
    );

    const viewportHeight = window.innerHeight;
    targets.forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      const inView = bottom > 0 && top < viewportHeight;
      el.dataset.reveal = inView ? "in" : top >= viewportHeight ? "below" : "above";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        entering.forEach((entry, index) => {
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(index * STAGGER_MS, MAX_DELAY_MS)}ms`;
          el.dataset.reveal = "in";
        });

        entries
          .filter((entry) => !entry.isIntersecting)
          .forEach((entry) => {
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = "0ms";
            el.dataset.reveal = entry.boundingClientRect.top > 0 ? "below" : "above";
          });
      },
      { rootMargin: "-6% 0px -6% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        delete el.dataset.reveal;
        el.style.transitionDelay = "";
      });
    };
  }, [exclude]);

  return null;
}
