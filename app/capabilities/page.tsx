import type { Metadata } from "next"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { CapabilitiesV3 } from "@/components/landing/v3/capabilities-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"

export const metadata: Metadata = { title: "Roofing CRM Capabilities — RoofX" }

export default function CapabilitiesPage() {
  return <><HeaderV3 /><main className="flex-1 bg-[#FCEFE4] pt-20"><CapabilitiesV3 /></main><FooterV3 /></>
}
