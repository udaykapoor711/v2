"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function HeaderV3() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerLink = "text-navy-900 transition-colors hover:text-brand";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled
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
            className="h-9 w-auto transition-[filter] duration-300"
          />
        </Link>
        <nav
          className={cn(
            "flex items-center gap-5 text-sm font-medium sm:gap-7",
            "text-navy-900",
          )}
        >
          <Link href="/features" className={cn("hidden sm:block", headerLink)}>
            Features
          </Link>
          <Link href="/pricing" className={cn("hidden sm:block", headerLink)}>
            Pricing
          </Link>
          <Link
            href="/roof-copilot"
            className={cn("hidden lg:block", headerLink)}
          >
            Roof Copilot / AI
          </Link>
          {/* <Link href="/learning" className={cn("hidden lg:block", headerLink)}>
            Learning
          </Link> */}
          <Link href="/faq" className={cn("hidden xl:block", headerLink)}>
            Faq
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
