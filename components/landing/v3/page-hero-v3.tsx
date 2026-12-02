import type { ReactNode } from "react"

type PageHeroV3Props = {
  eyebrow: string
  title: ReactNode
  description: string
  aside?: ReactNode
  id?: string
}

export function PageHeroV3({ eyebrow, title, description, aside, id }: PageHeroV3Props) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-cream px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_12%,rgb(243_112_33/0.13),transparent_42%),radial-gradient(rgb(0_35_90/0.035)_0.8px,transparent_1px)] bg-size-[auto,22px_22px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/75 px-3.5 py-2 text-xs font-bold tracking-wide text-brand"><span aria-hidden className="size-2 rounded-full bg-brand" />{eyebrow}</p>
          <h1 className="mt-6 text-5xl leading-[1.02] font-extrabold tracking-[-0.05em] text-balance text-navy-950 sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-900/70 sm:text-lg">{description}</p>
        </div>
        {aside && <div className="lg:justify-self-end">{aside}</div>}
      </div>
    </section>
  )
}
