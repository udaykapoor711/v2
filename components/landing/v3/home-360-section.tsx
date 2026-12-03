import Image from "next/image";
import {
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  ClipboardCheck,
  GraduationCap,
  House,
  Settings2,
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    label: "Leads & sales",
    position: "left-[13%] top-[19%]",
    delay: "0s",
    tile: "bg-[#FFF1E7] text-brand",
  },
  {
    icon: CalendarDays,
    label: "Scheduling & field",
    position: "left-[38%] top-[7%]",
    delay: "0.7s",
    tile: "bg-[#EAF7F2] text-[#258767]",
  },
  {
    icon: CircleDollarSign,
    label: "Finance & billing",
    position: "right-[14%] top-[20%]",
    delay: "1.4s",
    tile: "bg-[#F0EDFF] text-[#6E63C9]",
  },
  {
    icon: House,
    label: "Homeowner portal",
    position: "right-[1%] top-[49%]",
    delay: "2.1s",
    tile: "bg-[#EAF5FA] text-[#2986A3]",
  },
  {
    icon: GraduationCap,
    label: "Team learning",
    position: "right-[15%] bottom-[18%]",
    delay: "2.8s",
    tile: "bg-[#F4EDFA] text-[#8B5CB6]",
  },
  {
    icon: Bot,
    label: "Roof Copilot / AI",
    position: "left-[40%] bottom-[7%]",
    delay: "3.5s",
    tile: "bg-[#EEF2FF] text-[#4C70B8]",
  },
  {
    icon: Settings2,
    label: "Company setup",
    position: "left-[12%] bottom-[19%]",
    delay: "4.2s",
    tile: "bg-[#F1F3E9] text-[#697A47]",
  },
  {
    icon: ClipboardCheck,
    label: "Projects & jobs",
    position: "left-[1%] top-[49%]",
    delay: "4.9s",
    tile: "bg-[#F3EFEA] text-[#D26937]",
  },
];

function Hub() {
  return (
    <div className="relative z-10 grid size-36 place-items-center rounded-full border border-brand/15 bg-white shadow-[0_20px_60px_-25px_rgb(0_19_56/0.32)] sm:size-44">
      <div
        aria-hidden
        className="absolute inset-2 rounded-full border border-dashed border-brand/25"
      />
      <span className="relative block size-14 overflow-hidden rounded-2xl sm:size-16">
        <Image
          src="/brand/roofx-logo.png"
          alt="RoofX"
          width={240}
          height={56}
          className="h-full w-full object-cover object-left"
        />
      </span>
    </div>
  );
}

export function Home360Section() {
  return (
    <section
      id="roofx-360"
      data-bg="#FFFFFF"
      className="relative isolate overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(0_35_90/0.055)_1px,transparent_1.2px)] bg-size-[24px_24px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="mt-4 text-4xl leading-[1.04] font-extrabold tracking-[-0.045em] text-balance text-navy-950 sm:text-6xl">
            Every part of the job,{" "}
            <span className="text-brand">connected.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-900/65 sm:text-lg">
            From the first lead to the final invoice, RoofX brings your office,
            crews, and homeowners into one clear view.
          </p>
        </header>

        <div className="relative mx-auto mt-12 hidden h-[570px] max-w-[1040px] items-center justify-center md:flex lg:mt-14">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="home-360-outer-ring absolute inset-[8%_4%] rounded-[50%] motion-safe:animate-[orbit-gradient-spin_12s_linear_infinite]" />
            <div className="absolute inset-[16%_15%] rounded-[50%] ring-1 ring-navy-900/20" />
            <div className="absolute inset-[25%_27%] rounded-[50%] ring-1 ring-brand/25" />
            <div className="absolute inset-[34%_38%] rounded-[50%] border border-dashed border-navy-900/10" />
          </div>

          {features.map(({ icon: Icon, label, position, delay, tile }) => (
            <div
              key={label}
              className={`absolute z-10 ${position} motion-safe:animate-float`}
              style={{ animationDelay: delay }}
            >
              <div className="flex items-center gap-2.5 rounded-2xl border border-white bg-white px-4 py-3 text-sm font-bold text-navy-900 shadow-[0_12px_30px_-18px_rgb(0_19_56/0.4)] ring-1 ring-navy-900/5 transition-transform duration-300 hover:scale-105">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl ${tile}`}
                >
                  {label === "Roof Copilot / AI" ? (
                    <Image
                      src="/screens/copilot-avatar.png"
                      alt=""
                      aria-hidden
                      width={36}
                      height={36}
                      className="size-8 rounded-lg object-contain"
                    />
                  ) : (
                    <Icon aria-hidden className="size-[18px]" />
                  )}
                </span>
                {label}
              </div>
            </div>
          ))}

          <Hub />
        </div>

        <div className="mt-10 md:hidden">
          <div className="mb-6 flex justify-center">
            <Hub />
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, label, tile }) => (
              <li
                key={label}
                className="flex min-h-[68px] items-center gap-2.5 rounded-2xl border border-navy-900/8 bg-white/90 px-3 py-3 shadow-sm"
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl ${tile}`}
                >
                  {label === "Roof Copilot / AI" ? (
                    <Image
                      src="/screens/copilot-avatar.png"
                      alt=""
                      aria-hidden
                      width={36}
                      height={36}
                      className="size-8 rounded-lg object-contain"
                    />
                  ) : (
                    <Icon aria-hidden className="size-[18px]" />
                  )}
                </span>
                <span className="text-xs font-bold text-navy-900 sm:text-sm">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
