"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function HeaderV3() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [menuOpen, pathname]);

  const headerLink = "text-navy-900 transition-colors hover:text-brand";
  const mobileLinks = [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Roof Copilot / AI", href: "/roof-copilot" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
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
          <button
            type="button"
            className="-mr-2 grid size-10 place-items-center rounded-full text-navy-950 transition-colors hover:bg-navy-900/5 sm:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </div>
    </header>
    {mounted && createPortal(<nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-x-0 top-20 bottom-0 z-[60] overscroll-contain overflow-y-auto border-t border-navy-900/10 bg-(--page-bg)/98 px-5 pt-8 pb-8 backdrop-blur-md transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none sm:hidden",
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 pointer-events-none opacity-0",
        )}
      >
          <div className="mx-auto grid max-w-7xl content-start gap-2">
            {mobileLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: menuOpen ? `${80 + mobileLinks.findIndex((link) => link.href === href) * 45}ms` : "0ms" }}
                className={cn(
                  "rounded-2xl px-4 py-4 text-xl font-semibold text-navy-950 transition-[opacity,transform,background-color] duration-300 ease-out hover:translate-x-1 hover:bg-navy-900/5 motion-reduce:transition-none",
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                )}
              >
                {label}
              </Link>
            ))}
            <a
              href={site.registerUrl}
              tabIndex={menuOpen ? 0 : -1}
              style={{ transitionDelay: menuOpen ? `${80 + mobileLinks.length * 45}ms` : "0ms" }}
              className={cn(
                "mt-5 rounded-full bg-brand px-5 py-4 text-center text-base font-semibold text-white transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-brand-hover motion-reduce:transition-none",
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              Get started
            </a>
          </div>
      </nav>, document.body)}
    </>
  );
}
