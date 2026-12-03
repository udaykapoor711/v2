import Image from "next/image";
import { ArrowRight, CircleDollarSign, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

function Label({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[10px] font-medium tracking-[0.14em] uppercase sm:text-[11px]",
        className,
      )}
    >
      {children}
    </p>
  );
}

function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute z-20 rounded-2xl p-3 shadow-[0_10px_24px_-14px_rgb(0_35_90/0.22)] ring-1 ring-navy-900/5 motion-safe:animate-float sm:p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

const giant =
  "block text-center text-[clamp(2.3rem,8.6vw,8.75rem)] leading-[0.82] font-black tracking-[-0.045em] text-navy-900 uppercase select-none";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-cream pt-24 sm:pt-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(0_35_90/0.05)_1px,transparent_1px)] bg-size-[22px_22px]"
      />

      <div className="mx-auto max-w-[96rem] px-4 sm:px-8">
        <div className="flex items-center justify-between border-y border-navy-900/15 py-2.5 text-navy-900/70">
          <Label>CRM &amp; field ops — for roofing contractors</Label>
        </div>

        <h1 className="sr-only">
          Run every roofing job from first lead to final invoice
        </h1>

        <div className="relative mt-6 sm:mt-10">
          <span aria-hidden className={giant}>
            First lead
          </span>

          <div className="relative z-10 mx-auto -mt-[1.2vw] w-[82%] max-w-3xl sm:w-[54%]">
            <div className="rounded-[18px] bg-white p-1.5 shadow-[0_24px_50px_-28px_rgb(0_35_90/0.3)] ring-1 ring-navy-900/10 sm:p-2">
              <Image
                src="/screens/00-dashboard.png"
                alt="Owner dashboard showing revenue, active and scheduled jobs, the work sequence pipeline, recent jobs, upcoming appointments, and recent activity"
                width={3420}
                height={1760}
                sizes="(min-width: 1440px) 768px, 60vw"
                preload
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>

          <span aria-hidden className={cn(giant, "relative -mt-[1.2vw]")}>
            Final <span className="text-brand">invoice</span>
          </span>

          <Card className="top-[8%] left-0 w-44 -rotate-3 bg-brand text-white sm:top-[16%] sm:w-56 lg:left-[3%]">
            <Label className="text-white/80">New lead</Label>
            <p className="mt-1 flex items-center gap-2 text-sm leading-tight font-bold sm:text-lg">
              <UserPlus className="size-4 shrink-0 sm:size-5" />
              Roof replacement
            </p>
            <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
              Retail lead · Olivia Brown
            </p>
          </Card>

          <Card className="top-[42%] right-[2%] hidden w-64 rotate-2 items-center gap-3 bg-white text-navy-900 [animation-delay:-3s] md:flex lg:right-[4%]">
            <Image
              src="/screens/copilot-avatar.png"
              alt=""
              width={56}
              height={56}
              className="size-12 shrink-0 rounded-full bg-sky-surface ring-2 ring-brand"
            />
            <div>
              <Label className="text-navy-900/55">Roof Copilot / AI</Label>
              <p className="mt-0.5 text-[15px] leading-snug font-semibold">
                &ldquo;Check invoices for this project.&rdquo;
              </p>
            </div>
          </Card>

          <Card className="right-0 bottom-[14%] w-40 -rotate-2 bg-navy-900 text-white [animation-delay:-5s] sm:bottom-[16%] sm:w-52 md:right-auto md:left-[6%]">
            <Label className="text-white/60">Invoice · Paid</Label>
            <p className="mt-1 flex items-center gap-2 text-xl font-black tracking-tight sm:text-3xl">
              <CircleDollarSign className="size-5 text-brand sm:size-6" />
              $145.13
            </p>
          </Card>
        </div>

        <div className="mt-10 grid items-end gap-8 border-t border-navy-900/15 pt-8 pb-16 sm:mt-14 sm:pb-20 lg:grid-cols-[1fr_auto]">
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-navy-900/75 sm:text-xl">
            Leads, inspections, proposals, crews, subcontractors, and homeowners
            — connected in one workspace built around how roofing companies
            actually work.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={site.registerUrl}
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand px-7 text-base font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-hover"
            >
              Create your account
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#workflow"
              className="inline-flex h-13 items-center justify-center rounded-full border border-navy-900/20 bg-white px-7 text-base font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
            >
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
