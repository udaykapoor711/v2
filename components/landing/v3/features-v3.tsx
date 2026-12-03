import type { ReactNode } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  House,
  WalletCards,
} from "lucide-react";
import Link from "next/link";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";
import {
  CapabilityBento,
  CapabilityFlow,
  CapabilityIndex,
} from "@/components/landing/v3/capabilities-sections";
import { FeatureWorkflows } from "@/components/landing/v3/feature-workflows";
import { site } from "@/lib/site";

export function Features() {
  return (
    <div id="features" className="scroll-mt-20">
      <section data-bg="#F6F5F1" className="relative isolate overflow-hidden bg-cream">
        <DotGridBackground />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:pb-24">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-brand uppercase shadow-sm shadow-brand/5">
                <span aria-hidden className="size-1.5 rounded-full bg-brand" />{" "}
                The RoofX toolkit
              </p>
              <h1 className="mt-6 text-5xl leading-[0.99] font-extrabold tracking-[-0.055em] text-balance text-navy-950 sm:text-6xl lg:text-[4.4rem]">
                From first call to{" "}
                <span className="text-brand">final payment.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-navy-900/65 sm:text-lg">
                One connected workspace for the people, projects, and details
                that keep a roofing business moving.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#feature-list"
                  className="group inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Explore features{" "}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </a>
                <Link
                  href="/pricing"
                  className="rounded-full px-4 py-3 text-sm font-semibold text-navy-900/70 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  See plans
                </Link>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-navy-900/55 sm:text-sm">
                {["Sales", "Field work", "Billing", "Homeowners"].map(
                  (item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <Check aria-hidden className="size-3.5 text-brand" />
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px] animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
              <div
                aria-hidden
                className="absolute -inset-5 rounded-[36px] bg-[radial-gradient(ellipse,rgb(243_112_33/0.16),transparent_68%)] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[28px] border border-white bg-white p-4 shadow-[0_32px_90px_-42px_rgb(0_19_56/0.35)] sm:rounded-[34px] sm:p-6">
                <div className="flex items-center justify-between border-b border-navy-900/8 pb-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.16em] text-navy-900/40 uppercase">
                      Project overview
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-navy-950">
                      A clearer path to done
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E8F5EF] px-3 py-1.5 text-[10px] font-bold text-[#258767]">
                    On track
                  </span>
                </div>
                <div className="mt-5 rounded-2xl bg-[#F8F8F6] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-navy-900/50">
                        ACTIVE PROJECT
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-navy-950 sm:text-base">
                        Willow Creek roof replacement
                      </p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FFF0E5] text-brand">
                      <House aria-hidden className="size-5" />
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-4 gap-1.5 sm:gap-2">
                    {["Lead", "Inspect", "Proposal", "Build"].map(
                      (stage, index) => (
                        <div key={stage}>
                          <div
                            className={`h-1.5 rounded-full ${index < 3 ? "bg-brand" : "bg-navy-900/10"}`}
                          />
                          <p
                            className={`mt-2 text-[9px] font-bold sm:text-[11px] ${index < 3 ? "text-navy-950" : "text-navy-900/40"}`}
                          >
                            {stage}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-navy-900/8 p-3.5 sm:p-4">
                    <span className="grid size-8 place-items-center rounded-xl bg-[#EDF5F8] text-[#2986A3]">
                      <CalendarDays aria-hidden className="size-4" />
                    </span>
                    <p className="mt-3 text-[10px] font-semibold text-navy-900/45">
                      NEXT APPOINTMENT
                    </p>
                    <p className="mt-1 text-xs font-bold text-navy-950 sm:text-sm">
                      Roof inspection
                    </p>
                    <p className="mt-1 text-[10px] text-navy-900/50">
                      Tomorrow · 9:30 AM
                    </p>
                  </div>
                  <div className="rounded-2xl border border-navy-900/8 p-3.5 sm:p-4">
                    <span className="grid size-8 place-items-center rounded-xl bg-[#F0EDFF] text-[#6E63C9]">
                      <WalletCards aria-hidden className="size-4" />
                    </span>
                    <p className="mt-3 text-[10px] font-semibold text-navy-900/45">
                      PAYMENT STATUS
                    </p>
                    <p className="mt-1 text-xs font-bold text-navy-950 sm:text-sm">
                      Deposit received
                    </p>
                    <p className="mt-1 text-[10px] text-navy-900/50">
                      Invoice updated
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-2xl bg-navy-950 px-4 py-3.5 text-white">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10">
                    <ClipboardList aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold text-white/50">
                      TEAM CHECKLIST
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-bold">
                      Materials confirmed · Crew assigned
                    </span>
                  </span>
                  <span className="text-[10px] font-bold text-[#A8E2C5]">
                    READY
                  </span>
                </div>
              </div>
              <div
                aria-hidden
                className="absolute -right-3 top-[18%] hidden animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-white bg-white px-3.5 py-2.5 shadow-lg shadow-navy-900/10 motion-reduce:animate-none sm:block"
              >
                <span className="flex items-center gap-2 text-[11px] font-bold text-navy-950">
                  <span className="size-2 rounded-full bg-[#258767]" /> Teams in
                  sync
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <DotSection>
        <CapabilityFlow />
      </DotSection>
      <DotSection className="py-20 sm:py-28">
        <FeatureWorkflows />
      </DotSection>
      <DotSection>
        <CapabilityBento />
      </DotSection>
      <DotSection className="pt-16 pb-24 sm:pt-20 sm:pb-32">
        <CapabilityIndex />
        <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy-950 p-6 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-lg font-bold">
              Want to see how it fits your team?
            </p>
            <p className="mt-1 text-sm text-white/65">
              Create your account, or see how Roof Copilot / AI helps along the way.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/roof-copilot"
              className="rounded-full px-4 py-3 text-sm font-semibold text-white/75 transition hover:text-white"
            >
              Explore Roof Copilot / AI
            </Link>
            <a
              href={site.registerUrl}
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Get started{" "}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </DotSection>
    </div>
  );
}

function DotSection({
  children,
  className = "py-16 sm:py-20",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-white px-5 sm:px-8 ${className}`}
    >
      <DotGridBackground glow={false} interactive={false} />
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
