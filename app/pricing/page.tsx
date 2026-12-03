import type { Metadata } from "next"
import { ArrowDown, ArrowRight } from "lucide-react"
import Link from "next/link"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3"
import { PricingPlanner } from "@/components/landing/v3/pricing-planner"
import { PricingCompare, PricingCta, PricingFaq, PricingSteps } from "@/components/landing/v3/pricing-sections"
import { plans } from "@/components/landing/v3/pricing-data"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Pricing — RoofX",
  description: "Simple monthly or yearly plans for owner-operators and growing roofing crews.",
}

function HeroPriceCard() {
  return (
    <a href="#plans" className="group block w-full max-w-sm rounded-[28px] border border-white bg-white/85 p-6 shadow-[0_32px_80px_-42px_rgb(0_19_56/0.45)] backdrop-blur transition hover:-translate-y-1 sm:p-7">
      <p className="text-xs font-bold tracking-[0.16em] text-navy-900/45 uppercase">Plans from</p>
      <p className="mt-2 flex items-baseline gap-1.5 text-navy-950"><span className="text-6xl font-extrabold tracking-[-0.05em]">${plans.individual.price}</span><span className="text-sm text-navy-900/50">/ month</span></p>
      <div className="mt-6 space-y-2.5 border-t border-navy-900/8 pt-5 text-sm">
        <p className="flex justify-between"><span className="text-navy-900/60">{plans.individual.name}</span><span className="font-bold text-navy-950">${plans.individual.price} · 1 user</span></p>
        <p className="flex justify-between"><span className="text-navy-900/60">{plans.team.name}</span><span className="font-bold text-navy-950">${plans.team.price} · 3 users</span></p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">See plans <ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" /></span>
    </a>
  )
}

export default function PricingPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 pt-20">
        <PageHeroV3
          eyebrow="RoofX pricing"
          title={<>A plan that fits <span className="text-brand">your crew.</span></>}
          description="Clear monthly or yearly plans. Start on your own, then bring your team in when you're ready."
          actions={<>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-navy-900/15 bg-white/75 px-5 py-3 text-sm font-semibold text-navy-950 transition hover:bg-white">Contact us</Link>
            <a href={site.registerUrl} className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover">Get started <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></a>
          </>}
          aside={<HeroPriceCard />}
        />
        <PricingPlanner />
        <PricingSteps />
        <PricingCompare />
        <PricingFaq />
        <PricingCta registerUrl={site.registerUrl} />
      </main>
      <FooterV3 />
    </>
  )
}
