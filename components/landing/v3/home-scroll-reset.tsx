"use client";

import { useEffect } from "react";

export function HomeScrollReset() {
  useEffect(() => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const reset = () => {
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      root.style.scrollBehavior = previousBehavior;
    };

    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(reset);
    });
    const timeout = window.setTimeout(reset, 100);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.history.scrollRestoration = previousRestoration === "manual" ? "auto" : previousRestoration;
    };
  }, []);

  return null;
}
