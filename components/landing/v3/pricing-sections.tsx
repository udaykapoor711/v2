import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  MousePointerClick,
  RefreshCcw,
  UserPlus,
} from "lucide-react";
import { EXTRA_USER_PRICE, plans } from "@/components/landing/v3/pricing-data";
import { DotGridBackground } from "@/components/landing/v3/dot-grid-background";

/* ------------------------------------------------------------------ */
/* How billing works                                                  */
/* ------------------------------------------------------------------ */

const steps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: MousePointerClick,
    title: "Pick a plan",
    body: "Monthly or yearly. Review everything before checkout.",
  },
  {
    icon: UserPlus,
    title: "Add your team",
    body: `Extra users are $${EXTRA_USER_PRICE} each per month on Team.`,
  },
  {
    icon: RefreshCcw,
    title: "Adjust anytime",
    body: "Change plans, add or release seats, or cancel in settings.",
  },
];

export function PricingSteps() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-24">
      <DotGridBackground glow={false} interactive={false} />
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl">
          Simple from <span className="text-brand">day one.</span>
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <li
              key={title}
              className="relative rounded-[24px] border border-navy-900/8 bg-[#F8F9FC] p-6 sm:p-7"
            >
              <span className="absolute top-6 right-6 font-mono text-xs text-navy-900/30">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand shadow-sm ring-1 ring-navy-900/5">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-navy-950">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-900/60">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Compare plans                                                      */
/* ------------------------------------------------------------------ */

type Cell = boolean | string;

const rows: { label: string; individual: Cell; team: Cell }[] = [
  {
    label: "Monthly price",
    individual: `$${plans.individual.price}`,
    team: `$${plans.team.price}`,
  },
  { label: "Users included", individual: "1", team: "3" },
  {
    label: "Additional users",
    individual: false,
    team: `$${EXTRA_USER_PRICE} / user / mo`,
  },
  { label: "Roofing CRM and lead tracking", individual: true, team: true },
  { label: "Projects, jobs, and scheduling", individual: true, team: true },
  { label: "Proposals and customer records", individual: true, team: true },
  { label: "Role-based team access", individual: false, team: true },
  {
    label: "Shared schedules and customer records",
    individual: false,
    team: true,
  },
];

function Value({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="inline-grid size-6 place-items-center rounded-full bg-[#E8F5EF] text-[#258767]">
        <Check aria-label="Included" className="size-3.5" strokeWidth={3} />
      </span>
    );
  if (value === false)
    return (
      <Minus
        aria-label="Not included"
        className="inline size-4 text-navy-900/25"
      />
    );
  return <span className="font-semibold text-navy-950">{value}</span>;
}

export function PricingCompare() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 pb-16 sm:px-8 sm:pb-24">
      <DotGridBackground glow={false} interactive={false} />
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl">
          Compare <span className="text-brand">plans.</span>
        </h2>
        <div className="mt-10 overflow-x-auto rounded-[24px] border border-navy-900/8">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="bg-[#F8F9FC] text-left">
                <th
                  scope="col"
                  className="px-5 py-4 font-semibold text-navy-900/50 sm:px-7"
                >
                  Features
                </th>
                <th
                  scope="col"
                  className="w-[24%] px-4 py-4 text-center font-extrabold text-navy-950"
                >
                  {plans.individual.name}
                </th>
                <th
                  scope="col"
                  className="w-[24%] bg-[#FFF2E8] px-4 py-4 text-center font-extrabold text-brand"
                >
                  {plans.team.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ label, individual, team }) => (
                <tr key={label} className="border-t border-navy-900/6">
                  <th
                    scope="row"
                    className="px-5 py-4 text-left font-medium text-navy-900/75 sm:px-7"
                  >
                    {label}
                  </th>
                  <td className="px-4 py-4 text-center">
                    <Value value={individual} />
                  </td>
                  <td className="bg-[#FFF8F3] px-4 py-4 text-center">
                    <Value value={team} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing FAQ                                                        */
/* ------------------------------------------------------------------ */

const faqs = [
  {
    q: "Can I switch between monthly and yearly billing?",
    a: "Yes. Pick monthly or yearly when you check out, and change your plan later from billing settings.",
  },
  {
    q: "How do additional users work?",
    a: `The Team plan includes 3 users. Each additional user is $${EXTRA_USER_PRICE} per month, and you can add or release seats as your crew changes.`,
  },
  {
    q: "Can I upgrade from Individual to Team?",
    a: "Yes. Change your plan from billing settings whenever you're ready to bring your team in.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. You can cancel from billing settings, and resume later if you change your mind.",
  },
  {
    q: "Will I see the total before paying?",
    a: "Yes. You review your plan, seats, and billing details before checkout.",
  },
];

export function PricingFaq() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8F9FC] px-5 py-16 sm:px-8 sm:py-24">
      <DotGridBackground glow={false} interactive={false} />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl">
            Pricing <span className="text-brand">questions.</span>
          </h2>
          <p className="mt-4 max-w-sm text-base text-navy-900/60">
            Still unsure which plan fits?{" "}
            <Link
              href="/contact"
              className="font-semibold text-brand underline underline-offset-4"
            >
              Talk to us
            </Link>
            .
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map(({ q, a }, index) => (
            <details
              key={q}
              open={index === 0}
              className="group rounded-2xl border border-navy-900/8 bg-white px-5 py-4 open:shadow-[0_18px_40px_-32px_rgb(0_19_56/0.45)] sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-navy-950 [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-navy-900/40 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-900/65">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                        */
/* ------------------------------------------------------------------ */

export function PricingCta({ registerUrl }: { registerUrl: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8F9FC] px-5 pb-20 sm:px-8 sm:pb-28">
      <DotGridBackground glow={false} interactive={false} />
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-navy-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(243_112_33/0.28),transparent_60%)]"
        />
        <div className="relative">
          <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-5xl">
            Run your next job <span className="text-brand">on RoofX.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/60">
            From first lead to final payment, in one place.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={registerUrl}
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-hover"
            >
              Get started{" "}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <Link
              href="/features"
              className="rounded-full px-5 py-3.5 text-sm font-semibold text-white/75 ring-1 ring-white/20 transition hover:bg-white/10 hover:text-white"
            >
              Explore features
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
