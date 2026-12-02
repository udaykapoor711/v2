import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, Check, HardHat } from "lucide-react"
import { site } from "@/lib/site"

const productLinks = [
  { label: "How it works", href: "#workflow" },
  { label: "Core capabilities", href: "#capabilities" },
  { label: "Team learning", href: "#learning" },
]

export function FooterV3() {
  return (
    <footer data-site-footer data-bg="#001338" className="relative bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative mt-12 grid overflow-hidden rounded-[30px] bg-[#F6F5F1] text-navy-950 shadow-[0_30px_80px_-32px_rgb(0_19_56/0.4)] ring-1 ring-navy-900/10 sm:mt-16 lg:grid-cols-[1fr_0.9fr]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgb(243_112_33/0.17),transparent_48%),radial-gradient(rgb(0_35_90/0.08)_0.8px,transparent_1px)] bg-size-[auto,20px_20px]" />
          <div className="relative z-10 px-7 py-9 sm:px-11 sm:py-12 lg:py-14">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-navy-900 ring-1 ring-navy-900/10">
              <span className="size-2 rounded-full bg-brand" />
              Built for roofing teams
            </p>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.04] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
              Make the next job easier to <span className="text-brand">move forward.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-navy-900/70 sm:text-lg">
              Bring your leads, proposals, crews, and customers into one connected workspace.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href={site.registerUrl} className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-xl">
                Create your account
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={site.loginUrl} className="text-sm font-semibold text-navy-900/75 underline decoration-navy-900/25 underline-offset-4 transition-colors hover:text-navy-950 hover:decoration-navy-900">
                Already use RoofX? Log in
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-navy-900/60">
              {["One project record", "Connected teams", "Clear next steps"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check aria-hidden className="size-3.5 text-brand" />{item}
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden className="relative min-h-64 overflow-hidden px-5 pt-2 sm:min-h-80 sm:px-10 lg:min-h-full lg:pt-8">
            <div className="absolute right-[-16%] bottom-[-28%] size-[26rem] rounded-full bg-[radial-gradient(circle,rgb(243_112_33/0.25),rgb(243_112_33/0)_70%)]" />
            <div className="absolute right-[-7%] bottom-[-8%] w-[108%] max-w-[600px] rotate-[-5deg] rounded-[20px] bg-navy-950 p-1.5 shadow-[0_24px_60px_-20px_rgb(0_19_56/0.5)] ring-1 ring-navy-900/20 sm:right-[0%] sm:bottom-[-16%] sm:w-[100%]">
              <div className="relative aspect-[1.72] overflow-hidden rounded-[14px] bg-white">
                <Image src="/screens/00-dashboard.png" alt="" fill sizes="(min-width: 1024px) 500px, 90vw" className="object-cover object-top" />
              </div>
            </div>
            <div className="absolute top-8 right-7 flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 shadow-[0_12px_30px_-14px_rgb(0_19_56/0.35)] ring-1 ring-navy-900/10 sm:top-10 sm:right-12">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white"><HardHat className="size-5" /></span>
              <span className="text-left">
                <span className="block text-[11px] font-medium text-navy-900/50">Your next project</span>
                <span className="block text-sm font-bold text-navy-950">All in one place</span>
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-[1.4fr_0.8fr_0.8fr] sm:gap-8 sm:py-16">
          <div className="max-w-sm">
            <Link href="/" aria-label={`${site.name} home`} className="inline-flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-[14px] bg-brand text-lg font-black tracking-tight text-white shadow-lg shadow-brand/20">R<span className="text-navy-950">X</span></span>
              <span className="text-2xl font-bold tracking-[-0.04em]">{site.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {site.tagline} for roofing contractors. Keep the office, field, and customer experience connected from first lead to final invoice.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-white/40 uppercase">Explore RoofX</h3>
            <ul className="mt-5 space-y-3.5">
              {productLinks.map(({ label, href }) => (
                <li key={href}><a href={href} className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white">{label}<ArrowUpRight aria-hidden className="size-3.5 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" /></a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-white/40 uppercase">Workspace</h3>
            <ul className="mt-5 space-y-3.5">
              <li><a href={site.loginUrl} className="text-sm text-white/70 transition-colors hover:text-white">Log in</a></li>
              <li><a href={site.registerUrl} className="text-sm text-white/70 transition-colors hover:text-white">Create an account</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/12 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RoofX. All rights reserved.</p>
          <p className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand" />Built for the work ahead.</p>
        </div>
      </div>
    </footer>
  )
}
