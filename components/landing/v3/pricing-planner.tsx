"use client"

import { useState } from "react"
import { ArrowRight, Check, User, Users } from "lucide-react"
import { site } from "@/lib/site"
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background"
import { EXTRA_USER_PRICE, plans, type PlanKey } from "@/components/landing/v3/pricing-data"

type Billing = "monthly" | "yearly"

export function PricingPlanner() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const yearly = billing === "yearly"
  const money = (value: number) => `$${value.toLocaleString("en-US")}`

  return (
    <section id="plans" aria-labelledby="plans-heading" className="relative isolate overflow-hidden bg-[#F8F9FC] px-5 py-16 sm:px-8 sm:py-24">
      <DotGridBackground glow={false} interactive={false} />
      <div className="mx-auto max-w-4xl">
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {(Object.keys(plans) as PlanKey[]).map((key) => {
            const item = plans[key]
            const featured = key === "team"
            const Icon = featured ? Users : User
            return (
              <article
                key={key}
                className={`relative flex flex-col rounded-[26px] bg-white p-6 sm:p-8 ${featured ? "border-2 border-brand shadow-[0_28px_70px_-40px_rgb(243_112_33/0.7)]" : "border border-navy-900/8 shadow-[0_18px_50px_-40px_rgb(0_19_56/0.5)]"}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid size-11 place-items-center rounded-2xl ${featured ? "bg-brand text-white" : "bg-[#FFF2E8] text-brand"}`}><Icon aria-hidden className="size-5" /></span>
                  {item.badge && <span className="rounded-full bg-navy-950 px-3 py-1.5 text-[10px] leading-none font-bold tracking-wide text-white uppercase">{item.badge}</span>}
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-navy-950">{item.name}</h3>
                <p className="mt-1 text-sm text-navy-900/60">{item.description}</p>
                <p className="mt-6 flex items-baseline gap-1.5 text-navy-950">
                  <span className="text-5xl font-extrabold tracking-[-0.04em]">${item.price}</span>
                  <span className="text-sm text-navy-900/50">/ month</span>
                </p>
                <p className="mt-1 text-sm text-navy-900/50">{yearly ? `${money(item.price * 12)} billed yearly` : "Billed monthly"}</p>

                <ul className="my-7 grid gap-3 border-t border-navy-900/8 pt-6 text-sm text-navy-900/75">
                  {[item.seats, ...item.features].map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#258767]" strokeWidth={2.5} />{feature}</li>
                  ))}
                  {featured && <li className="flex items-start gap-2.5"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#258767]" strokeWidth={2.5} />Extra users {money(EXTRA_USER_PRICE)} / user / month</li>}
                </ul>

                <a
                  href={site.registerUrl}
                  className={`group mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${featured ? "bg-brand text-white hover:bg-brand-hover" : "bg-navy-950 text-white hover:bg-navy-900"}`}
                >
                  Get started with {item.name} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
