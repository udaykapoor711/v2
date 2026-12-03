import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";
import { RoofCopilotDemo } from "@/components/landing/v3/roof-copilot-demo";

const benefits = [
  "Find the CRM details you need",
  "Get help with the work in front of you",
  "Review suggested actions before they happen",
];

export function RoofCopilotSection() {
  return (
    <section
      id="copilot"
      data-bg="#ffffff"
      className="relative isolate overflow-hidden bg-white py-24 sm:py-32"
    >
      <DotGridBackground glow={false} interactive={false} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-navy-950 text-balance sm:text-6xl">
            A little help to{" "}
            <span className="text-brand">keep work moving.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-900/65 sm:text-lg">
            Roof Copilot / AI brings AI assistance into your CRM, with context
            from your roofing workflows to help answer questions and surface
            useful next steps.
          </p>
          <ul className="mt-7 space-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-sm font-semibold text-navy-900/75"
              >
                <Check aria-hidden className="size-4 shrink-0 text-[#258767]" />
                {benefit}
              </li>
            ))}
          </ul>
          <Link
            href="/roof-copilot"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-900"
          >
            Discover Roof Copilot / AI{" "}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-navy-900/45">
            Available assistance depends on your account and enabled workflows.
            Review suggested actions before proceeding.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-[560px]">
          <RoofCopilotDemo />
        </div>
      </div>
    </section>
  );
}
