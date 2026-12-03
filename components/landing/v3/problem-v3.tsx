"use client"

import { useState } from "react"
import {
  ArrowLeftRight,
  CalendarDays,
  Check,
  ClipboardCheck,
  ClipboardList,
  FileSignature,
  FileSpreadsheet,
  FileText,
  MessagesSquare,
  PanelsTopLeft,
  Receipt,
  Search,
  UserPlus,
} from "lucide-react"
import { cn } from "@/lib/utils"

const fragments = [
  { icon: FileSpreadsheet, tool: "Leads spreadsheet", gap: "Who called the homeowner back?", className: "-rotate-3 sm:ml-2" },
  { icon: FileText, tool: "Estimate_v3_FINAL.pdf", gap: "Which version did they sign?", className: "rotate-2 sm:ml-16" },
  { icon: MessagesSquare, tool: "Crew group text", gap: "Wrong address went out", className: "-rotate-1 sm:ml-6" },
  { icon: ClipboardList, tool: "Paper change order", gap: "Still in the truck, unsigned", className: "rotate-3 sm:ml-20" },
  { icon: Receipt, tool: "Separate invoicing app", gap: "Invoice sent two weeks late", className: "-rotate-2 sm:ml-10" },
]

const stages = [
  { icon: UserPlus, title: "Lead captured", body: "Retail or insurance, with property and contact details" },
  { icon: Search, title: "Inspection booked", body: "Appointment on the shared calendar" },
  { icon: FileSignature, title: "Proposal signed", body: "Homeowner reviews and signs from a link" },
  { icon: CalendarDays, title: "Job scheduled", body: "Crew, tasks, work orders, and change orders" },
  { icon: Receipt, title: "Invoice sent", body: "Billed from the same job record" },
]

const outcomes = [
  { icon: PanelsTopLeft, text: "Less switching between tools" },
  { icon: ArrowLeftRight, text: "Clear handoffs from office to field" },
  { icon: MessagesSquare, text: "Homeowners kept in the loop" },
]

export function ProblemV3() {
  const [selectedTool, setSelectedTool] = useState(fragments[0].tool)

  return (
    <section id="problem" data-bg="#FCEFE4" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-32 right-[-8rem] -z-10 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(243_112_33/0.12),transparent_68%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-6xl">
              <span className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards] inline-block">Jobs get lost in the gaps</span>{" "}
              <span className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-150 motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards] relative inline-block text-brand">between your tools.</span>
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-2">
          <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-5 motion-safe:delay-200 motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards] relative overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-navy-900/10 sm:p-10">
            <p className="flex items-center gap-2 text-sm font-semibold text-navy-950">
              <span className="size-2 rounded-full bg-navy-900/30" />
              Today: five tools, no single record
            </p>

            <ul className="relative mt-8 space-y-4">
              <span
                aria-hidden
                className="absolute top-6 bottom-6 left-7 border-l-2 border-dashed border-navy-900/15 sm:left-12"
              />
              {fragments.map(({ icon: Icon, tool, gap, className }) => (
                <li key={tool} className={cn("relative w-fit max-w-full", className)}>
                  <button
                    type="button"
                    aria-pressed={selectedTool === tool}
                    onClick={() => setSelectedTool(tool)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl bg-(--page-bg) p-3 pr-5 text-left shadow-[0_10px_24px_-14px_rgb(0_35_90/0.35)] ring-1 transition duration-300 ease-out hover:translate-x-1 hover:shadow-[0_16px_30px_-14px_rgb(0_35_90/0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none",
                      selectedTool === tool ? "ring-brand/70" : "ring-navy-900/10"
                    )}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-navy-900/60 ring-1 ring-navy-900/10">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-navy-950">{tool}</span>
                      <span className="block text-[13px] text-[#D1453B]">{gap}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-5 motion-safe:delay-300 motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards] relative overflow-hidden rounded-[28px] bg-navy-950 p-6 text-white sm:p-10">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(243_112_33/0.35),transparent_70%)]"
            />
            <p className="relative flex items-center gap-2 text-sm font-semibold">
              <span className="size-2 rounded-full bg-brand" />
              With RoofX: one job, start to finish
            </p>

            <div aria-live="polite" className="relative mt-6 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white/75">
              <span className="font-semibold text-white">Selected gap: </span>
              {fragments.find(({ tool }) => tool === selectedTool)?.gap}
            </div>

            <ol className="relative mt-6">
              {stages.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="group relative flex gap-4 pb-6 last:pb-0">
                  {i < stages.length - 1 && (
                    <span aria-hidden className="absolute top-11 bottom-1 left-5 w-0.5 -translate-x-1/2 bg-brand/60" />
                  )}
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="size-5" />
                  </span>
                  <div className="flex min-w-0 flex-1 items-start justify-between gap-3 border-b border-white/10 pb-5 group-last:border-0 group-last:pb-0">
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="mt-0.5 text-sm text-white/60">{body}</p>
                    </div>
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                  </div>
                </li>
              ))}
            </ol>

          </div>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] font-medium text-navy-900/75">
          {outcomes.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon aria-hidden className="size-4.5 text-brand" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
