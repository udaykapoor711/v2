import type { LucideIcon } from "lucide-react"
import {
  Briefcase,
  Check,
  ClipboardCheck,
  HardHat,
  House,
  KeyRound,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Role = {
  icon: LucideIcon
  title: string
  summary: string
  points: string[]
}

const officeRoles: Role[] = [
  {
    icon: KeyRound,
    title: "Owners & admins",
    summary: "Set up the company and decide who sees what.",
    points: [
      "Company details, templates, and catalogs",
      "Roles and permissions for every teammate",
      "Plans, seats, and billing in one place",
    ],
  },
  {
    icon: Briefcase,
    title: "Office & managers",
    summary: "Keep the schedule and paperwork moving.",
    points: [
      "Appointments, jobs, tasks, and inspections on one calendar",
      "Proposals, change orders, and invoices",
      "Every job tracked stage by stage",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Sales & field staff",
    summary: "Work the leads and jobs assigned to you.",
    points: [
      "Retail and insurance leads",
      "Inspection checklists and photo uploads",
      "Tasks and job details",
    ],
  },
]

const outsideRoles: Role[] = [
  {
    icon: HardHat,
    title: "Subcontractors",
    summary: "Invite subs to their own portal, separate from your office CRM.",
    points: [
      "Email invitation and their own password",
      "Separate subcontractor sign-in",
      "Assigned jobs and work-order details",
      "Profile and notifications",
    ],
  },
  {
    icon: House,
    title: "Homeowners",
    summary: "Customers follow their project from links you share.",
    points: [
      "Review quote options, then sign and accept",
      "Review and sign change orders",
      "See project details, schedules, and invoices",
      "Send your team a message",
    ],
  },
]

function RoleCard({ role, dark = false }: { role: Role; dark?: boolean }) {
  const { icon: Icon, title, summary, points } = role
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[28px] p-6 sm:p-8",
        dark
          ? "bg-navy-950 text-white"
          : "bg-white ring-1 ring-navy-900/8 shadow-[0_18px_50px_-36px_rgb(0_19_56/0.35)]",
      )}
    >
      <span
        className={cn(
          "grid size-11 place-items-center rounded-2xl",
          dark ? "bg-brand text-white" : "bg-[#FFF2E8] text-brand",
        )}
      >
        <Icon aria-hidden className="size-5" />
      </span>
      <h3
        className={cn(
          "mt-5 text-xl font-extrabold tracking-[-0.02em]",
          dark ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h3>
      <p className={cn("mt-1.5 text-[15px] leading-snug", dark ? "text-white/65" : "text-navy-900/65")}>
        {summary}
      </p>
      <ul className="mt-5 space-y-2.5">
        {points.map((point) => (
          <li
            key={point}
            className={cn("flex gap-2.5 text-sm", dark ? "text-white/85" : "text-navy-900/80")}
          >
            <Check
              aria-hidden
              className={cn("mt-0.5 size-4 shrink-0", dark ? "text-brand" : "text-[#258767]")}
              strokeWidth={2.5}
            />
            {point}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function HomeRolesV3() {
  return (
    <section
      id="roles"
      data-bg="#F6F5F1"
      className="relative isolate scroll-mt-20 overflow-hidden bg-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-6xl">
            The right view for <span className="text-brand">everyone on the job.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-900/65 sm:text-lg">
            Your office team works in the CRM. Subcontractors and homeowners get their own
            simpler views, so they see only what is meant for them.
          </p>
        </header>

        <p className="mt-14 mb-4 text-xs font-bold tracking-[0.14em] text-navy-900/45 uppercase">
          Inside your office
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {officeRoles.map((role) => (
            <RoleCard key={role.title} role={role} />
          ))}
        </div>

        <p className="mt-10 mb-4 text-xs font-bold tracking-[0.14em] text-navy-900/45 uppercase">
          Outside your office
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {outsideRoles.map((role) => (
            <RoleCard key={role.title} role={role} dark />
          ))}
        </div>
      </div>
    </section>
  )
}
