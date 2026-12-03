import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { site } from "@/lib/site";

const COPYRIGHT_YEAR = 2026;

const productLinks = [
  { label: "Features", href: "/features" },
  { label: "Roof Copilot / AI", href: "/roof-copilot" },
  // { label: "Learning", href: "/learning" },
  { label: "Pricing", href: "/pricing" },
  { label: "Faq", href: "/faq" },
];

const companyLinks = [
  { label: "Contact us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const linkGroups = [
  { title: "Explore RoofX", links: productLinks },
  { title: "Company", links: companyLinks },
];

const reveal =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:blur-in-sm motion-safe:duration-700 motion-safe:[animation-fill-mode:backwards]";

export function FooterV3() {
  return (
    <footer
      data-site-footer
      data-bg="#001338"
      className="relative bg-navy-950 text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative mt-12 overflow-hidden rounded-[30px] bg-[#F6F5F1] text-navy-950 shadow-[0_30px_80px_-32px_rgb(0_19_56/0.4)] ring-1 ring-navy-900/10 sm:mt-16">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgb(243_112_33/0.17),transparent_48%),radial-gradient(rgb(0_35_90/0.08)_0.8px,transparent_1px)] bg-size-[auto,20px_20px]"
          />
          <div className="relative z-10 grid gap-8 px-7 py-9 sm:px-11 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12 lg:px-14 lg:py-14">
            <div>
              <h2
                className={`${reveal} max-w-xl text-4xl leading-[1.04] font-extrabold tracking-[-0.04em] text-balance motion-safe:delay-100 sm:text-5xl lg:text-6xl`}
              >
                Make the next job easier to{" "}
                <span className="text-brand">move forward.</span>
              </h2>
              <p
                className={`${reveal} mt-4 max-w-md text-base leading-relaxed text-navy-900/70 motion-safe:delay-200 sm:text-lg`}
              >
                Bring your leads, proposals, crews, and customers into one
                connected workspace.
              </p>
            </div>
            <div>
              <div
                className={`${reveal} flex flex-wrap items-center gap-4 motion-safe:delay-300`}
              >
                <a
                  href={site.registerUrl}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition-all hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-xl"
                >
                  Create your account
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href={site.loginUrl}
                  className="text-sm font-semibold text-navy-900/75 underline decoration-navy-900/25 underline-offset-4 transition-colors hover:text-navy-950 hover:decoration-navy-900"
                >
                  Already use RoofX ? Log in
                </a>
              </div>
              <ul
                className={`${reveal} mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-navy-900/60 motion-safe:delay-500`}
              >
                {[
                  "One project record",
                  "Connected teams",
                  "Clear next steps",
                ].map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check aria-hidden className="size-3.5 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-[28px] bg-[#F6F5F1] p-7 text-navy-950 shadow-[0_24px_70px_-35px_rgb(0_0_0/0.55)] sm:mt-12 sm:p-10 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgb(243_112_33/0.12),transparent_42%)]"
          />
          <div className="relative grid gap-10 sm:grid-cols-[1fr_auto] sm:gap-8">
            <div className={`${reveal} max-w-sm`}>
              <Link
                href="/"
                aria-label={`${site.name} home`}
                className="inline-flex items-center gap-3"
              >
                <Image
                  src="/brand/roofx-logo.png"
                  alt={`${site.name} — ${site.tagline}`}
                  width={240}
                  height={56}
                  className="h-9 w-auto"
                />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-navy-900/65">
                {site.tagline} for roofing contractors. Keep the office, field,
                and customer experience connected from first lead to final
                invoice.
              </p>
            </div>

            <div
              className={`${reveal} grid grid-cols-2 gap-10 motion-safe:delay-100 sm:justify-self-end sm:gap-16`}
            >
              {linkGroups.map(({ title, links }) => (
                <div key={title}>
                  <h3 className="text-xs font-bold tracking-[0.16em] text-navy-900/45 uppercase">
                    {title}
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {links.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="group inline-flex items-center gap-1.5 text-sm text-navy-900/75 transition-colors hover:text-brand"
                        >
                          {label}
                          <ArrowUpRight
                            aria-hidden
                            className="size-3.5 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`${reveal} flex flex-col gap-3 py-6 text-xs text-white/40 motion-safe:delay-300 sm:flex-row sm:items-center sm:justify-between`}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© {COPYRIGHT_YEAR} RoofX. All rights reserved.</p>
            <Link
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
          <p className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-brand" />
            Built for the work ahead.
          </p>
        </div>
      </div>
    </footer>
  );
}
