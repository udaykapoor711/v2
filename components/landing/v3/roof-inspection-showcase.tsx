"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ImageIcon,
  type LucideIcon,
  Pause,
  Play,
  ScanSearch,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";

type Step = {
  number: string;
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  points: string[];
  image: string;
  alt: string;
  callout: { eyebrow: string; text: string; tone: string };
};

const STEP_DURATION = 6500;

const steps: Step[] = [
  {
    number: "01",
    icon: ImageIcon,
    label: "Before image",
    title: "Upload a photo, get an instant summary",
    body: "Drop in an inspection photo and Roof Copilot describes what it sees in plain language.",
    points: ["Plain-language AI summary", "Timestamped and attributed upload"],
    image: "/swrs-e2e/AI%20inspection%20.png",
    alt: "Inspection image of a damaged tiled roof with an AI-written summary of the damage",
    callout: {
      eyebrow: "AI summary",
      text: "Displaced, broken and missing tiles across the central-left plane.",
      tone: "bg-sky-50 text-sky-700 ring-sky-200",
    },
  },
  {
    number: "02",
    icon: ScanSearch,
    label: "AI damage scan",
    title: "Every issue found, boxed and labeled",
    body: "The damage scan marks each problem area on the photo and lists it as an editable issue.",
    points: ["Missing, broken, loose shingles & holes", "Add, edit or annotate issues yourself"],
    image: "/swrs-e2e/ai%20inspection%202.webp",
    alt: "AI damage scan with bounding boxes around four detected roof issues and an issue list",
    callout: {
      eyebrow: "Detected",
      text: "4 issues flagged in under a minute.",
      tone: "bg-red-50 text-red-700 ring-red-200",
    },
  },
  {
    number: "03",
    icon: WandSparkles,
    label: "AI repair preview",
    title: "Show homeowners the finished roof",
    body: "Generate a realistic after image from a simple prompt and compare it side by side.",
    points: ["Before / after comparison", "Guide the result with a text prompt"],
    image: "/swrs-e2e/ai%20inspection%203.webp",
    alt: "Side-by-side comparison of the damaged roof and an AI-generated repaired roof",
    callout: {
      eyebrow: "Preview ready",
      text: "Repair visual generated from the original photo.",
      tone: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    },
  },
];

