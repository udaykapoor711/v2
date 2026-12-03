import type { Metadata } from "next";
import { HeaderV3 } from "@/components/landing/v3/header-v3";
import { FooterV3 } from "@/components/landing/v3/footer-v3";
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3";
import { FaqSectionV3 } from "@/components/landing/v3/faq-section-v3";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — RoofX",
};

export default function FaqPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-cream pt-20">
        <PageHeroV3
          eyebrow="RoofX Faq"
          title={
            <>
              Questions, <span className="text-brand">answered.</span>
            </>
          }
          description="A few quick answers about RoofX, its roofing workflows, and Roof Copilot / AI."
        />
        <FaqSectionV3 />
      </main>
      <FooterV3 />
    </>
  );
}
