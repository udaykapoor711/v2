import { ArrowRight, Check, HardHat, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";
import { DraggableHeroBadge } from "@/components/landing/v3/draggable-hero-badge";
import { RotatingProductWord } from "@/components/landing/v3/rotating-product-word";
import { HeroCopilotFlow } from "@/components/landing/v3/hero-copilot-flow";
import { HeroStageProvider } from "@/components/landing/v3/hero-stage";

const reveal =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:blur-in-sm motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards]";

export function HeroV3() {
  return (
    <section
      id="top"
      data-bg="#F6F5F1"
      className="relative isolate overflow-hidden bg-cream"
    >
      <DotGridBackground />

      <HeroStageProvider>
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
              <br /> for your needs.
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
              "relative mx-auto w-full max-w-[540px] lg:ml-auto",
              reveal,
              "motion-safe:delay-300",
            )}
          >
            <div
              aria-hidden
              className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(243_112_33/0.14),transparent)] blur-2xl"
            />
            <DraggableHeroBadge className="-top-8 left-1/2 -translate-x-1/2">
              <div className="motion-safe:animate-float flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-navy-950 shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/5">
                <span className="grid size-8 place-items-center rounded-xl bg-brand/10 text-brand">
                  <HardHat className="size-4" />
                </span>
                Built for roofers
              </div>
            </DraggableHeroBadge>

            <HeroCopilotFlow />
          </div>
        </div>
      </HeroStageProvider>
    </section>
  );
}
