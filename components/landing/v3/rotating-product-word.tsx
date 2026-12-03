"use client"

import { useEffect, useState } from "react"
import { heroStages, useHeroStage } from "@/components/landing/v3/hero-stage"

const words = heroStages.map((stage) => stage.word)

export function RotatingProductWord() {
  const heroStage = useHeroStage()
  const [ownWord, setOwnWord] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [previous, setPrevious] = useState<number | null>(null)
  const [tracked, setTracked] = useState(heroStage?.stage ?? 0)

  // Inside the hero, follow the Copilot timeline; elsewhere rotate on our own.
  const synced = heroStage !== null
  const activeWord = synced ? heroStage.stage : ownWord

  if (synced && heroStage.stage !== tracked) {
    setPrevious(tracked)
    setTracked(heroStage.stage)
  }

  useEffect(() => {
    if (synced) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let fadeTimeout: number | undefined
    const interval = window.setInterval(() => {
      setIsVisible(false)
      fadeTimeout = window.setTimeout(() => {
        setOwnWord((current) => (current + 1) % words.length)
        setIsVisible(true)
      }, 220)
    }, 2100)

    return () => {
      window.clearInterval(interval)
      if (fadeTimeout !== undefined) window.clearTimeout(fadeTimeout)
    }
  }, [synced])

  return (
    <>
      <span aria-hidden="true" className="inline-grid align-baseline text-left">
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
          {words.reduce((longest, word) => (word.length > longest.length ? word : longest), "")}
        </span>
        {words.map((word, i) => {
          const active = i === activeWord && (synced || isVisible)
          const leaving = synced ? i === previous && !active : i !== activeWord
          return (
            <span
              key={word}
              className="col-start-1 row-start-1 whitespace-nowrap motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-safe:ease-in-out"
              style={{
                opacity: active ? 1 : 0,
                transform: active ? "translateY(0)" : leaving ? "translateY(-0.2em)" : "translateY(0.2em)",
              }}
            >
              {word}
            </span>
          )
        })}
      </span>
      <span className="sr-only">leads, inspections, proposals, scheduling, crews, change orders, and payments</span>
    </>
  )
}