export function RoofInspectionShowcase() {
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  const running = isPlaying && !isHovering;

  useEffect(() => {
    if (!running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % steps.length),
      STEP_DURATION,
    );
    return () => window.clearTimeout(timer);
  }, [active, running]);

  const current = steps[active];

  return (
    <section className="relative isolate overflow-hidden bg-white py-20 sm:py-28">
      <DotGridBackground glow={false} interactive={false} />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl leading-[1.04] font-extrabold tracking-[-0.045em] text-navy-950 text-balance sm:text-5xl lg:text-6xl">
            See the damage. <span className="text-brand">Preview the repair.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-900/65 sm:text-lg">
            One photo becomes a written summary, a labeled damage scan, and a
            repair preview your customer can actually picture.
          </p>
        </div>

        <div
          className="mt-14 grid items-center gap-8 lg:mt-16 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.6fr)] lg:gap-12"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Step selector */}
          <div className="order-2 lg:order-1">
            <div role="tablist" aria-label="AI inspection steps" className="flex flex-col gap-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const selected = index === active;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    id={`inspection-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="inspection-panel"
                    onClick={() => setActive(index)}
                    className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                      selected
                        ? "border-brand/25 bg-white shadow-[0_24px_60px_-34px_rgb(0_19_56/0.35)]"
                        : "border-navy-900/8 bg-[#F8F7F4]/80 hover:border-navy-900/15 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${
                          selected
                            ? "bg-brand text-white shadow-[0_8px_24px_-6px_rgb(243_112_33/0.7)]"
                            : "bg-white text-navy-900/45 ring-1 ring-navy-900/8 group-hover:text-brand"
                        }`}
                      >
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-[10px] font-extrabold tracking-[0.16em] uppercase transition ${
                            selected ? "text-brand" : "text-navy-900/40"
                          }`}
                        >
                          Step {step.number} · {step.label}
                        </p>
                        <h3
                          className={`mt-1.5 text-lg leading-snug font-bold tracking-[-0.02em] transition ${
                            selected ? "text-navy-950" : "text-navy-900/60"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <div
                          className={`grid transition-all duration-500 ease-out ${
                            selected ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="text-sm leading-relaxed text-navy-900/60">{step.body}</p>
                            <ul className="mt-3 space-y-1.5">
                              {step.points.map((point) => (
                                <li key={point} className="flex items-center gap-2 text-[13px] font-medium text-navy-900/75">
                                  <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progress bar */}
                    {selected && (
                      <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-navy-900/8">
                        <span
                          key={`${active}-${running}`}
                          className="block h-full origin-left bg-brand"
                          style={{
                            animation: running
                              ? `inspection-progress ${STEP_DURATION}ms linear forwards`
                              : undefined,
                            transform: running ? undefined : "scaleX(1)",
                          }}
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((playing) => !playing)}
              aria-label={isPlaying ? "Pause step autoplay" : "Play step autoplay"}
              className="mt-5 inline-flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-xs font-semibold text-navy-900/65 ring-1 ring-navy-900/10 transition hover:text-navy-950 hover:ring-brand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {isPlaying ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
              {isPlaying ? "Pause tour" : "Play tour"}
            </button>
          </div>

          {/* Product window */}
          <div className="relative order-1 lg:order-2">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(ellipse,rgb(243_112_33/0.16),transparent_70%)] blur-2xl"
            />
            <div
              id="inspection-panel"
              role="tabpanel"
              aria-labelledby={`inspection-tab-${active}`}
              className="relative overflow-hidden rounded-[22px] bg-white p-1.5 shadow-[0_40px_110px_-45px_rgb(0_19_56/0.45)] ring-1 ring-navy-900/8 sm:rounded-[28px] sm:p-2"
            >
              {/* Window chrome */}
              <div className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="size-2.5 rounded-full bg-[#28C840]" />
                </div>
                <div className="flex flex-1 justify-center">
                  <span className="hidden items-center gap-1.5 rounded-md bg-[#F3F2EE] px-3 py-1 text-[11px] font-medium text-navy-900/55 sm:inline-flex">
                    <Sparkles aria-hidden className="size-3 text-brand" />
                    RoofX · Inspection · {current.label}
                  </span>
                </div>
                <span className="w-[42px]" />
              </div>

              <div className="relative aspect-[1590/786] overflow-hidden rounded-[16px] bg-[#F6F5F1] ring-1 ring-navy-900/5 sm:rounded-[20px]">
                {steps.map((step, index) => (
                  <Image
                    key={step.image}
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    priority={index === 0}
                    className={`object-cover object-top transition-all duration-700 ease-out ${
                      index === active ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
                    }`}
                    aria-hidden={index !== active}
                  />
                ))}
              </div>
            </div>

            {/* Floating callout */}
            <div
              key={active}
              className="absolute -bottom-5 left-4 hidden max-w-[260px] animate-[inspection-pop_500ms_ease-out_both] rounded-2xl bg-white p-3.5 shadow-[0_20px_50px_-20px_rgb(0_19_56/0.55)] ring-1 ring-navy-900/5 sm:-bottom-6 sm:-left-6 sm:block sm:max-w-[290px] sm:p-4"
            >
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase ring-1 ${current.callout.tone}`}>
                <span className="size-1.5 animate-pulse rounded-full bg-current" />
                {current.callout.eyebrow}
              </span>
              <p className="mt-2 text-[13px] leading-snug font-semibold text-navy-950">
                {current.callout.text}
              </p>
            </div>

            {/* Step dots (mobile) */}
            <div className="mt-6 flex justify-center gap-2 sm:mt-10 lg:hidden">
              {steps.map((step, index) => (
                <span
                  key={step.number}
                  aria-hidden
                  className={`h-1.5 rounded-full transition-all ${
                    index === active ? "w-6 bg-brand" : "w-1.5 bg-navy-900/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
