"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

export function HeaderV3() {
  const [scrolled, setScrolled] = useState(false)
  const [onDarkFooter, setOnDarkFooter] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("[data-site-footer]")
    if (!footer) return

    const observer = new IntersectionObserver(([entry]) => setOnDarkFooter(entry.isIntersecting), { threshold: 0 })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  const headerLink = cn(
    "underline underline-offset-4 transition-colors",
    onDarkFooter ? "text-white decoration-white/35 hover:decoration-white" : "text-navy-900 decoration-navy-900/30 hover:decoration-navy-900"
  )

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        onDarkFooter
          ? "border-white/10 bg-navy-950/90 text-white backdrop-blur-md"
          : scrolled
            ? "border-navy-900/10 bg-(--page-bg)/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`}>
          <Image src="/brand/roofx-logo.png" alt={`${site.name} — ${site.tagline}`} width={240} height={56} preload className={cn("h-9 w-auto transition-[filter] duration-300", onDarkFooter && "brightness-0 invert")} />
        </Link>
        <nav className={cn("flex items-center gap-5 text-sm font-medium sm:gap-7", onDarkFooter ? "text-white" : "text-navy-900")}>
          <a href="#workflow" className={cn("hidden sm:block", headerLink)}>
            How it works
          </a>
          <a href="#capabilities" className={cn("hidden sm:block", headerLink)}>
            Capabilities
          </a>
          <a href="#learning" className={cn("hidden lg:block", headerLink)}>
            Team learning
          </a>
          <a href="#copilot" className={cn("hidden sm:block", headerLink)}>
            Roof Copilot
          </a>
          <a href={site.loginUrl} className={headerLink}>
            Log in
          </a>
          {scrolled && (
            <a
              href={site.registerUrl}
              className="hidden rounded-full bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-hover motion-safe:animate-in motion-safe:fade-in sm:inline-flex"
            >
              Get started
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
