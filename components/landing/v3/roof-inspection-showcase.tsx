"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play, Sparkles } from "lucide-react";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";

export function RoofInspectionShowcase() {
  const [position, setPosition] = useState(52);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    let direction = 1;
    const timer = window.setInterval(() => {
      setPosition((current) => {
        if (current >= 74) direction = -1;
        if (current <= 26) direction = 1;
        return current + direction * 0.45;
      });
    }, 36);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-28">
      <DotGridBackground glow={false} interactive={false} />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-5 sm:px-8 sm:gap-12">
        <div className="max-w-3xl text-center">
          <h2 className="text-center text-4xl leading-[1.04] font-extrabold tracking-[-0.045em] text-navy-950 text-balance sm:text-5xl lg:text-6xl">
            See the damage. <span className="text-brand">Preview the repair.</span>
          </h2>
          <p className="mt-5 text-center text-base leading-relaxed text-navy-900/65 sm:text-lg">
            Review an AI damage scan, then compare the original roof with an
            AI-generated repair preview in one smooth view.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[1000px]">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(ellipse,rgb(243_112_33/0.14),transparent_70%)] blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[28px] border border-white bg-white p-3 shadow-[0_32px_90px_-42px_rgb(0_19_56/0.35)] ring-1 ring-navy-900/6 sm:rounded-[32px] sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3 px-1 py-1 sm:px-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#FFF0E5] text-brand">
                  <Sparkles aria-hidden className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-navy-950">
                    AI repair preview
                  </p>
                  <p className="mt-0.5 text-[11px] text-navy-900/45">
                    Roof inspection · Preview only
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                aria-label={isPlaying ? "Pause comparison animation" : "Play comparison animation"}
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#F6F5F1] px-3 text-xs font-semibold text-navy-900/70 transition hover:bg-[#EEECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {isPlaying ? (
                  <Pause aria-hidden className="size-3.5" />
                ) : (
                  <Play aria-hidden className="size-3.5" />
                )}
                <span className="hidden sm:inline">
                  {isPlaying ? "Pause" : "Play"}
                </span>
              </button>
            </div>

            <div className="relative aspect-[6/5] overflow-hidden rounded-[20px] bg-[#E8E6E0] sm:aspect-[1.38] sm:rounded-[24px]">
              <Image
                src="/swrs-e2e/ai-roof-before.png"
                alt="Roof with displaced and missing tiles before repair"
                fill
                priority={false}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${position}%)` }}
              >
                <Image
                  src="/swrs-e2e/ai-roof-after.png"
                  alt="AI-generated visual preview of the roof after repair"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>

              <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-navy-950 shadow-sm sm:top-4 sm:left-4 sm:text-xs">
                Before · Original
              </span>
              <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#258767] shadow-sm sm:top-4 sm:right-4 sm:text-xs">
                After · AI preview
              </span>

              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgb(0_0_0/0.3)]"
                style={{ left: `${position}%` }}
              >
                <span className="absolute top-1/2 left-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-brand text-white shadow-lg">
                  <span className="text-base leading-none">↔</span>
                </span>
              </div>

              <input
                type="range"
                min="20"
                max="80"
                step="1"
                value={Math.round(position)}
                onChange={(event) => {
                  setIsPlaying(false);
                  setPosition(Number(event.target.value));
                }}
                aria-label="Compare original roof with AI repair preview"
                className="absolute inset-0 z-10 size-full cursor-ew-resize opacity-0 focus-visible:rounded-[20px] focus-visible:outline-4 focus-visible:outline-brand"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-1 pt-3 sm:px-2 sm:pt-4">
              <span className="text-[11px] font-semibold text-navy-900/45">
                Drag to compare
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand">
                <span className="size-1.5 animate-pulse rounded-full bg-brand" />
                AI repair preview
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
