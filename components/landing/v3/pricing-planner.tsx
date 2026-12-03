"use client"

import { useState } from "react"
import { ArrowRight, Check, CreditCard, LockKeyhole, Minus, Plus, RefreshCcw, User, Users } from "lucide-react"
import { site } from "@/lib/site"
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background"
import { EXTRA_USER_PRICE, plans, type PlanKey } from "@/components/landing/v3/pricing-data"

type Billing = "monthly" | "yearly"

const MAX_USERS = 50

export function PricingPlanner() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const [planKey, setPlanKey] = useState<PlanKey>("team")
  const [teamUsers, setTeamUsers] = useState<number>(plans.team.includedUsers)

  const plan = plans[planKey]
  const yearly = billing === "yearly"
  const months = yearly ? 12 : 1
  const users = planKey === "team" ? teamUsers : plan.includedUsers
  const extraUsers = Math.max(0, users - plan.includedUsers)
  const base = plan.price * months
  const extras = extraUsers * EXTRA_USER_PRICE * months
  const total = base + extras
  const money = (value: number) => `$${value.toLocaleString("en-US")}`

  return (
    <section id="plans" aria-labelledby="plans-heading" className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-24">
      <DotGridBackground glow={false} interactive={false} />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <h2 id="plans-heading" className="text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl">Choose your plan</h2>
          <div role="group" aria-label="Billing frequency" className="mt-6 inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-navy-900/8">
            {(["monthly", "yearly"] as const).map((frequency) => (
              <button
                key={frequency}
                type="button"
                onClick={() => setBilling(frequency)}
                aria-pressed={billing === frequency}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${billing === frequency ? "bg-navy-950 text-white" : "text-navy-900/65 hover:text-navy-950"}`}
              >
                {frequency}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          {/* Plan cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {(Object.keys(plans) as PlanKey[]).map((key) => {
              const item = plans[key]
              const active = key === planKey
              const Icon = key === "team" ? Users : User
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPlanKey(key)}
                  aria-pressed={active}
                  className={`group relative flex flex-col rounded-[24px] border-2 bg-white p-6 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-7 ${active ? "border-brand shadow-[0_24px_60px_-36px_rgb(243_112_33/0.65)]" : "border-transparent shadow-[0_18px_50px_-40px_rgb(0_19_56/0.5)] ring-1 ring-navy-900/8 hover:ring-navy-900/20"}`}
                >
                  <span className="flex items-center justify-between">
                    <span className={`grid size-11 place-items-center rounded-2xl transition-colors ${active ? "bg-brand text-white" : "bg-[#FFF2E8] text-brand"}`}><Icon aria-hidden className="size-5" /></span>
                    <span aria-hidden className={`grid size-6 place-items-center rounded-full transition-colors ${active ? "bg-brand text-white" : "border-2 border-navy-900/15 group-hover:border-brand/50"}`}>{active && <Check className="size-4" strokeWidth={3} />}</span>
                  </span>
                  <span className="mt-5 flex items-center gap-2 text-xl font-extrabold text-navy-950">
                    {item.name}
                    {item.badge && <span className="rounded-full bg-navy-950 px-2.5 py-1 text-[10px] leading-none font-bold tracking-wide text-white uppercase">{item.badge}</span>}
                  </span>
                  <span className="mt-1 text-sm text-navy-900/60">{item.description}</span>
                  <span className="mt-6 flex items-baseline gap-1.5 text-navy-950">
                    <span className="text-5xl font-extrabold tracking-[-0.04em]">${item.price}</span>
                    <span className="text-sm text-navy-900/50">/ month</span>
                  </span>
                  <span className="mt-1 h-5 text-sm text-navy-900/50">{yearly ? `${money(item.price * 12)} billed yearly` : "Billed monthly"}</span>
                  <span className="my-6 block border-t border-navy-900/8" />
                  <span className="grid gap-3 text-sm text-navy-900/75">
                    {[item.seats, ...item.features].map((feature) => (
                      <span key={feature} className="flex items-start gap-2.5"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#258767]" strokeWidth={2.5} />{feature}</span>
                    ))}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Live summary */}
          <aside aria-live="polite" className="rounded-[28px] bg-navy-950 p-6 text-white shadow-[0_32px_80px_-40px_rgb(0_19_56/0.8)] sm:p-7 lg:sticky lg:top-28">
            <p className="text-xs font-bold tracking-[0.16em] text-white/45 uppercase">Your plan</p>
            <p className="mt-2 text-2xl font-extrabold">{plan.name}</p>

            <div className="mt-6 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Users</p>
                  <p className="mt-0.5 text-xs text-white/50">{planKey === "team" ? `${plan.includedUsers} included · ${money(EXTRA_USER_PRICE)}/user/mo after` : "Single user"}</p>
                </div>
                {planKey === "team" ? (
                  <div className="flex items-center gap-1 rounded-full bg-white/10 p-1">
                    <button type="button" aria-label="Remove a user" disabled={teamUsers <= plan.includedUsers} onClick={() => setTeamUsers((n) => n - 1)} className="grid size-8 place-items-center rounded-full transition hover:bg-white/15 disabled:opacity-30"><Minus aria-hidden className="size-4" /></button>
                    <span className="w-8 text-center text-base font-bold tabular-nums">{teamUsers}</span>
                    <button type="button" aria-label="Add a user" disabled={teamUsers >= MAX_USERS} onClick={() => setTeamUsers((n) => n + 1)} className="grid size-8 place-items-center rounded-full transition hover:bg-white/15 disabled:opacity-30"><Plus aria-hidden className="size-4" /></button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setPlanKey("team")} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold transition hover:bg-white/20">Need a team?</button>
                )}
              </div>
            </div>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between text-white/70"><dt>{plan.name}</dt><dd className="tabular-nums">{money(base)}</dd></div>
              {extraUsers > 0 && <div className="flex justify-between text-white/70"><dt>{extraUsers} extra {extraUsers === 1 ? "user" : "users"}</dt><dd className="tabular-nums">{money(extras)}</dd></div>}
              <div className="flex items-end justify-between border-t border-white/10 pt-4">
                <dt className="text-white/70">Total</dt>
                <dd className="text-right"><span className="text-4xl font-extrabold tracking-tight tabular-nums">{money(total)}</span><span className="ml-1 text-sm text-white/50">/ {yearly ? "year" : "month"}</span></dd>
              </div>
            </dl>

            <a href={site.registerUrl} className="group mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <LockKeyhole aria-hidden className="size-4" /> Get started <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>

            <ul className="mt-5 space-y-2 text-xs text-white/55">
              <li className="flex items-center gap-2"><CreditCard aria-hidden className="size-3.5 text-brand" /> Secure checkout. Review before you pay.</li>
              <li className="flex items-center gap-2"><RefreshCcw aria-hidden className="size-3.5 text-brand" /> Change plans or seats from billing settings.</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
