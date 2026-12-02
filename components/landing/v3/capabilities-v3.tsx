import Image from "next/image"
import { CalendarDays, FileSignature, HardHat, LayoutDashboard, Users } from "lucide-react"

const capabilities = [
  {
    icon: LayoutDashboard,
    label: "CRM",
    title: "Keep every project in view",
    body: "Track retail and insurance leads, customer details, project activity, and next steps in one connected record.",
    image: "/screens/01-lead-management.png",
    alt: "RoofX lead management screen showing a list of active roofing leads",
    className: "",
  },
  {
    icon: FileSignature,
    label: "Proposals",
    title: "Make the scope clear",
    body: "Build proposals with scope and quote options, then share them with homeowners for review and signature.",
    image: "/screens/07-proposals.png",
    alt: "RoofX proposal screen showing roofing scope and quote options",
    className: "",
  },
  {
    icon: CalendarDays,
    label: "Scheduling",
    title: "Coordinate the work",
    body: "Keep appointments, scheduled jobs, tasks, and field details tied to the project as work moves forward.",
    image: "/screens/08-scheduled-jobs.png",
    alt: "RoofX scheduled jobs screen with project work details",
    className: "",
  },
  {
    icon: HardHat,
    label: "Field operations",
    title: "Give crews the job context",
    body: "Connect checklists, work orders, project logs, and completion details so office and field teams share the same record.",
    image: "/screens/03-project-logs.png",
    alt: "RoofX project log showing recorded project activity",
    className: "",
  },
  {
    icon: Users,
    label: "Customer portals",
    title: "Share project updates",
    body: "Give homeowners a place to review proposals, schedules, change orders, invoices, and other project details.",
    image: "/screens/02-project-overview.png",
    alt: "RoofX project overview showing customer and project details",
    className: "",
  },
  {
    icon: Users,
    label: "People and finance",
    title: "Keep the rest connected",
    body: "Manage employees and subcontractors alongside invoices, payments, and commissions linked to the work.",
    image: "/screens/12-finance-commissions.png",
    alt: "RoofX project finance screen showing commission totals and outstanding amounts",
    className: "",
  },
]

export function CapabilitiesV3() {
  return (
    <section id="capabilities" data-bg="#FCEFE4" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-navy-900/55">Core capabilities</p>
          <h2 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-navy-950 sm:text-6xl">
            The work stays <span className="text-brand">connected.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-navy-900/70">
            From the first customer conversation to the final invoice, RoofX keeps the tools your team uses close to the project.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-3">
          {capabilities.map(({ icon: Icon, label, title, body, image, alt, className }) => (
            <article key={label} className={`group overflow-hidden rounded-[26px] bg-white ring-1 ring-navy-900/10 ${className}`}>
              <div className="p-6 sm:p-7">
                <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy-900/55 uppercase">
                  <Icon aria-hidden className="size-4 text-brand" />
                  {label}
                </p>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">{title}</h3>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-navy-900/65">{body}</p>
              </div>
              <div className="relative mx-4 aspect-[1.9] overflow-hidden rounded-t-xl bg-[#EAF1F7] ring-1 ring-navy-900/10 sm:mx-6">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                />
              </div>
              <div aria-hidden className="h-4" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
