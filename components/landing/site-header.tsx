"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { navLinks, site } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-navy-900/10 bg-cream/85 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[96rem] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center" aria-label={`${site.name} home`}>
          <Image src="/brand/roofx-logo.png" alt={`${site.name} — ${site.tagline}`} width={240} height={56} preload className="h-10 w-auto" />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-navy-900/70 transition-colors hover:text-navy-900">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.loginUrl} className="px-3 py-2 text-sm font-semibold text-navy-900/80 hover:text-navy-900">
            Log in
          </a>
          <a
            href={site.registerUrl}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-hover"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 text-navy-900 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-navy-900/10 px-5 pt-2 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-navy-900/80 hover:text-navy-900"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a href={site.loginUrl} className="rounded-full border border-navy-900/20 py-2.5 text-center text-sm font-semibold text-navy-900">
              Log in
            </a>
            <a href={site.registerUrl} className="rounded-full bg-brand py-2.5 text-center text-sm font-semibold text-white">
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
