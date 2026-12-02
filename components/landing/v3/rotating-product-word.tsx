"use client"

import { useEffect, useState } from "react"

const words = ["leads", "inspections", "proposals", "scheduling", "crews", "training", "payments"]

export function RotatingProductWord() {
  const [activeWord, setActiveWord] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let fadeTimeout: number | undefined
    const interval = window.setInterval(() => {
      setIsVisible(false)
      fadeTimeout = window.setTimeout(() => {
        setActiveWord((current) => (current + 1) % words.length)
        setIsVisible(true)
      }, 220)
    }, 2100)

    return () => {
      window.clearInterval(interval)
      if (fadeTimeout !== undefined) window.clearTimeout(fadeTimeout)
    }
  }, [])

  return (
    <>
      <span aria-hidden="true" className="inline-grid align-baseline text-left">
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {words.reduce((longest, word) => (word.length > longest.length ? word : longest), "")}
        </span>
        {words.map((word, i) => {
          const active = i === activeWord && isVisible
          const incoming = i === activeWord && !isVisible
          return (
            <span
              key={word}
              className="col-start-1 row-start-1 whitespace-nowrap motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-in-out"
              style={{
                opacity: active ? 1 : 0,
                transform: active ? "translateY(0)" : incoming ? "translateY(0.2em)" : "translateY(-0.2em)",
              }}
            >
              {word}
            </span>
          )
        })}
      </span>
      <span className="sr-only">leads, inspections, proposals, scheduling, crews, training, and payments</span>
    </>
  )
}
