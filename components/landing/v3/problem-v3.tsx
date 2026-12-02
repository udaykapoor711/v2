import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardCheck,
  ClipboardList,
  FileSignature,
  FileSpreadsheet,
  FileText,
  MessagesSquare,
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
  "Less switching between tools",
  "Clear handoffs from office to field",
  "Homeowners kept in the loop",
]

export function ProblemV3() {
  return (
    <section id="problem" data-bg="#FCEFE4" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-navy-900/55">The problem</p>
          <h2 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-navy-950 sm:text-6xl">
            Jobs get lost in the gaps{" "}
            <span className="relative inline-block whitespace-nowrap text-brand">between your tools.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-navy-900/70">
            The lead comes in by phone. The estimate lives in one app, the crew schedule in a group text, and the change
            order on a clipboard. Every handoff is another chance to lose a detail, a signature, or a payment.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-navy-900/10 sm:p-10">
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
                <li
                  key={tool}
                  className={cn(
                    "relative flex w-fit max-w-full items-center gap-3 rounded-2xl bg-(--page-bg) p-3 pr-5 shadow-[0_10px_24px_-14px_rgb(0_35_90/0.35)] ring-1 ring-navy-900/10",
                    className
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-navy-900/60 ring-1 ring-navy-900/10">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy-950">{tool}</p>
                    <p className="text-[13px] text-[#D1453B]">{gap}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-navy-950 p-6 text-white sm:p-10">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(243_112_33/0.35),transparent_70%)]"
            />
            <p className="relative flex items-center gap-2 text-sm font-semibold">
              <span className="size-2 rounded-full bg-brand" />
              With RoofX: one job, start to finish
            </p>

            <ol className="relative mt-8">
              {stages.map(({ icon: Icon, title, body }, i) => (
                <li key={title} className="group relative flex gap-4 pb-6 last:pb-0">
                  {i < stages.length - 1 && (
                    <span aria-hidden className="absolute top-11 bottom-1 left-5 w-0.5 -translate-x-1/2 bg-brand/60" />
                  )}
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-brand/30">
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

            <a
              href="#workflow"
              className="group relative mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              See how the workflow fits together
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] font-medium text-navy-900/75">
          {outcomes.map((o) => (
            <li key={o} className="flex items-center gap-2">
              <ClipboardCheck aria-hidden className="size-4.5 text-brand" />
              {o}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
