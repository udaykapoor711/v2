"use client"

import { useState } from "react"
import { ArrowDown, ArrowRight, CalendarDays, Check, ClipboardList, House, WalletCards } from "lucide-react"
import Link from "next/link"

const featureGroups = [
  {
    id: "crm-sales",
    number: "01",
    title: "CRM and sales operations",
    intro: "Keep customer conversations, project details, and the path to a signed proposal together.",
    features: [
      "Retail and insurance lead management",
      "Customer, property, and project records",
      "Project requirements, assigned reps, urgency, and damage details",
      "Lead tasks and follow-ups",
      "Project inspections and inspection checklists",
      "Project tracking across lead, proposal, production, and completion stages",
      "Proposal creation and editing",
      "Estimate templates and quote line-item management",
      "Insurance-scope quote details and proposal payment schedules",
      "Purchase orders and work orders",
      "Change orders with homeowner review and signature flow",
      "Commission rules and discount-code management",
    ],
  },
  {
    id: "field-operations",
    number: "02",
    title: "Scheduling and field operations",
    intro: "Coordinate appointments and job execution with the details teams need at each stage.",
    features: [
      "Calendar views for appointments, jobs, tasks, and inspections",
      "Create, edit, view, and reschedule appointments; record appointment results",
      "Appointment file uploads and checklists",
      "Scheduled job detail management",
      "Job tasks and completion checklists",
      "Purchase-order and work-order tracking",
      "Work-order inspection photos",
      "Work Sequence pipeline views by operational stage",
      "Purchase and work orders connected to proposals and jobs",
    ],
  },
  {
    id: "finance",
    number: "03",
    title: "Finance and billing",
    intro: "Follow billing and payment activity, and manage subscription and seat workflows.",
    features: [
      "Invoice listing, creation, editing, sending, and payment collection",
      "Vendor bills, invoice details, and payment records",
      "Billing history",
      "Subscription plan overview and plan changes",
      "Seat usage, seat purchasing, and seat release flows",
      "Subscription cancel and resume, including scheduled changes",
      "Retail and insurance payment-schedule configuration",
    ],
  },
  {
    id: "workforce-access",
    number: "04",
    title: "Workforce and access control",
    intro: "Set up the right workspace and access for employees, managers, and subcontractors.",
    features: [
      "Employee onboarding during organization setup",
      "Employee listing, creation, editing, role assignment, and status management",
      "Seat allocation awareness for employee management",
      "Roles and permission configuration",
      "Role-aware dashboards and permission-filtered navigation",
      "Separate subcontractor invitation, setup, login, and dashboard experience",
      "Subcontractor job and work-order visibility",
      "Subcontractor profile and notification pages",
    ],
  },
  {
    id: "homeowners",
    number: "05",
    title: "Customer and homeowner experiences",
    intro: "Give customers a clear place to review documents and follow project progress.",
    features: [
      "Homeowner proposal review links",
      "Quote selection, signature capture, and accept/reject workflow",
      "Homeowner change-order review and signature flow",
      "Customer project portal for proposals, scheduled jobs, change orders, and invoices",
      "Invoice and payment-detail visibility",
      "Customer contact-us form",
      "Client-facing project and job status visibility",
    ],
  },
  {
    id: "learning",
    number: "06",
    title: "Integrated learning management",
    intro: "Organize learning content, practice, assessments, and progress in the team workspace.",
    features: [
      "Course management and creation",
      "Course categories, details, modules, and content organization",
      "Module knowledge tests and final assessments",
      "Mock-call scenario configuration and management",
      "Trainee My Learning workspace, course progression, and assessment submission",
      "Trainee assessment review and employee/trainee progress surfaces",
      "Voice-based mock-call practice",
      "Role- and permission-controlled LMS management and learning access",
    ],
  },
  {
    id: "ai",
    number: "07",
    title: "AI capabilities",
    intro: "Use AI assistance in supported CRM and learning workflows, with review controls for proposed actions.",
    features: [
      "Roof Copilot conversational CRM assistant",
      "Context-aware assistance based on supported page and record context",
      "AI-assisted lead lookup and operational requests",
      "AI-surfaced action cards with explicit approve and cancel controls",
      "Conversation and activity history, plus file attachments in assistant requests",
      "Knowledge-source selection and cards",
      "Voice-to-text with browser speech recognition or audio transcription fallback",
      "API-provided lead intelligence score, explanation, urgency, summary, and recommended action",
      "AI-assisted LMS multiple-choice question generation",
      "AI-assisted course-module script generation and regeneration",
      "Real-time AI voice mock-call training through the ElevenLabs conversation client",
    ],
  },
  {
    id: "administration",
    number: "08",
    title: "Company administration and configuration",
    intro: "Configure company details, operating preferences, reusable content, and catalogs.",
    features: [
      "Company profile, documents, tax details, referral channels, and work calendar",
      "Insurance provider and appointment-result configuration",
      "Customer and job flags; checklist configuration",
      "Customer communication templates, estimate templates, and task templates",
      "Trade and work-type catalog; trade scripts and snippets",
      "Measurement attributes; supplier, material, and labor catalogs",
      "Retail and insurance payment-schedule settings",
      "Recycle bin management",
    ],
  },
  {
    id: "platform",
    number: "09",
    title: "Platform and connected experiences",
    intro: "A responsive web app with role-aware routes and integrations used across workflows.",
    features: [
      "Role-aware responsive web application",
      "CRM, manager, staff, subcontractor, trainee, and customer-facing routes",
      "Theme-aware Material UI interface",
      "Media and file uploads in relevant workflows",
      "Google Maps integration for address and location surfaces",
      "Browser-based calling and communication integration surfaces",
      "Stripe checkout and billing integration surfaces",
      "Public homeowner and client links for proposal and project visibility",
    ],
  },
]

