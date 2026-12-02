import type { Metadata } from "next";
import Link from "next/link";
import { HeaderV3 } from "@/components/landing/v3/header-v3";
import { FooterV3 } from "@/components/landing/v3/footer-v3";
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3";

export const metadata: Metadata = { title: "Frequently Asked Questions — RoofX" };

const questions = [
  {
    question: "Who is RoofX built for?",
    answer: "RoofX is built for roofing contractors who want leads, projects, field work, and customer updates connected in one workspace.",
  },
  {
    question: "What can I manage in RoofX?",
    answer: "The platform brings together lead management, inspections, proposals, scheduling, field operations, customer portals, invoices, and team learning.",
  },
  {
    question: "What is Roof Copilot?",
    answer: "Roof Copilot is an AI assistant for CRM work. It can help with contextual requests and present suggested actions. Available actions depend on your account and enabled workflows, so review suggestions before proceeding.",
  },
  {
    question: "Does RoofX include training for my team?",
    answer: "Yes. The LMS supports course and module management, assessments, and a trainee learning experience.",
  },
  {
    question: "Where can I see pricing?",
    answer: "Visit the pricing page for current plan information.",
    href: "/pricing",
  },
];

export default function FaqPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-cream pt-20">
        <PageHeroV3 eyebrow="RoofX FAQ" title={<>Questions, <span className="text-brand">answered.</span></>} description="A few quick answers about RoofX, its roofing workflows, and Roof Copilot." />
        <section className="mx-auto max-w-4xl px-5 pb-20 sm:px-8 sm:pb-28">
          <h2 className="sr-only">Frequently asked questions</h2>
          <div className="mt-12 divide-y divide-navy-900/10 border-y border-navy-900/10">
            {questions.map(({ question, answer, href }) => (
              <article key={question} className="py-6 sm:py-7">
                <h2 className="text-lg font-bold text-navy-950 sm:text-xl">{question}</h2>
                <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-navy-900/70">{answer}{href && <> <Link href={href} className="font-semibold text-brand underline underline-offset-4">View pricing</Link>.</>}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <FooterV3 />
    </>
  );
}
