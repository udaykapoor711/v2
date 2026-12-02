import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { HeroV3 } from "@/components/landing/v3/hero-v3"
import { ProblemV3 } from "@/components/landing/v3/problem-v3"
import { WorkflowV3 } from "@/components/landing/v3/workflow-v3"
import { CapabilitiesV3 } from "@/components/landing/v3/capabilities-v3"
import { LearningV3 } from "@/components/landing/v3/learning-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { ScrollBackground } from "@/components/landing/v3/scroll-background"

export default function Home() {
  return (
    <>
      <ScrollBackground />
      <HeaderV3 />
      <main className="relative isolate flex-1 bg-(--page-bg)">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(0_35_90/0.12)_0.9px,transparent_1.2px)] bg-size-[26px_26px] bg-position-[13px_13px]"
        />
        <HeroV3 />
        <ProblemV3 />
        <WorkflowV3 />
        <CapabilitiesV3 />
        <LearningV3 />
      </main>
      <FooterV3 />
    </>
  )
}
