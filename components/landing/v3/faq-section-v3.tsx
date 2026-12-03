import Link from "next/link";
import { homeFaq } from "@/components/landing/v3/faq-data";

export function FaqSectionV3({
  showHeading = false,
}: {
  showHeading?: boolean;
}) {
  return (
    <section id="faq" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(0_35_90/0.055)_1px,transparent_1.2px)] bg-size-[24px_24px]"
      />
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        {showHeading && (
          <div className="mb-8">
            <h2 className="text-4xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-900/65">
              Quick answers about RoofX, insurance jobs, homeowners,
              subcontractors, and Roof Copilot / AI.
            </p>
          </div>
        )}
        <h2 className="sr-only">Frequently asked questions</h2>
        <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
          {homeFaq.map(({ question, answer }) => (
            <article key={question} className="py-6 sm:py-7">
              <h3 className="text-lg font-bold text-navy-950 sm:text-xl">
                {question}
              </h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-navy-900/70">
                {answer}
              </p>
            </article>
          ))}
        </div>
        <Link
          href="/faq"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          See all questions →
        </Link>
      </div>
    </section>
  );
}
