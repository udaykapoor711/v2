import type { ReactNode } from "react"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3"
import { site } from "@/lib/site"

export type LegalSection = { id: string; title: string; body: ReactNode }

export function LegalPage({ eyebrow, title, description, sections }: { eyebrow: string; title: ReactNode; description: string; sections: LegalSection[] }) {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-cream pt-20">
        <PageHeroV3 eyebrow={eyebrow} title={title} description={description} />
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">
            <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-bold tracking-[0.16em] text-navy-900/45 uppercase">On this page</p>
              <ol className="mt-4 space-y-2.5 text-sm">
                {sections.map(({ id, title }, index) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex gap-3 text-navy-900/65 transition-colors hover:text-brand">
                      <span className="w-5 shrink-0 font-mono text-xs leading-5 text-navy-900/35 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                      {title}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-xs text-navy-900/45">Last updated {site.legalUpdated}</p>
            </nav>

            <div className="max-w-3xl space-y-12">
              {sections.map(({ id, title, body }, index) => (
                <section key={id} id={id} className="scroll-mt-28">
                  <h2 className="flex items-baseline gap-3 text-2xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-3xl">
                    <span className="font-mono text-sm font-medium text-brand tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    {title}
                  </h2>
                  <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-navy-900/70 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                    {body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterV3 />
    </>
  )
}
