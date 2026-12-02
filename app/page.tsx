import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { HeroV3 } from "@/components/landing/v3/hero-v3"
import { SocialProofV3 } from "@/components/landing/v3/social-proof-v3"
import { ProblemV3 } from "@/components/landing/v3/problem-v3"
import { HomeFeaturesV3 } from "@/components/landing/v3/home-features-v3"
import { RoofCopilotSection } from "@/components/landing/v3/roof-copilot-section"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { HomeScrollReset } from "@/components/landing/v3/home-scroll-reset"

export default function Home() {
  return (
    <>
      <HomeScrollReset />
      <HeaderV3 />
      <main className="flex-1 bg-(--page-bg)">
        <HeroV3 />
        <SocialProofV3 />
        <ProblemV3 />
        <HomeFeaturesV3 />
        <RoofCopilotSection />
      </main>
      <FooterV3 />
    </>
  )
}
