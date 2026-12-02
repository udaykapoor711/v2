import type { Metadata } from "next"
import { SiteHeader } from "@/components/landing/site-header"
import { Hero } from "@/components/landing/hero"

export const metadata: Metadata = {
  title: "RoofX — Roofing OS & CRM (alt hero)",
}

export default function HomeV3() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
      </main>
    </>
  )
}
