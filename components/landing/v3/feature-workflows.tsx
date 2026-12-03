import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import {
  CalendarDays,
  Check,
  FilePen,
  FileText,
  HardHat,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Workflow = {
  id: string
  icon: LucideIcon
  eyebrow: string
  title: string
  accent: string
  body: string
  steps: string[]
  note?: string
  visual: ReactNode
}

/* ------------------------------------------------------------------ */
/* Visuals: static, decorative product sketches                        */
/* ------------------------------------------------------------------ */

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "rounded-[28px] border border-white bg-white p-5 shadow-[0_32px_80px_-48px_rgb(0_19_56/0.45)] ring-1 ring-navy-900/6 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  )
}

function PanelHeader({ label, title, badge }: { label: string; title: string; badge?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-navy-900/8 pb-4">
      <div>
        <p className="text-[10px] font-bold tracking-[0.16em] text-navy-900/40 uppercase">{label}</p>
        <p className="mt-1 text-sm font-extrabold text-navy-950">{title}</p>
      </div>
      {badge}
    </div>
  )
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 text-xs">
      <span className="font-semibold text-navy-900/50">{label}</span>
      <span className="font-bold text-navy-950">{value}</span>
    </div>
  )
}

function LeadVisual() {
  return (
    <Panel>
      <PanelHeader label="New lead" title="Whitfield residence" />
      <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-[#F6F5F1] p-1 text-center text-xs font-bold">
        <span className="rounded-lg py-2 text-navy-900/45">Retail</span>
        <span className="rounded-lg bg-navy-950 py-2 text-white">Insurance</span>
      </div>
      <div className="mt-3 divide-y divide-navy-900/6">
        <Row label="Property" value="2210 Cedar Ln" />
        <Row label="Damage type" value="Hail" />
        <Row
          label="Urgency"
          value={<span className="rounded-full bg-[#FFF2E8] px-2 py-0.5 text-brand">High</span>}
        />
        <Row label="Insurance provider" value="Lakeside Mutual" />
        <Row label="Sales rep" value="Jake R." />
      </div>
      <span className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand py-2.5 text-xs font-semibold text-white">
        <ShieldCheck className="size-3.5" /> Start inspection checklist
      </span>
    </Panel>
  )
}

const calendarViews = [
  { label: "Appointments", tone: "bg-brand" },
  { label: "Jobs", tone: "bg-[#258767]" },
  { label: "Tasks", tone: "bg-[#6E63C9]" },
  { label: "Inspections", tone: "bg-[#2986A3]" },
]

const calendarEvents = [
  { time: "8:00", title: "Inspection · Whitfield", tone: "bg-[#2986A3]" },
  { time: "10:30", title: "Estimate visit · Miller", tone: "bg-brand" },
  { time: "1:00", title: "Tear-off · Crew B", tone: "bg-[#258767]" },
  { time: "3:30", title: "Order underlayment", tone: "bg-[#6E63C9]" },
]

function CalendarVisual() {
  return (
    <Panel>
      <PanelHeader label="Calendar" title="Thursday" />
      <div className="mt-4 flex flex-wrap gap-1.5">
        {calendarViews.map(({ label, tone }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F5F1] px-2.5 py-1 text-[11px] font-bold text-navy-900/70"
          >
            <span className={cn("size-1.5 rounded-full", tone)} />
            {label}
          </span>
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {calendarEvents.map(({ time, title, tone }) => (
          <li key={title} className="flex items-center gap-3 rounded-xl bg-[#F8F8F6] px-3 py-2.5">
            <span className="w-10 font-mono text-[11px] text-navy-900/45">{time}</span>
            <span className={cn("h-6 w-1 rounded-full", tone)} />
            <span className="text-xs font-bold text-navy-950">{title}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
        <span className="rounded-lg bg-white py-2 text-navy-900/65 ring-1 ring-navy-900/10">Reschedule</span>
        <span className="rounded-lg bg-white py-2 text-navy-900/65 ring-1 ring-navy-900/10">Record result</span>
        <span className="rounded-lg bg-navy-950 py-2 text-white">Complete</span>
      </div>
    </Panel>
  )
}

const quoteOptions = [
  { name: "Good", price: "$14,900" },
  { name: "Better", price: "$18,450" },
  { name: "Best", price: "$22,300" },
]

const proposalStatus = ["Sent", "Viewed", "Accepted"]

function ProposalVisual() {
  return (
    <Panel>
      <PanelHeader
        label="Proposal #P-2088"
        title="Whitfield · Full replacement"
        badge={
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F0FF] px-2.5 py-1 text-[10px] font-bold text-[#6E55E0]">
            <Sparkles className="size-3" /> Drafted with Copilot
          </span>
        }
      />
      <div className="mt-4 grid grid-cols-3 gap-2">
        {quoteOptions.map(({ name, price }) => (
          <div
            key={name}
            className={cn(
              "rounded-xl px-2 py-2.5 text-center",
              name === "Better" ? "bg-navy-950 text-white" : "bg-[#F8F8F6] text-navy-950",
            )}
          >
            <p className={cn("text-[10px] font-bold", name === "Better" ? "text-white/60" : "text-navy-900/45")}>
              {name}
            </p>
            <p className="mt-0.5 text-sm font-extrabold">{price}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 divide-y divide-navy-900/6">
        <Row label="Tear-off & disposal" value="28 sq" />
        <Row label="Architectural shingles" value="28 sq" />
        <Row label="Payment schedule" value="30% deposit" />
      </div>
      <ol className="mt-4 grid grid-cols-3 gap-2">
        {proposalStatus.map((status, index) => (
          <li key={status}>
            <span className={cn("block h-1.5 rounded-full", index < 2 ? "bg-brand" : "bg-navy-900/10")} />
            <span
              className={cn(
                "mt-1.5 block text-[11px] font-bold",
                index < 2 ? "text-navy-950" : "text-navy-900/40",
              )}
            >
              {status}
            </span>
          </li>
        ))}
      </ol>
    </Panel>
  )
}

const productionStages = [
  { label: "Contract signed / down payment", state: "done" },
  { label: "Preproduction / material order", state: "done" },
  { label: "Work in progress", state: "current" },
  { label: "Completed", state: "next" },
] as const

function ProductionVisual() {
  return (
    <Panel>
      <PanelHeader label="Work sequence" title="Miller · Full replacement" />
      <ol className="mt-4 space-y-2.5">
        {productionStages.map(({ label, state }) => (
          <li key={label} className="flex items-center gap-3 text-xs font-bold">
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full",
                state === "done" && "bg-[#E8F5EF] text-[#258767]",
                state === "current" && "bg-brand text-white",
                state === "next" && "bg-[#F1F2F5] text-navy-900/35",
              )}
            >
              {state === "done" ? <Check className="size-3.5" strokeWidth={3} /> : <span className="size-1.5 rounded-full bg-current" />}
            </span>
            <span className={state === "next" ? "text-navy-900/40" : "text-navy-950"}>{label}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 space-y-2">
        <div className="flex items-center gap-3 rounded-xl bg-[#F8F8F6] px-3 py-2.5 text-xs">
          <Wrench className="size-4 text-navy-900/45" />
          <span className="font-bold text-navy-950">Work order · Peak Gutters</span>
          <span className="ml-auto rounded-full bg-[#E8F5EF] px-2 py-0.5 text-[10px] font-bold text-[#258767]">Assigned</span>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-[#F8F8F6] px-3 py-2.5 text-xs">
          <FilePen className="size-4 text-navy-900/45" />
          <span className="font-bold text-navy-950">Change order · +$640</span>
          <span className="ml-auto rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[10px] font-bold text-[#9A6B00]">Awaiting signature</span>
        </div>
      </div>
    </Panel>
  )
}

const subs = [
  { name: "Peak Gutters", status: "Active", tone: "bg-[#E8F5EF] text-[#258767]" },
  { name: "Ridgeline Sheet Metal", status: "Invite sent", tone: "bg-[#EDF5F8] text-[#2986A3]" },
  { name: "Northside Skylights", status: "Invite expired", tone: "bg-[#FDECEC] text-[#C2413A]" },
]

function SubcontractorVisual() {
  return (
    <Panel>
      <PanelHeader label="Work Force" title="Subcontractors" />
      <ul className="mt-4 space-y-2">
        {subs.map(({ name, status, tone }) => (
          <li key={name} className="flex items-center gap-3 rounded-xl bg-[#F8F8F6] px-3 py-2.5 text-xs">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-navy-900/55 ring-1 ring-navy-900/8">
              <HardHat className="size-4" />
            </span>
            <span className="font-bold text-navy-950">{name}</span>
            <span className={cn("ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold", tone)}>{status}</span>
          </li>
        ))}
      </ul>
      <span className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-semibold text-navy-950 ring-1 ring-navy-900/10">
        <RotateCw className="size-3.5" /> Resend setup email
      </span>
      <div className="mt-5 rounded-2xl bg-navy-950 p-4 text-white">
        <p className="text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">Their portal</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-semibold">
          {["Jobs", "Work orders", "Profile", "Notifications"].map((item) => (
            <span key={item} className="rounded-lg bg-white/8 px-3 py-2">
              {item}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  )
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const workflows: Workflow[] = [
  {
    id: "leads-insurance",
    icon: ShieldCheck,
    eyebrow: "Retail & insurance leads",
    title: "Capture the lead,",
    accent: "retail or insurance.",
    body: "Insurance work needs more detail than a retail call. RoofX captures it at intake, so the claim side is ready when you build the proposal.",
    steps: [
      "Enter the customer, contact, and property details",
      "Add one or more jobs with a sales rep, stage, urgency, and damage type",
      "Mark insurance work and pick the provider from your list",
      "Start the inspection checklist straight from the new lead",
      "Use insurance scope details and insurance payment schedules in the proposal",
    ],
    visual: <LeadVisual />,
  },
  {
    id: "calendar",
    icon: CalendarDays,
    eyebrow: "Calendar management",
    title: "One calendar for",
    accent: "the whole operation.",
    body: "Appointments, jobs, tasks, and inspections share one schedule, and each person sees what their role allows.",
    steps: [
      "Book an appointment from the calendar, a lead, or a project",
      "Set the date, time, people, and the property or job it belongs to",
      "Attach checklists and files where they apply",
      "Reschedule, record the result, or mark it complete",
      "Add follow-up tasks and move on to the estimate",
    ],
    visual: <CalendarVisual />,
  },
  {
    id: "proposals",
    icon: FileText,
    eyebrow: "Proposals & e-signature",
    title: "Build the proposal,",
    accent: "send a link to sign.",
    body: "Start from your estimate templates and catalogs, or ask Roof Copilot / AI to draft one. You review everything before it goes out.",
    steps: [
      "Pull in line items from your estimate templates, materials, and labor catalog",
      "Offer quote options with a payment schedule, inspection details, and portfolio photos",
      "Add insurance scope details on claim jobs",
      "Send the homeowner a link to review, choose an option, and sign",
      "See when it is sent, viewed, accepted, or needs a revision",
    ],
    note: "Quote options, line items, and signature fields follow your company settings.",
    visual: <ProposalVisual />,
  },
  {
    id: "production",
    icon: Wrench,
    eyebrow: "Production & change orders",
    title: "From signed to built,",
    accent: "stage by stage.",
    body: "Once the work is accepted, Work Sequence lays out each stage so the office and the field know what comes next.",
    steps: [
      "Follow jobs through contract, material order, inspection, work in progress, and completion",
      "Create purchase orders and assign work orders",
      "Track inspection and completion checklists on the job",
      "When the scope changes, send a change order for the homeowner to review and sign",
      "Create and send the invoice from Finance when the work is done",
    ],
    visual: <ProductionVisual />,
  },
  {
    id: "subcontractors",
    icon: HardHat,
    eyebrow: "Subcontractors",
    title: "Bring in subs",
    accent: "on their own portal.",
    body: "Subcontractors get a separate sign-in, apart from your staff accounts, where they open the jobs and work orders assigned to them.",
    steps: [
      "Invite a subcontractor from Work Force",
      "They set a password from the setup email",
      "They sign in to a separate subcontractor portal",
      "They open assigned jobs and work-order details",
      "Resend the setup email if an invitation expires",
    ],
    visual: <SubcontractorVisual />,
  },
]

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function FeatureWorkflows() {
  return (
    <div id="workflows" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl">
          How the work <span className="text-brand">actually flows.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-900/65">
          A closer look at the workflows roofing teams run every day.
        </p>
        <nav aria-label="Workflows" className="mt-7 flex flex-wrap justify-center gap-2">
          {workflows.map(({ id, eyebrow }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-navy-900/10 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900/70 transition hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {eyebrow}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-16 space-y-20 sm:space-y-28">
        {workflows.map(({ id, icon: Icon, eyebrow, title, accent, body, steps, note, visual }, index) => (
          <article
            key={id}
            id={id}
            className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
          >
            <div className={cn(index % 2 === 1 && "lg:order-last")}>
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">
                <Icon aria-hidden className="size-4" />
                {eyebrow}
              </p>
              <h3 className="mt-4 text-3xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-navy-950 sm:text-4xl">
                {title} <span className="text-brand">{accent}</span>
              </h3>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-navy-900/65">{body}</p>
              <ol className="mt-7 space-y-3">
                {steps.map((step, stepIndex) => (
                  <li key={step} className="flex gap-3 text-[15px] text-navy-900/80">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#FFF2E8] font-mono text-[11px] font-bold text-brand">
                      {stepIndex + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              {note && <p className="mt-5 text-xs leading-relaxed text-navy-900/45">{note}</p>}
            </div>
            <div className="mx-auto w-full max-w-[480px]">{visual}</div>
          </article>
        ))}
      </div>
    </div>
  )
}
