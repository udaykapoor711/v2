import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeDollarSign,
  CalendarCheck2,
  FileText,
  UsersRound,
} from "lucide-react";
import { HeaderV3 } from "@/components/landing/v3/header-v3";
import { FooterV3 } from "@/components/landing/v3/footer-v3";
import { site } from "@/lib/site";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";
import { RoofCopilotDemo } from "@/components/landing/v3/roof-copilot-demo";
import { RoofInspectionShowcase } from "@/components/landing/v3/roof-inspection-showcase";

export const roofCopilotMetadata: Metadata = {
  title: "Roof Copilot / AI — AI Assistant for Roofing Teams | RoofX",
  description:
    "Get context-aware AI assistance for CRM work, record lookups, and next steps in your roofing workflows with Roof Copilot / AI.",
};

const features = [
  {
    number: "01",
    icon: UsersRound,
    category: "CUSTOMER PIPELINE",
    title: "From lead to project",
    body: "Find customer records and follow work as a lead becomes an active project.",
    modules: ["Leads", "Projects"],
  },
  {
    number: "02",
    icon: FileText,
    category: "SCOPE & APPROVALS",
    title: "Keep the scope clear",
    body: "Create and review proposals, then track change orders as the job evolves.",
    modules: ["Proposals", "Change orders"],
  },
  {
    number: "03",
    icon: CalendarCheck2,
    category: "SCHEDULE & TEAM",
    title: "Coordinate people and work",
    body: "Plan visits, track tasks, and get context on employees and subcontractors.",
    modules: ["Appointments", "Tasks", "Employees", "Subcontractors"],
  },
  {
    number: "04",
    icon: BadgeDollarSign,
    category: "FINANCE & COMPANY",
    title: "Stay on top of the details",
    body: "Review invoice status, commission activity, and your organization details.",
    modules: ["Invoices", "Commissions", "Organization"],
  },
];

export function RoofCopilotPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-[#F6F5F1] pt-20">
        <section className="relative isolate overflow-hidden py-20 sm:py-28">
          <DotGridBackground />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p
                className={
                  "mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/75 px-3.5 py-2 text-xs font-bold tracking-wide text-brand"
                }
              >
                <span className="size-2 rounded-full bg-brand" />
                AI assistance for roofing operations
              </p>
              <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] font-extrabold tracking-[-0.045em] text-navy-950 text-balance sm:text-7xl">
                Meet <span className="text-brand">Roof Copilot / AI.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-900/70 sm:text-xl">
                Get contextual help with CRM work. Ask about records, explore
                next steps, and review suggested actions alongside your roofing
                workflows.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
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
                <Link
                  href="/features"
                  className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10 transition hover:ring-brand/50"
                >
                  Explore RoofX features
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[560px]">
              <div
                aria-hidden
                className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(ellipse,rgb(243_112_33/0.15),transparent_70%)] blur-xl"
              />
              <div className="relative">
                <RoofCopilotDemo />
              </div>
            </div>
          </div>
        </section>
        <RoofInspectionShowcase />
        <section className="relative isolate overflow-hidden bg-white py-20 sm:py-28">
          <DotGridBackground glow={false} interactive={false} />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div>
              <h2 className="text-center text-3xl font-extrabold tracking-[-0.04em] text-navy-950 text-balance sm:text-5xl">
                Help across the work your team already does.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {features.map(({ number, icon: Icon, category, title, body, modules }) => (
                <article
                  key={number}
                  className="group relative overflow-hidden rounded-[28px] border border-navy-900/8 bg-[#F8F7F4] p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_24px_60px_-38px_rgb(0_19_56/0.35)] sm:p-8"
                >
                  <div aria-hidden className="absolute -top-14 -right-12 size-40 rounded-full bg-brand/5 blur-2xl transition group-hover:bg-brand/10" />
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand shadow-sm ring-1 ring-navy-900/5">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold tracking-wide text-navy-900/35">
                      {number}<ArrowUpRight aria-hidden className="size-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <p className="relative mt-7 text-[10px] font-extrabold tracking-[0.16em] text-brand uppercase">
                    {category}
                  </p>
                  <h3 className="relative mt-2 text-2xl font-extrabold tracking-[-0.03em] text-navy-950">
                    {title}
                  </h3>
                  <p className="relative mt-3 max-w-lg text-sm leading-relaxed text-navy-900/65 sm:text-[15px]">
                    {body}
                  </p>
                  <div className="relative mt-6 flex flex-wrap gap-2 border-t border-navy-900/8 pt-5">
                    {modules.map((module) => (
                      <span key={module} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy-900/70 ring-1 ring-navy-900/6">
                        {module}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterV3 />
    </>
  );
}
