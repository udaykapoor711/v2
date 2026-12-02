import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpenText, Check, ClipboardList, Search } from "lucide-react"
import { HeaderV3 } from "@/components/landing/v3/header-v3"
import { FooterV3 } from "@/components/landing/v3/footer-v3"
import { site } from "@/lib/site"

export const roofCopilotMetadata: Metadata = {
  title: "Roof Copilot — AI Assistant for Roofing Teams | RoofX",
  description: "Get context-aware AI assistance for CRM work, record lookups, and next steps in your roofing workflows with Roof Copilot.",
}

const capabilities = [
  { icon: Search, title: "Find useful context", body: "Ask questions about your CRM work and get help locating the project or details you need." },
  { icon: ClipboardList, title: "Move work forward", body: "Get support understanding next steps across leads, projects, and day-to-day operations." },
  { icon: BookOpenText, title: "Work with your knowledge", body: "Use available company information and workflow context to make answers more relevant." },
]

export function RoofCopilotPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-[#F6F5F1] pt-20">
        <section className="relative isolate overflow-hidden py-20 sm:py-28">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgb(243_112_33/0.14),transparent_40%),radial-gradient(rgb(0_35_90/0.05)_0.8px,transparent_1px)] bg-size-[auto,22px_22px]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 ring-1 ring-navy-900/10"><span className="size-2 rounded-full bg-brand" /> AI assistance for roofing operations</p>
              <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] font-extrabold tracking-[-0.045em] text-navy-950 text-balance sm:text-7xl">Meet <span className="text-brand">Roof Copilot.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-900/70 sm:text-xl">Get contextual help with CRM work. Ask about records, explore next steps, and review suggested actions alongside your roofing workflows.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.registerUrl} className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover">Get started <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></a>
                <Link href="/capabilities" className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10 transition hover:ring-brand/50">Explore RoofX features</Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[470px]">
              <div aria-hidden className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(ellipse,rgb(243_112_33/0.15),transparent_70%)] blur-xl" />
              <div className="relative overflow-hidden rounded-[30px] border border-white bg-white p-3 shadow-[0_32px_80px_-28px_rgb(0_19_56/0.35)] sm:p-4">
                <Image src="/screens/copilot-chat.png" alt="Roof Copilot chat interface in the RoofX CRM" width={1144} height={1696} priority className="h-auto w-full rounded-[22px]" />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">Help where the work happens</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-navy-950 sm:text-5xl">Your roofing workflows, with an assistant close by.</h2>
              <p className="mt-4 text-base leading-relaxed text-navy-900/65">Roof Copilot is designed to support the people managing projects every day, with useful context in one connected workspace.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, body }) => <article key={title} className="rounded-3xl bg-[#F6F5F1] p-7 ring-1 ring-navy-900/8 sm:p-8"><span className="grid size-11 place-items-center rounded-2xl bg-white text-brand shadow-sm"><Icon aria-hidden className="size-5" /></span><h3 className="mt-5 text-xl font-bold text-navy-950">{title}</h3><p className="mt-3 text-[15px] leading-relaxed text-navy-900/65">{body}</p></article>)}
            </div>
          </div>
        </section>
        <section className="bg-navy-950 py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
            <div><p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">You stay in control</p><h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">Useful suggestions. Your team makes the call.</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">When a supported action is available, review its details before proceeding. Available actions depend on your account and enabled workflows.</p></div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5"><Check aria-hidden className="size-5 shrink-0 text-[#78C6A8]" /><span className="text-sm font-semibold text-white/85">People remain part of every decision</span></div>
          </div>
        </section>
      </main>
      <FooterV3 />
    </>
  )
}
