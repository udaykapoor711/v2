import type { Metadata } from "next"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { LearningV3 } from "@/components/landing/v3/learning-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3"

export const metadata: Metadata = {
  title: "Team Learning — RoofX",
  description: "Create practical courses, check understanding, and help every roofing teammate build their skills with RoofX.",
}

export default function LearningPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-white pt-20">
        <PageHeroV3
          eyebrow="RoofX team learning"
          title={<>Build skills for <span className="text-brand">the work ahead.</span></>}
          description="Give every teammate a clear place to learn your processes, practice new skills, and keep progressing."
        />
        <LearningV3 />
      </main>
      <FooterV3 />
    </>
  )
}
