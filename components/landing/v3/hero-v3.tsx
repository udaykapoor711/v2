import Image from "next/image"
import {
  ArrowRight,
  Bell,
  CalendarDays,
  FilePen,
  FileSignature,
  HardHat,
  Mic,
  Receipt,
  Sparkles,
  UserPlus,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

const reveal =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:blur-in-sm motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards]"

const notifications = [
  { icon: UserPlus, title: "New insurance lead", body: "Hail damage · assigned to you", time: "Now" },
  { icon: FileSignature, title: "Proposal signed", body: "Homeowner accepted the roof replacement scope", time: "2h" },
  { icon: FilePen, title: "Change order sent", body: "CH-001 is waiting on Tom Wilson's signature", time: "20h" },
]

function Sticker({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute z-20 hidden items-center justify-center shadow-[0_10px_24px_-8px_rgb(0_35_90/0.35)] ring-4 ring-white motion-safe:animate-float lg:flex",
        className
      )}
    >
      {children}
    </div>
  )
}

export function HeroV3() {
  return (
    <section data-bg="#F6F5F1" className="relative isolate overflow-x-clip">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(60%_45%_at_50%_62%,rgb(243_112_33/0.16),transparent_70%),radial-gradient(40%_35%_at_20%_55%,rgb(0_120_200/0.10),transparent_70%)] mask-[linear-gradient(to_bottom,black_65%,transparent)]" />

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(243_112_33/0.85)_0.9px,transparent_1.2px)] bg-size-[26px_26px] bg-position-[13px_13px] mask-[radial-gradient(ellipse_45%_32%_at_50%_26%,black_10%,transparent)]"
      />

      <div className="mx-auto max-w-7xl px-5 pt-30 text-center sm:px-8 sm:pt-36">
        <p className={cn("text-sm font-medium text-navy-900/55", reveal)}>Built for roofing contractors</p>
        <h1
          className={cn(
            "mx-auto mt-3 max-w-4xl text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-7xl",
            reveal,
            "motion-safe:delay-100"
          )}
        >
          The{" "}
          <span className="relative inline-block bg-linear-to-r from-brand via-[#F0567A] to-[#7C5CFF] mr-3 bg-clip-text pr-1 text-transparent sm:mr-5">
            AI-powered
            <Sparkles aria-hidden className="absolute -top-3 -right-5 size-6 fill-[#7C5CFF] text-[#7C5CFF] sm:-top-4 sm:-right-7 sm:size-8" />
          </span>{" "}
          roofing CRM, from first lead to{" "}
          <span className="relative inline-block whitespace-nowrap">
            paid.
            <svg
              aria-hidden
              viewBox="0 0 200 20"
              preserveAspectRatio="none"
              className="absolute -bottom-2 left-0 h-3 w-[92%] text-brand sm:-bottom-3 sm:h-4"
            >
              <path d="M3 14 C 50 4, 120 3, 197 9" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <div className={cn("mt-8", reveal, "motion-safe:delay-200")}>
          <a
            href={site.registerUrl}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand pr-5 pl-6 text-[15px] font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-hover"
          >
            Create your account
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <div className={cn("relative mx-auto mt-14 max-w-7xl px-5 sm:mt-20 sm:px-8", reveal, "motion-safe:delay-300")}>
        <Sticker className="-top-[6%] left-[9%] size-16 -rotate-12 rounded-full bg-navy-900 text-white">
          <HardHat className="size-8" />
        </Sticker>
        <Sticker className="-top-[7%] right-[13%] rotate-6 rounded-xl bg-brand px-3.5 py-2 text-white [animation-delay:-2s]">
          <span className="text-center text-sm leading-none font-black tracking-tight uppercase">
            Lead
            <br />
            to paid
          </span>
        </Sticker>
        <Sticker className="top-[10%] right-[2%] size-16 rotate-12 rounded-full bg-[#7C5CFF] text-white [animation-delay:-4s]">
          <Mic className="size-7" />
        </Sticker>
        <Sticker className="top-[40%] right-[4%] size-12 -rotate-6 rounded-2xl bg-[#D7EEFA] text-navy-900 [animation-delay:-1s]">
          <CalendarDays className="size-6" />
        </Sticker>
        <Sticker className="-bottom-[5%] left-[40%] -rotate-3 rounded-xl bg-white px-3 py-2 text-navy-950 ring-navy-900 [animation-delay:-3s]">
          <span className="text-center text-sm leading-none font-black uppercase">
            <span className="text-brand">5</span> jobs
            <br />
            not 50 tabs
          </span>
        </Sticker>
        <Sticker className="bottom-[4%] left-[6%] size-14 rotate-[18deg] rounded-full bg-[#22A06B] text-white [animation-delay:-5s]">
          <Receipt className="size-7" />
        </Sticker>

        <div className="relative mx-auto max-w-4xl">
          <div className="rounded-[22px] bg-navy-950 p-2 shadow-[0_50px_100px_-30px_rgb(0_19_56/0.55)] ring-1 ring-navy-900/20">
            <Image
              src="/screens/00-dashboard.png"
              alt="RoofX owner dashboard showing revenue, active and scheduled jobs, the work sequence pipeline, recent jobs, upcoming appointments, and recent activity"
              width={3420}
              height={1760}
              sizes="(min-width: 1024px) 896px, 100vw"
              preload
              className="h-auto w-full rounded-[15px]"
            />
          </div>

          <div aria-hidden className="absolute top-[14%] -left-[22%] hidden w-80 xl:block">
            <p className="mb-2.5 flex items-center gap-1.5 pl-1 text-xs font-medium text-navy-900/60">
              <Bell className="size-3.5 fill-brand text-brand" />
              RoofX notifications
            </p>
            <ul className="space-y-2">
              {notifications.map(({ icon: Icon, title, body, time }) => (
                <li
                  key={title}
                  className="flex gap-3 rounded-2xl bg-white/80 p-3 shadow-[0_12px_30px_-12px_rgb(0_35_90/0.3)] ring-1 ring-navy-900/10 backdrop-blur-xl"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="size-4.5" />
                  </span>
                  <div className="min-w-0 flex-1 text-left">
                    <p className="flex items-baseline justify-between gap-2 text-sm font-semibold text-navy-950">
                      {title}
                      <span className="text-[11px] font-normal text-navy-900/45">{time}</span>
                    </p>
                    <p className="text-[13px] leading-snug text-navy-900/65">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden className="absolute -right-[18%] bottom-[8%] hidden w-80 lg:block xl:-right-[22%]">
            <div className="flex items-center gap-3 rounded-3xl bg-navy-950 p-4 pr-3 text-left text-white shadow-[0_24px_50px_-16px_rgb(0_19_56/0.6)]">
              <div className="flex-1">
                <div className="flex gap-1">
                  <span className="size-2 rounded-full bg-brand" />
                  <span className="size-2 rounded-full bg-brand" />
                  <span className="size-2 rounded-full bg-brand" />
                  <span className="size-2 rounded-full bg-white/25" />
                </div>
                <p className="mt-2.5 text-[15px] leading-snug font-medium">
                  141 invoices. 6 drafts still haven&rsquo;t gone out — want me to send them?
                </p>
              </div>
              <Image src="/screens/copilot-avatar.png" alt="" width={96} height={96} className="size-20 shrink-0 rounded-2xl bg-sky-surface" />
            </div>
            <p className="mt-2 flex items-center justify-end gap-1.5 pr-1 text-xs font-medium text-navy-900/60">
              <span className="size-2 rounded-sm bg-brand" />
              Roof Copilot
            </p>
          </div>
        </div>
      </div>

      <div className="h-24 sm:h-32" />
    </section>
  )
}
