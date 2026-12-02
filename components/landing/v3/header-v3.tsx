"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function HeaderV3() {
  const [scrolled, setScrolled] = useState(false);
  const [onDarkFooter, setOnDarkFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnDarkFooter(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const headerLink = cn(
    "transition-colors",
    onDarkFooter
      ? "text-white/90 hover:text-white"
      : "text-navy-900 hover:text-brand",
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        onDarkFooter
          ? "border-white/10 bg-navy-950/90 text-white backdrop-blur-md"
          : scrolled
            ? "border-navy-900/10 bg-(--page-bg)/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`}>
          <Image
            src="/brand/roofx-logo.png"
            alt={`${site.name} — ${site.tagline}`}
            width={240}
            height={56}
            preload
            className={cn(
              "h-9 w-auto transition-[filter] duration-300",
              onDarkFooter && "brightness-0 invert",
            )}
          />
        </Link>
        <nav
          className={cn(
            "flex items-center gap-5 text-sm font-medium sm:gap-7",
            onDarkFooter ? "text-white" : "text-navy-900",
          )}
        >
          <Link
            href="/capabilities"
            className={cn("hidden sm:block", headerLink)}
          >
            Features
          </Link>
          <Link href="/pricing" className={cn("hidden sm:block", headerLink)}>
            Pricing
          </Link>
          <Link
            href="/roof-copilot"
            className={cn("hidden lg:block", headerLink)}
          >
            Roof Copilot
          </Link>
          <Link
            href="/learning"
            className={cn("hidden lg:block", headerLink)}
          >
            Learning
          </Link>
          <Link href="/faq" className={cn("hidden xl:block", headerLink)}>
            FAQ
          </Link>
          <a
            href={site.loginUrl}
            className={cn(
              "rounded-full bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-hover",
            )}
          >
            Log in
          </a>
          <a
            href={site.registerUrl}
            aria-hidden={!scrolled}
            tabIndex={scrolled ? 0 : -1}
            className={cn(
              "hidden rounded-full bg-brand px-4 py-2 font-semibold text-white transition-[opacity,transform,background-color,visibility] duration-200 hover:bg-brand-hover sm:inline-flex",
              scrolled
                ? "visible translate-y-0 opacity-100"
                : "invisible pointer-events-none -translate-y-1 opacity-0",
            )}
          >
            Get started
          </a>
        </nav>
      </div>
    </header>
  );
}
