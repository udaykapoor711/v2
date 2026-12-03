import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ClipboardCheck,
  FileSignature,
  HardHat,
  MapPin,
  Plus,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";
import { DraggableHeroBadge } from "@/components/landing/v3/draggable-hero-badge";
import { RotatingProductWord } from "@/components/landing/v3/rotating-product-word";

const reveal =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:blur-in-sm motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards]";

const jobs = [
  {
    name: "Miller residence",
    detail: "Full replacement · Retail",
    color: "bg-brand",
  },
  {
    name: "Oak Street homes",
    detail: "Storm repair · Insurance",
    color: "bg-[#7C5CFF]",
  },
  {
    name: "Pinecrest duplex",
    detail: "Inspection scheduled",
    color: "bg-[#22A06B]",
  },
];

export function HeroV3() {
  return (
    <section
      id="top"
      data-bg="#F6F5F1"
      className="relative isolate overflow-hidden bg-cream"
    >
      <DotGridBackground />

      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:pt-36">
        <div className="relative z-10 max-w-xl">
          <p
            className={cn(
              "mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/75 px-3.5 py-2 text-xs font-bold tracking-wide text-brand",
              reveal,
            )}
          >
            <span className="size-2 rounded-full bg-brand" />
            Roofing CRM &amp; field operations
          </p>
          <h1
            className={cn(
              "text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.045em] text-navy-950 text-balance sm:text-6xl xl:text-7xl",
              reveal,
              "motion-safe:delay-100",
            )}
          >
            One{" "}
            <span className="relative inline-block bg-linear-to-r from-brand via-[#F0567A] to-[#7C5CFF] bg-clip-text pr-1 text-transparent">
              AI-powered
              <Sparkles
                aria-hidden
                className="absolute -top-2 -right-4 size-5 fill-[#7C5CFF] text-[#7C5CFF] sm:-top-3 sm:-right-5 sm:size-6"
              />
            </span>
            <br /> roofing CRM
            <br /> for your{" "}
            <span className="text-brand">
              <RotatingProductWord />
            </span>
          </h1>
          <p
            className={cn(
              "mt-6 max-w-lg text-base leading-relaxed text-navy-900/70 sm:text-lg",
              reveal,
              "motion-safe:delay-200",
            )}
          >
            Keep leads, jobs, crews, and customers moving together — from the
            first call to the final invoice.
          </p>
          <div
            className={cn(
              "mt-8 flex flex-wrap items-center gap-4",
              reveal,
              "motion-safe:delay-300",
            )}
          >
            <a
              href={site.registerUrl}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand pr-5 pl-6 text-[15px] font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-hover"
            >
              Create your account
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
          <div
            className={cn(
              "mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-navy-900/60",
              reveal,
              "motion-safe:delay-500",
            )}
          >
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-[#22A06B]" /> Built for roofing
              teams
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-[#22A06B]" /> One connected
              workspace
            </span>
          </div>
        </div>

        <div
          className={cn(
            "relative mx-auto w-full max-w-[620px] lg:ml-auto",
            reveal,
            "motion-safe:delay-300",
          )}
        >
          <div
            aria-hidden
            className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(243_112_33/0.14),transparent)] blur-2xl"
          />
          <DraggableHeroBadge className="top-3 left-1/2 -translate-x-1/2">
            <div className="motion-safe:animate-float flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-navy-950 shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5">
              <span className="grid size-8 place-items-center rounded-xl bg-brand/10 text-brand">
                <HardHat className="size-4" />
              </span>
              Built for roofers
            </div>
          </DraggableHeroBadge>
          <DraggableHeroBadge className="right-3 bottom-3">
            <div
              className="motion-safe:animate-float flex items-center gap-2 rounded-2xl bg-navy-950 px-3 py-2.5 text-sm font-semibold text-white shadow-xl shadow-navy-900/20 sm:px-4 sm:py-3"
              style={{ animationDelay: "1.4s" }}
            >
              <Image
                src="/screens/copilot-avatar.png"
                alt=""
                width={32}
                height={32}
                className="size-8 rounded-full bg-white/10 object-contain"
              />
              Roof Copilot / AI
            </div>
          </DraggableHeroBadge>

          <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/85 shadow-[0_36px_90px_-35px_rgb(0_19_56/0.38)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-navy-900/8 px-5 py-4 sm:px-6">
              <div>
                <p className="text-sm font-bold text-navy-950">
                  Your work, in motion
                </p>
                <p className="mt-0.5 text-xs text-navy-900/50">
                  Tuesday, June 18 · 8:42 AM
                </p>
              </div>
              <button
                type="button"
                aria-label="Add a job"
                className="grid size-9 place-items-center rounded-full bg-brand text-white shadow-md shadow-brand/25 transition-transform hover:scale-105"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 px-4 py-4 sm:gap-3 sm:px-6">
              <div className="rounded-2xl bg-[#FFF5EC] p-3.5 sm:p-4">
                <p className="text-[11px] font-semibold text-navy-900/55">
                  Active jobs
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-navy-950">
                  24
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#22A06B]">
                  +3 this week
                </p>
              </div>
              <div className="rounded-2xl bg-[#F2F0FF] p-3.5 sm:p-4">
                <p className="text-[11px] font-semibold text-navy-900/55">
                  New leads
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-navy-950">
                  08
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#7C5CFF]">
                  5 need follow-up
                </p>
              </div>
              <div className="rounded-2xl bg-[#EAF7F2] p-3.5 sm:p-4">
                <p className="text-[11px] font-semibold text-navy-900/55">
                  Completed
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-navy-950">
                  12
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#22A06B]">
                  This month
                </p>
              </div>
            </div>

            <div className="px-4 pb-5 sm:px-6">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-bold text-navy-950">
                  Today&apos;s jobs
                </p>
                <span className="text-xs font-semibold text-brand">
                  View schedule
                </span>
              </div>
              <div className="space-y-2.5">
                {jobs.map((job, index) => (
                  <div
                    key={job.name}
                    className="group flex items-center gap-3 rounded-2xl border border-navy-900/7 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-md hover:shadow-navy-900/5"
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl text-white",
                        job.color,
                      )}
                    >
                      {index === 0 ? (
                        <ClipboardCheck className="size-5" />
                      ) : index === 1 ? (
                        <FileSignature className="size-5" />
                      ) : (
                        <CalendarDays className="size-5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-navy-950">
                        {job.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-navy-900/55">
                        {job.detail}
                      </p>
                    </div>
                    <span className="hidden items-center gap-1 text-[11px] font-semibold text-navy-900/45 sm:flex">
                      <MapPin className="size-3" /> Nearby
                    </span>
                    <ArrowUpRight className="size-4 text-navy-900/35 transition-colors group-hover:text-brand" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-start border-t border-navy-900/8 bg-[#FAFBFD] px-5 py-3.5 sm:px-6">
              <div className="flex -space-x-2" aria-label="Three team members">
                <span className="grid size-7 place-items-center rounded-full border-2 border-white bg-[#D7EEFA] text-[9px] font-bold text-navy-900">
                  JM
                </span>
                <span className="grid size-7 place-items-center rounded-full border-2 border-white bg-[#FFE0CC] text-[9px] font-bold text-navy-900">
                  AL
                </span>
                <span className="size-7 overflow-hidden rounded-full border-2 border-white bg-[#E5DFFF]">
                  <Image
                    src="/screens/copilot-avatar.png"
                    alt=""
                    width={28}
                    height={28}
                    className="size-full object-cover"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
