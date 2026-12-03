import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { HeroV3 } from "@/components/landing/v3/hero-v3"
import { SocialProofV3 } from "@/components/landing/v3/social-proof-v3"
import { HomeFeaturesV3 } from "@/components/landing/v3/home-features-v3"
import { RoofCopilotSection } from "@/components/landing/v3/roof-copilot-section"
import { Home360Section } from "@/components/landing/v3/home-360-section"
import { PricingV3 } from "@/components/landing/v3/pricing-v3"
import { FaqSectionV3 } from "@/components/landing/v3/faq-section-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { HomeScrollReset } from "@/components/landing/v3/home-scroll-reset"
import { PageLoader } from "@/components/landing/v3/page-loader"
import { SectionTextReveal } from "@/components/landing/v3/section-text-reveal"

export default function Home() {
  return (
    <>
      <PageLoader />
      <HomeScrollReset />
      <SectionTextReveal />
      <HeaderV3 />
      <main className="flex-1 bg-(--page-bg)">
        <HeroV3 />
        <SocialProofV3 />
        <HomeFeaturesV3 />
        <RoofCopilotSection />
        <PricingV3 compact />
        <Home360Section />
        <FaqSectionV3 showHeading />
      </main>
      <FooterV3 />
    </>
  )
}
