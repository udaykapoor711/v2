import type { Metadata } from "next";
import { HeaderV3 } from "@/components/landing/v3/header-v3";
import { FooterV3 } from "@/components/landing/v3/footer-v3";
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3";
import { FaqPageSection } from "@/components/landing/v3/faq-page-section";
import { faqCategories } from "@/components/landing/v3/faq-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — RoofX",
  description:
    "Answers about RoofX: insurance jobs, proposals, scheduling, homeowners, subcontractors, Roof Copilot / AI, training, and plans.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqCategories.flatMap(({ questions }) =>
    questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeaderV3 />
      <main className="flex-1 bg-cream pt-20">
        <PageHeroV3
          eyebrow="RoofX Faq"
          title={
            <>
              Top Frequently Asked <span className="text-brand">Questions</span>
            </>
          }
          description="From roofing workflows to AI assistance, find answers to common questions about RoofX below."
        />
        <FaqPageSection />
      </main>
      <FooterV3 />
    </>
  );
}
