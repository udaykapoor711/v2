"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

type Phase = "loading" | "exiting" | "done";

const MIN_DURATION_MS = 1200;
const MAX_WAIT_MS = 4000;
const EXIT_MS = 900;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const pageLoaded = () =>
  document.readyState === "complete"
    ? Promise.resolve()
    : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));

/**
 * Full-screen intro loader: brand mark + centred counter, then the
 * whole panel slides up to reveal the page. Rendered on the server so it
 * covers the page from the first paint.
 */
export function PageLoader({ label = "Preparing your workspace" }: { label?: string }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let frame = 0;
    let value = 0;

    const render = () => {
      if (countRef.current) countRef.current.textContent = String(Math.round(value)).padStart(2, "0");
    };

    const tween = (from: number, to: number, duration: number) =>
      new Promise<void>((resolve) => {
        const start = performance.now();
        const step = (now: number) => {
          if (cancelled) return resolve();
          const t = Math.min(1, (now - start) / duration);
          value = from + (to - from) * easeOut(t);
          render();
          if (t < 1) frame = requestAnimationFrame(step);
          else resolve();
        };
        frame = requestAnimationFrame(step);
      });

    // Reduced motion: the loader is hidden by CSS and never blocks the page.
    if (reduced) return;

    const started = performance.now();
    // Climb to ~86 while the page loads, then finish once assets are ready.
    const climb = tween(0, 86, 1400);

    (async () => {
      await Promise.all([
        Promise.race([pageLoaded(), wait(MAX_WAIT_MS)]),
        Promise.race([document.fonts.ready, wait(2500)]),
        wait(Math.max(0, MIN_DURATION_MS - (performance.now() - started))),
      ]);
      await climb;
      if (cancelled) return;
      cancelAnimationFrame(frame);
      await tween(value, 100, 400);
      if (cancelled) return;

      setPhase("exiting");
      await wait(EXIT_MS);
      if (!cancelled) setPhase("done");
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="page-loader"
      data-phase={phase}
      role="status"
      aria-label={`Loading ${site.name}`}
      aria-hidden={phase !== "loading"}
    >
      {/* The logo PNG has ~63px of empty space on the right; nudge it so the visible mark centres over the text. */}
      <div className="page-loader__mark">
        <Image src="/brand/roofx-logo.png" alt="" width={240} height={56} preload className="h-10 w-auto translate-x-[11%] sm:h-12" />
      </div>
      <p className="page-loader__status">
        {label} <span ref={countRef} className="page-loader__count">00</span>
      </p>
      <noscript>
        <style>{".page-loader{display:none!important}"}</style>
      </noscript>
    </div>
  );
}
