"use client"

import { useState } from "react"
import { ArrowRight, Check, LockKeyhole } from "lucide-react"
import { site } from "@/lib/site"

type Plan = "individual" | "team"
type Billing = "monthly" | "yearly"

const plans = {
  individual: {
    name: "Individual Plan",
    price: 79,
    seats: "1 user included",
    description: "The essentials for an owner-operator.",
    features: ["Roofing CRM and lead tracking", "Projects, jobs, and scheduling", "Proposals and customer records"],
  },
  team: {
    name: "Team Plan",
    price: 149,
    seats: "3 users included",
    description: "Shared tools for a growing crew.",
    features: ["Everything in Individual", "Role-based team access", "Shared schedules and customer records"],
  },
} as const

export function PricingV3({ compact = false }: { compact?: boolean }) {
  const [billing, setBilling] = useState<Billing>("monthly")
  const [plan, setPlan] = useState<Plan>("individual")
  const selected = plans[plan]
  const yearly = billing === "yearly"
  const due = yearly ? selected.price * 12 : 0

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className={`px-5 sm:px-8 ${compact ? "py-16 sm:py-24" : "bg-[#F8F9FC] py-20 sm:py-28"}`}>
      <div className="mx-auto max-w-5xl">
        {compact && (
          <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
            <h2 id="pricing-heading" className="text-4xl leading-[1.04] font-extrabold tracking-[-0.045em] text-balance text-navy-950 sm:text-6xl">
              Pricing that fits <span className="text-brand">your crew.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-pretty text-navy-900/65 sm:text-lg">
              Run jobs on your own with the Individual Plan, or share schedules and customer records with the Team Plan.
            </p>
          </header>
        )}
        <div className={`mx-auto max-w-4xl ${compact ? "" : "overflow-hidden rounded-[28px] border border-[#E4EAF5] bg-white shadow-[0_24px_80px_-48px_rgba(0,35,90,0.35)]"}`}>
          <div className={compact ? "mb-6 sm:mb-8" : "border-b border-[#E8ECF3] px-6 py-8 sm:px-10 sm:py-9"}>
            <div className={compact ? "flex justify-center" : "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"}>
              {!compact && (
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">Straightforward plans</p>
                  <h2 id="pricing-heading" className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-4xl">Choose your plan</h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-navy-900/65 sm:text-base">Roofing workflows, customer records, and team tools in one place. Pick the setup that fits your business.</p>
                </div>
              )}
              <div className={compact ? "grid grid-cols-2 gap-2" : "inline-flex w-full rounded-xl bg-[#F0F3FA] p-1 ring-1 ring-[#E1E7F2] sm:w-[260px]"} role="group" aria-label="Billing frequency">
                {(["monthly", "yearly"] as const).map((frequency) => (
                  <button key={frequency} type="button" onClick={() => setBilling(frequency)} aria-pressed={billing === frequency}
                    className={`px-5 py-2.5 text-sm capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                      compact ? "rounded-full border font-semibold" : "flex-1 rounded-lg font-bold"
                    } ${billing === frequency ? "border-brand bg-brand text-white shadow-sm hover:bg-brand-hover" : compact ? "border-navy-900/15 bg-white text-navy-950 hover:border-brand" : "text-navy-900/75 hover:text-navy-950"}`}>
                    {frequency}
                  </button>
                ))}
              </div>
            </div>
            {!compact && <p className="mt-5 text-sm text-navy-900/65">{yearly ? "Annual billing" : "Monthly billing"} · Additional users are $49 per user/month.</p>}
          </div>

          <div className={`grid sm:grid-cols-2 ${compact ? "gap-5 sm:gap-6" : "gap-4 p-5 sm:p-8"}`}>
            {(Object.keys(plans) as Plan[]).map((key) => {
              const item = plans[key]
              const active = plan === key
              const cardClassName = "flex min-h-[350px] flex-col border-2 p-5 text-left sm:p-6"
              const content = (
                <>
                  <span className={`text-lg font-bold text-navy-950 ${compact ? "" : "pr-8"}`}>{item.name}{key === "team" && <span className="ml-2 inline-flex align-middle rounded-full bg-navy-950 px-2.5 py-1 text-[10px] leading-none font-bold text-white">GROWING TEAMS</span>}</span>
                  <span className="mt-1 block text-sm text-navy-900/65">{item.description}</span>
                  <span className="mt-7 flex items-baseline gap-1.5 text-navy-950"><span className="text-4xl font-extrabold tracking-tight">${item.price}</span><span className="text-sm text-slate-500">/ month</span></span>
                  {yearly && <span className="mt-1 block text-sm font-medium text-slate-500">${item.price * 12} billed yearly</span>}
                  <span className="my-5 block border-t border-[#dedede]" />
                  <span className="text-xs font-bold tracking-[0.12em] text-navy-900/55 uppercase">Included</span>
                  <span className="mt-3 grid gap-3 text-sm text-[#414752]">
                    {[item.seats, ...item.features].map((feature) => <span key={feature} className="flex items-start gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={2.5} />{feature}</span>)}
                  </span>
                </>
              )

              if (compact) {
                return (
                  <article key={key} className={`${cardClassName} rounded-3xl border-[#E2E5EB] bg-white bg-[radial-gradient(circle,rgb(0_35_90/0.055)_1px,transparent_1.2px)] bg-size-[24px_24px]`}>
                    {content}
                  </article>
                )
              }

              return (
                <button key={key} type="button" onClick={() => setPlan(key)} aria-pressed={active}
                  className={`${cardClassName} group relative rounded-2xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${active ? "border-brand bg-[#FCF7F2] shadow-[0_12px_32px_-24px_rgba(243,112,33,0.7)]" : "border-[#E2E5EB] bg-white hover:border-navy-900/25"}`}>
                  <span className={`absolute top-5 right-5 grid size-6 place-items-center rounded-full transition-colors ${active ? "bg-brand text-white" : "border-2 border-[#E2E5EB] bg-white group-hover:border-brand/50"}`} aria-hidden="true">{active && <Check className="size-4" strokeWidth={3} />}</span>
                  {content}
                </button>
              )
            })}
          </div>

          {!compact && <div className="mx-5 mb-5 flex flex-col gap-3 rounded-2xl border border-[#E4EAF5] bg-[#F9FAFC] px-5 py-4 sm:mx-8 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div><p className="text-xs font-medium text-slate-500">{yearly ? "Annual total" : "Monthly plan"}</p><p className="mt-0.5 text-2xl font-extrabold tracking-tight text-navy-950">${yearly ? due.toLocaleString() : selected.price}<span className="ml-1 text-sm font-medium text-slate-500">/ {yearly ? "year" : "month"}</span></p></div>
            <div className="sm:text-right"><p className="font-bold text-navy-950">{selected.name} · {yearly ? "Yearly" : "Monthly"}</p><p className="text-sm text-slate-500">{yearly ? "Billed once per year" : "Billed monthly"} · {selected.seats}</p></div>
          </div>}
          {!compact && <div className="px-5 pb-6 sm:px-8 sm:pb-8">
            <a href={site.registerUrl} className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"><LockKeyhole className="size-4" />Continue to plan selection<ArrowRight className="ml-1 size-4" /></a>
            <p className="mt-3 text-center text-xs leading-5 text-slate-500">You’ll review your plan and billing details before checkout.</p>
          </div>}
        </div>
      </div>
    </section>
  )
}
