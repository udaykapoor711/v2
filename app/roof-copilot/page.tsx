import type { Metadata } from "next"
import { RoofCopilotPage, roofCopilotMetadata } from "@/components/landing/v3/roof-copilot-page"

export const metadata: Metadata = roofCopilotMetadata

export default function RoofCopilotRoute() {
  return <RoofCopilotPage />
}
