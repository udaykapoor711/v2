"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Bot, BriefcaseBusiness, CalendarDays, GraduationCap, House, Settings2, Users, WalletCards } from "lucide-react"

const highlights = [
  { icon: BriefcaseBusiness, title: "Sales & projects", body: "Move leads, proposals, and jobs forward in one place.", detail: "From new lead to signed proposal", color: "#F37021" },
  { icon: CalendarDays, title: "Scheduling & field", body: "Keep appointments, crews, tasks, and work orders connected.", detail: "Appointments, jobs, and crew tasks", color: "#258767" },
  { icon: WalletCards, title: "Finance & billing", body: "Manage invoices, payments, and subscription details.", detail: "Invoices and payment records", color: "#6E63C9" },
  { icon: Users, title: "Teams & access", body: "Give employees and subcontractors role-based workspaces.", detail: "The right view for every role", color: "#2986A3" },
  { icon: House, title: "Homeowner portal", body: "Share proposals, project updates, change orders, and invoices.", detail: "Project updates customers can follow", color: "#D26937" },
  { icon: GraduationCap, title: "Team learning", body: "Create courses, assessments, and mock-call practice.", detail: "Courses, tests, and call practice", color: "#8B5CB6" },
  { icon: Bot, title: "Roof Copilot & AI", body: "Get context-aware help across supported workflows.", detail: "Assistance with a human in control", color: "#4C70B8" },
  { icon: Settings2, title: "Company setup", body: "Configure templates, catalogs, checklists, and work settings.", detail: "Settings shaped around your workflow", color: "#697A47" },
]

export function HomeFeaturesV3() {
  const [active, setActive] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const feature = highlights[active]
  const Icon = feature.icon

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % highlights.length), 4600)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const selectFeature = (index: number) => setActive((index + highlights.length) % highlights.length)

  return (
    <section id="features" data-bg="#F6F5F1" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-[-10rem] size-[32rem] rounded-full bg-[radial-gradient(circle,rgb(243_112_33/0.12),transparent_68%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-6xl">Tools for every part of the <span className="text-brand">roofing job.</span></h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-900/65 sm:text-lg">From the first lead to the final invoice, bring your office, field team, and homeowners into the same project flow.</p>
            <div className="mt-8 flex flex-wrap gap-2" aria-label="Choose a feature to preview">
              {highlights.map(({ title }, index) => <button key={title} type="button" aria-label={`Show ${title}`} aria-pressed={active === index} onClick={() => selectFeature(index)} className={`size-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none ${active === index ? "w-8 bg-brand" : "bg-navy-900/20 hover:bg-navy-900/40"}`} />)}
            </div>
            <Link href="/capabilities" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-900">Explore all features <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <div className="relative mx-auto flex min-h-[400px] w-full max-w-[580px] items-center justify-center sm:min-h-[470px]">
            <div aria-hidden className="absolute inset-x-8 top-8 bottom-8 rounded-[42%] bg-[radial-gradient(ellipse,rgb(243_112_33/0.14),rgb(124_92_255/0.08)_45%,transparent_72%)] blur-xl" />
            <div aria-hidden className="absolute inset-6 rounded-[34px] border border-navy-900/8 bg-white/45 shadow-[0_36px_90px_-55px_rgb(0_19_56/0.42)] blur-[2px] sm:inset-10" />
            <div aria-hidden className="absolute inset-x-12 top-14 bottom-14 rounded-[28px] border border-dashed border-navy-900/10 blur-[2px] sm:inset-x-16" />
            <div className="absolute top-[16%] left-[7%] animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-white/80 bg-white/75 px-4 py-3 opacity-75 shadow-lg shadow-navy-900/5 blur-[1px] backdrop-blur sm:left-[9%]"><span className="block text-[10px] font-semibold tracking-wide text-navy-900/45 uppercase">Project</span><span className="mt-1 block text-xs font-bold text-navy-950">Miller residence</span></div>
            <div className="absolute right-[6%] bottom-[18%] animate-[float_7s_ease-in-out_infinite] rounded-2xl border border-white/80 bg-white/75 px-4 py-3 opacity-75 shadow-lg shadow-navy-900/5 blur-[1px] backdrop-blur sm:right-[9%]"><span className="flex items-center gap-2 text-xs font-semibold text-navy-900/70"><span className="size-2 rounded-full bg-[#258767]" /> Next step</span><span className="mt-1 block text-xs font-bold text-navy-950">Crew scheduled</span></div>
            <div className="absolute top-[22%] right-[11%] grid size-12 place-items-center rounded-2xl bg-[#7C5CFF]/80 text-white opacity-75 shadow-lg shadow-[#7C5CFF]/25 blur-[1px] sm:right-[15%]"><CalendarDays aria-hidden className="size-5" /></div>
            <div className="absolute bottom-[19%] left-[12%] grid size-11 place-items-center rounded-2xl bg-navy-950/80 text-white opacity-75 shadow-lg shadow-navy-900/20 blur-[1px] sm:left-[16%]"><Users aria-hidden className="size-5" /></div>
            <article key={active} aria-live="polite" className="relative z-10 w-[calc(100%_-_3rem)] max-w-[390px] animate-in fade-in zoom-in-95 slide-in-from-bottom-3 duration-500 rounded-[26px] border border-white/90 bg-white/95 p-6 shadow-[0_28px_75px_-28px_rgb(0_19_56/0.32)] backdrop-blur-xl sm:p-8 motion-reduce:animate-none" style={{ animationFillMode: "both" }}>
              <div className="flex items-start justify-between gap-4"><span className="grid size-14 place-items-center rounded-2xl text-white shadow-lg" style={{ backgroundColor: feature.color }}><Icon aria-hidden className="size-6" /></span><span className="rounded-full bg-[#F6F5F1] px-3 py-1.5 text-[10px] font-bold tracking-wider text-navy-900/50 uppercase">Feature {String(active + 1).padStart(2, "0")}</span></div>
              <p className="mt-7 text-xs font-bold tracking-[0.16em] text-brand uppercase">RoofX workspace</p><h3 className="mt-2 text-3xl font-extrabold tracking-[-0.035em] text-navy-950">{feature.title}</h3><p className="mt-3 text-[15px] leading-relaxed text-navy-900/65">{feature.body}</p>
              <div className="mt-6 flex items-center justify-between border-t border-navy-900/8 pt-4"><span className="text-xs font-semibold text-navy-900/55">{feature.detail}</span><span className="flex gap-1.5"><button type="button" onClick={() => selectFeature(active - 1)} aria-label="Previous feature" className="grid size-9 place-items-center rounded-full border border-navy-900/10 text-navy-900/65 transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"><ArrowLeft aria-hidden className="size-4" /></button><button type="button" onClick={() => selectFeature(active + 1)} aria-label="Next feature" className="grid size-9 place-items-center rounded-full border border-navy-900/10 text-navy-900/65 transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"><ArrowRight aria-hidden className="size-4" /></button></span></div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
