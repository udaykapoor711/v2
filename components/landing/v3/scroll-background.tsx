"use client"

import { useEffect } from "react"

export function ScrollBackground() {
  useEffect(() => {
    const root = document.documentElement
    const sections = document.querySelectorAll<HTMLElement>("[data-bg]")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) root.style.setProperty("--page-bg", (entry.target as HTMLElement).dataset.bg!)
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => {
      observer.disconnect()
      root.style.removeProperty("--page-bg")
    }
  }, [])

  return null
}
