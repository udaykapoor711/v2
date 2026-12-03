import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3"
import { PricingPlanner } from "@/components/landing/v3/pricing-planner"
import { PricingCompare, PricingCta, PricingFaq, PricingSteps } from "@/components/landing/v3/pricing-sections"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Pricing — RoofX",
  description: "Simple monthly or yearly plans for owner-operators and growing roofing crews.",
}

export default function PricingPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-cream pt-20">
        <PageHeroV3
          eyebrow="RoofX pricing"
          title={<>A plan that fits <span className="text-brand">your crew.</span></>}
          description="Clear monthly or yearly plans. Start on your own, then bring your team in when you're ready."
          actions={<>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-navy-900/15 bg-white/75 px-5 py-3 text-sm font-semibold text-navy-950 transition hover:bg-white">Contact us</Link>
            <a href={site.registerUrl} className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover">Get started <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></a>
          </>}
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
