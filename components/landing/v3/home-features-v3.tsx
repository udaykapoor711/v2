"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CalendarDays,
  ChartColumn,
  CircleCheckBig,
  ClipboardCheck,
  CreditCard,
  FilePen,
  FileSignature,
  FolderKanban,
  GraduationCap,
  HardHat,
  House,
  ListTodo,
  Mic,
  Package,
  Receipt,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
  WalletCards,
  Workflow,
} from "lucide-react";

type Tool = { icon: LucideIcon; label: string };
type Module = {
  icon: LucideIcon;
  name: string;
  summary: string;
  tools: Tool[];
};

// Mirrors the RoofX app navigation: Projects → Resources.
const modules: Module[] = [
  {
    icon: FolderKanban,
    name: "Projects",
    summary: "Retail and insurance jobs, from first lead to signed proposal.",
    tools: [
      { icon: UserPlus, label: "Leads & customers" },
      { icon: ShieldCheck, label: "Insurance leads & scopes" },
      { icon: FileSignature, label: "Estimates & e-sign proposals" },
      { icon: FilePen, label: "Change orders" },
      { icon: House, label: "Homeowner project link" },
    ],
  },
  {
    icon: Users,
    name: "Work Force",
    summary:
      "Your office, crews, and subcontractors, each with the right access.",
    tools: [
      { icon: Users, label: "Employees" },
      { icon: HardHat, label: "Subcontractor invites" },
      { icon: Package, label: "Subcontractor job view" },
      { icon: ShieldCheck, label: "Roles & permissions" },
    ],
  },
  {
    icon: CalendarDays,
    name: "Calendar",
    summary: "Appointments, inspections, jobs, and tasks on one schedule.",
    tools: [
      { icon: CalendarClock, label: "Appointments & jobs" },
      { icon: ClipboardCheck, label: "Inspection checklists" },
      { icon: ListTodo, label: "Tasks" },
      { icon: Package, label: "Purchase & work orders" },
    ],
  },
  {
    icon: WalletCards,
    name: "Finance",
    summary: "Invoices and payments tied to every project.",
    tools: [
      { icon: Receipt, label: "Invoices" },
      { icon: CreditCard, label: "Payment records" },
      { icon: House, label: "Homeowner invoice view" },
    ],
  },
  {
    icon: ChartColumn,
    name: "Reports",
    summary: "Dashboards that show how jobs, sales, and payments are moving.",
    tools: [
      { icon: TrendingUp, label: "Pipeline overview" },
      { icon: FolderKanban, label: "Active & scheduled jobs" },
      { icon: WalletCards, label: "Payment status" },
    ],
  },
  {
    icon: Workflow,
    name: "Work Sequence",
    summary: "Follow each job stage by stage, from sale to completion.",
    tools: [
      { icon: Workflow, label: "Stage-by-stage job view" },
      { icon: FileSignature, label: "Production handoff" },
      { icon: CircleCheckBig, label: "Completion checklist" },
    ],
  },
  {
    icon: GraduationCap,
    name: "Resources",
    summary: "Train your team with courses and sales-call practice.",
    tools: [
      { icon: BookOpen, label: "Courses & assessments" },
      { icon: Sparkles, label: "AI-assisted quiz builder" },
      { icon: Mic, label: "Voice mock-call practice" },
    ],
  },
];

const AUTOPLAY_MS = 5000;

export function HomeFeaturesV3() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const current = modules[active];
  const ModuleIcon = current.icon;

  useEffect(() => {
    if (
      !autoplay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % modules.length),
      AUTOPLAY_MS,
    );
    return () => window.clearInterval(timer);
  }, [autoplay]);

  const select = (index: number) => {
    setAutoplay(false);
    setActive(index);
  };

  return (
    <section
      id="features"
      data-bg="#F6F5F1"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_35_90/0.055)_1px,transparent_1.2px)] bg-size-[24px_24px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-6xl">
            Tools for every part of the{" "}
            <span className="text-brand">roofing job.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-navy-900/65 sm:text-lg">
            Seven connected workspaces, from the first lead to the final
            payment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
          {/* Module list — styled after the app's top navigation */}
          <div
            role="tablist"
            aria-label="RoofX workspaces"
            aria-orientation="vertical"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {modules.map(({ icon: Icon, name }, index) => {
              const selected = index === active;
              return (
                <button
                  key={name}
                  id={`feature-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="feature-panel"
                  onClick={() => select(index)}
                  className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:text-base lg:py-3.5 ${selected ? "border-navy-950 bg-navy-950 text-white shadow-[0_16px_40px_-24px_rgb(0_19_56/0.7)]" : "border-navy-900/8 bg-white/70 text-navy-900/70 hover:border-navy-900/15 hover:bg-white hover:text-navy-950"}`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${selected ? "bg-white/12 text-brand" : "bg-navy-900/5 text-navy-900/60 group-hover:text-brand"}`}
                  >
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="whitespace-nowrap">{name}</span>
                  <ArrowRight
                    aria-hidden
                    className={`ml-auto hidden size-4 transition-all lg:block ${selected ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                  />
                  {selected && autoplay && (
                    <span
                      aria-hidden
                      key={active}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand motion-safe:animate-[feature-progress_linear_forwards] motion-reduce:hidden"
                      style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active module panel */}
          <div
            id="feature-panel"
            role="tabpanel"
            aria-labelledby={`feature-tab-${active}`}
            aria-live="polite"
            className="relative overflow-hidden rounded-[28px] border border-navy-900/8 bg-white shadow-[0_32px_80px_-42px_rgb(0_19_56/0.4)]"
          >
            <div className="flex items-center gap-2 bg-navy-950 px-5 py-3 text-xs font-semibold text-white/55 sm:px-7">
              <span className="text-white/80">RoofX</span>
              <span aria-hidden>/</span>
              <span className="text-white">{current.name}</span>
              <span className="ml-auto tabular-nums">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(modules.length).padStart(2, "0")}
              </span>
            </div>

            <div
              key={active}
              className="p-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/25">
                  <ModuleIcon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-3xl">
                    {current.name}
                  </h3>
                  <p className="mt-1 text-[15px] leading-snug text-navy-900/65">
                    {current.summary}
                  </p>
                </div>
              </div>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {current.tools.map(({ icon: ToolIcon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-2xl border border-navy-900/8 bg-[#F8F9FC] px-4 py-3.5 text-sm font-semibold text-navy-950"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm ring-1 ring-navy-900/5">
                      <ToolIcon aria-hidden className="size-4" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-navy-900/8 pt-5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-navy-900/55">
                  <Sparkles aria-hidden className="size-3.5 text-brand" /> Roof
                  Copilot / AI works across every workspace
                </span>
                <Link
                  href="/features"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-950 transition hover:text-brand"
                >
                  Explore all features{" "}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