export function CapabilitiesV3() {
  const [expanded, setExpanded] = useState<string | null>(featureGroups[0].id)

  return (
    <section id="capabilities" data-bg="#FCEFE4" className="relative scroll-mt-20 overflow-hidden pb-24 sm:pb-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(ellipse_at_75%_25%,rgb(243_112_33/0.13),transparent_48%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:pb-24">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-brand uppercase shadow-sm shadow-brand/5">
              <span aria-hidden className="size-1.5 rounded-full bg-brand" /> The RoofX toolkit
            </p>
            <h1 className="mt-6 text-5xl leading-[0.99] font-extrabold tracking-[-0.055em] text-balance text-navy-950 sm:text-6xl lg:text-[4.4rem]">
              From first call to <span className="text-brand">final payment.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-navy-900/65 sm:text-lg">
              One connected workspace for the people, projects, and details that keep a roofing business moving.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#feature-list" className="group inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                Explore capabilities <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/pricing" className="rounded-full px-4 py-3 text-sm font-semibold text-navy-900/70 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                See plans
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-navy-900/55 sm:text-sm">
              {["Sales", "Field work", "Billing", "Homeowners"].map((item) => <span key={item} className="inline-flex items-center gap-2"><Check aria-hidden className="size-3.5 text-brand" />{item}</span>)}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px] animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
            <div aria-hidden className="absolute -inset-5 rounded-[36px] bg-[radial-gradient(ellipse,rgb(243_112_33/0.16),transparent_68%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white bg-white p-4 shadow-[0_32px_90px_-42px_rgb(0_19_56/0.35)] sm:rounded-[34px] sm:p-6">
              <div className="flex items-center justify-between border-b border-navy-900/8 pb-4">
                <div><p className="text-[10px] font-bold tracking-[0.16em] text-navy-900/40 uppercase">Project overview</p><p className="mt-1 text-sm font-extrabold text-navy-950">A clearer path to done</p></div>
                <span className="rounded-full bg-[#E8F5EF] px-3 py-1.5 text-[10px] font-bold text-[#258767]">On track</span>
              </div>
              <div className="mt-5 rounded-2xl bg-[#F8F8F6] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold text-navy-900/50">ACTIVE PROJECT</p><p className="mt-1 text-sm font-extrabold text-navy-950 sm:text-base">Willow Creek roof replacement</p></div><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FFF0E5] text-brand"><House aria-hidden className="size-5" /></span></div>
                <div className="mt-6 grid grid-cols-4 gap-1.5 sm:gap-2">
                  {["Lead", "Inspect", "Proposal", "Build"].map((stage, index) => <div key={stage}><div className={`h-1.5 rounded-full ${index < 3 ? "bg-brand" : "bg-navy-900/10"}`} /><p className={`mt-2 text-[9px] font-bold sm:text-[11px] ${index < 3 ? "text-navy-950" : "text-navy-900/40"}`}>{stage}</p></div>)}
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-navy-900/8 p-3.5 sm:p-4"><span className="grid size-8 place-items-center rounded-xl bg-[#EDF5F8] text-[#2986A3]"><CalendarDays aria-hidden className="size-4" /></span><p className="mt-3 text-[10px] font-semibold text-navy-900/45">NEXT APPOINTMENT</p><p className="mt-1 text-xs font-bold text-navy-950 sm:text-sm">Roof inspection</p><p className="mt-1 text-[10px] text-navy-900/50">Tomorrow · 9:30 AM</p></div>
                <div className="rounded-2xl border border-navy-900/8 p-3.5 sm:p-4"><span className="grid size-8 place-items-center rounded-xl bg-[#F0EDFF] text-[#6E63C9]"><WalletCards aria-hidden className="size-4" /></span><p className="mt-3 text-[10px] font-semibold text-navy-900/45">PAYMENT STATUS</p><p className="mt-1 text-xs font-bold text-navy-950 sm:text-sm">Deposit received</p><p className="mt-1 text-[10px] text-navy-900/50">Invoice updated</p></div>
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-navy-950 px-4 py-3.5 text-white"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10"><ClipboardList aria-hidden className="size-4" /></span><span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold text-white/50">TEAM CHECKLIST</span><span className="mt-0.5 block truncate text-xs font-bold">Materials confirmed · Crew assigned</span></span><span className="text-[10px] font-bold text-[#A8E2C5]">READY</span></div>
            </div>
            <div aria-hidden className="absolute -right-3 top-[18%] hidden animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-white bg-white px-3.5 py-2.5 shadow-lg shadow-navy-900/10 motion-reduce:animate-none sm:block"><span className="flex items-center gap-2 text-[11px] font-bold text-navy-950"><span className="size-2 rounded-full bg-[#258767]" /> Teams in sync</span></div>
          </div>
        </div>

        <div className="relative">
          <div id="feature-list" className="mx-auto max-w-5xl scroll-mt-28">
          </div>
          <div className="mx-auto max-w-5xl space-y-3">
            {featureGroups.map(({ id, number, title, intro, features }) => (
              <section id={id} key={id} className="scroll-mt-28 overflow-hidden rounded-[22px] border border-navy-900/10 bg-white transition-shadow duration-300 hover:shadow-[0_14px_40px_-28px_rgb(0_19_56/0.35)] motion-reduce:transition-none">
                <button
                  type="button"
                  aria-expanded={expanded === id}
                  aria-controls={`${id}-content`}
                  onClick={() => setExpanded(expanded === id ? null : id)}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand sm:p-7"
                >
                  <span className="flex items-start gap-4 sm:items-center">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#FFF3EA] text-xs font-extrabold text-brand">{number}</span>
                    <span>
                      <span className="block text-lg font-extrabold tracking-tight text-navy-950 sm:text-2xl">{title}</span>
                      <span className="mt-1 block max-w-2xl text-sm leading-relaxed text-navy-900/60">{intro}</span>
                    </span>
                  </span>
                  <ArrowDown aria-hidden className={`size-5 shrink-0 text-navy-900/50 transition-transform duration-300 ${expanded === id ? "rotate-180" : ""} motion-reduce:transition-none`} />
                </button>
                <div
                  id={`${id}-content`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${expanded === id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <ul className="grid gap-x-8 gap-y-3 border-t border-navy-900/8 px-5 py-5 sm:grid-cols-2 sm:px-7 sm:py-6">
                      {features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-sm leading-relaxed text-navy-900/75">
                          <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />{feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <aside className="mx-auto mt-8 max-w-5xl rounded-[24px] border border-brand/20 bg-[#FFF8F2] p-6 sm:p-9">
            <p className="text-xs font-bold tracking-[0.18em] text-brand">DETAILS TO CONFIRM</p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-950">A few specifics depend on your plan and setup.</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy-900/65">Confirm these details with the RoofX team before relying on them for a purchasing or operational decision.</p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {[
                "Exact plan contents, pricing, and LMS entitlement",
                "Production AI model/provider and data-retention behavior",
                "Backend workflow rules, notifications, and automation",
                "Real-time customer and field synchronization guarantees",
                "Production availability of each integration",
                "Accuracy and scope of generated inspection-analysis results",
              ].map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy-900/75"><span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-navy-900/35" />{item}</li>)}
            </ul>
          </aside>

          <div className="mx-auto mt-10 flex max-w-5xl flex-col items-start justify-between gap-4 rounded-2xl bg-navy-950 p-6 text-white sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-lg font-bold">Want to see how it fits your team?</p>
              <p className="mt-1 text-sm text-white/65">Explore the platform or get started with RoofX.</p>
            </div>
            <Link href="/roof-copilot" className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover">
              Explore RoofX AI <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
