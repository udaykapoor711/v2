import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleHelp, LifeBuoy, Mail } from "lucide-react";
import { HeaderV3 } from "@/components/landing/v3/header-v3";
import { FooterV3 } from "@/components/landing/v3/footer-v3";
import { PageHeroV3 } from "@/components/landing/v3/page-hero-v3";
import { ContactForm } from "@/components/landing/v3/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — RoofX",
  description: "Talk to the RoofX team about sales, support, or billing.",
};

const channels = [
  {
    icon: Mail,
    title: "Email us",
    body: "We usually reply within one business day.",
    action: site.contactEmail,
    href: `mailto:${site.contactEmail}`,
  },
  {
    icon: LifeBuoy,
    title: "Existing customers",
    body: "Sign in to get help with your account.",
    action: "Go to RoofX",
    href: site.loginUrl,
  },
  {
    icon: CircleHelp,
    title: "Quick answers",
    body: "Common questions about RoofX and Roof Copilot / AI.",
    action: "Read the FAQ",
    href: "/faq",
  },
];

export default function ContactPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-cream pt-20">
        <PageHeroV3
          eyebrow="Contact us"
          title={
            <>
              Let&apos;s talk <span className="text-brand">roofing.</span>
            </>
          }
          description="Questions about RoofX, pricing, or getting your team set up? Send us a note and we'll get back to you."
        />
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
            <div className="rounded-[28px] border border-navy-900/8 bg-[#F8F9FC] p-6 sm:p-10">
              <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-3xl">
                Send us a message
              </h2>
              <p className="mt-2 mb-8 text-[15px] text-navy-900/65">
                Tell us what you need and the right person will follow up.
              </p>
              <ContactForm />
            </div>

            <ul className="space-y-4">
              {channels.map(({ icon: Icon, title, body, action, href }) => {
                const external =
                  href.startsWith("http") || href.startsWith("mailto");
                const className =
                  "group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand break-all";
                return (
                  <li
                    key={title}
                    className="rounded-[24px] border border-navy-900/8 bg-white p-6 shadow-[0_18px_50px_-36px_rgb(0_19_56/0.35)]"
                  >
                    <span className="grid size-11 place-items-center rounded-2xl bg-[#FFF2E8] text-brand">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-navy-950">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-navy-900/60">{body}</p>
                    {external ? (
                      <a href={href} className={className}>
                        {action}{" "}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : (
                      <Link href={href} className={className}>
                        {action}{" "}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <FooterV3 />
    </>
  );
}
