import type { Metadata } from "next"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { PricingV3 } from "@/components/landing/v3/pricing-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3"

export const metadata: Metadata = { title: "Pricing — RoofX" }

export default function PricingPage() {
  return <><HeaderV3 /><main className="flex-1 pt-20"><PageHeroV3 eyebrow="RoofX pricing" title={<>A plan that fits <span className="text-brand">your crew.</span></>} description="Get the roofing workflows your business needs, with clear monthly plans that can grow with your team." /><PricingV3 /></main><FooterV3 /></>
}
