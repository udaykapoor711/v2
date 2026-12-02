"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Check, ClipboardCheck, FileSignature, HardHat, Receipt, UserPlus } from "lucide-react"
import { cn } from "@/lib/utils"

const stepCount = 5

const phases = [
  {
    icon: UserPlus,
    label: "Capture",
    steps: [0],
    title: "Every lead lands in one list",
    body: "Log retail and insurance leads with contact, property, and referral source. Each card shows a lead score, why it scored that way, and a recommended next step.",
    points: ["Retail and insurance pipelines", "Lead score with a recommended action", "Add leads one by one or import them"],
    image: "/screens/01-lead-management.png",
    alt: "Lead Management screen listing active leads with totals for retail projects, insurance projects, and proposals, and a lead score with a recommended next step on each lead",
  },
  {
    icon: ClipboardCheck,
    label: "Inspect",
    steps: [1],
    title: "Book the visit, run the inspection",
    body: "Put appointments on the shared calendar and run structured inspections with sections and required questions, so every roof gets checked the same way.",
    points: ["Appointments on a shared calendar", "Inspection checklists with required questions", "Photos and files saved to the project"],
    image: "/screens/05-inspection.png",
    alt: "Project inspection tab showing an initial inspection with two sections, twelve questions, one required question, and a Start Inspection button",
  },
  {
    icon: FileSignature,
    label: "Sell",
    steps: [2],
    title: "Send proposals homeowners can sign",
    body: "Write the scope, offer Basic, Standard, and Premium quotes, and send a link the homeowner can review and sign. Insurance jobs track the contingency step too.",
    points: ["Good, better, best quotes", "Digital signature requests", "Change orders when the scope shifts"],
    image: "/screens/07-proposals.png",
    alt: "Project proposals tab showing a draft roofing proposal with its scope and Basic, Standard, and Premium quote columns",
  },
  {
    icon: HardHat,
    label: "Build",
    steps: [3],
    title: "Hand the job to the crew",
    body: "Schedule the job, attach tasks, checklists, and work orders, and keep every update and call in the project log so the office and the field see the same thing.",
    points: ["Scheduled jobs and tasks", "Purchase orders and work orders", "Activity and call history per project"],
    image: "/screens/03-project-logs.png",
    alt: "Project logs tab showing a timeline of activity, including a proposal created with a detailed roofing scope",
  },
  {
    icon: Receipt,
    label: "Get paid",
    steps: [4],
    title: "Invoice from the same record",
    body: "Create invoices, collect payments, and track sales commissions without re-entering the job, then close it out from the Completion Center.",
    points: ["Invoices and payment collection", "Commission tracking per project", "Completion certificate at close-out"],
    image: "/screens/12-finance-commissions.png",
    alt: "Project finance tab showing the commission rule, total commission, commission paid, and outstanding amount",
  },
]

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[20px] bg-navy-950 p-1.5 shadow-[0_40px_80px_-30px_rgb(0_19_56/0.5)] ring-1 ring-navy-900/20 sm:p-2", className)}>
      <div className="relative aspect-[3420/1760] overflow-hidden rounded-[14px] bg-white">{children}</div>
    </div>
  )
}

export function WorkflowV3() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const activeSteps = phases[active].steps
  const lastDone = activeSteps[0] - 1

  return (
    <section id="workflow" data-bg="#FFFFFF" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-navy-900/55">How it works</p>
          <h2 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-navy-950 sm:text-6xl">
            Five phases. <span className="text-brand">One record.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-navy-900/70">
            Every RoofX project follows the same work sequence, from the first call to the completion certificate. Each step
            picks up where the last one left off, with nothing to copy over.
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <ol>
            {phases.map(({ icon: Icon, label, steps: phaseSteps, title, body, points, image, alt }, i) => (
              <li
                key={label}
                ref={(el) => {
                  refs.current[i] = el
                }}
                data-index={i}
                className="flex flex-col justify-center py-10 first:pt-0 last:pb-0 lg:min-h-[70vh] lg:py-0 lg:first:pt-0"
              >
                <div
                  className={cn(
                    "transition-opacity duration-500 motion-reduce:transition-none",
                    active === i ? "lg:opacity-100" : "lg:opacity-35"
                  )}
                >
                  <p className="flex items-center gap-3 text-sm font-semibold text-navy-950">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-xl transition-colors duration-500",
                        active === i ? "bg-brand text-white shadow-lg shadow-brand/30" : "bg-white text-navy-900/60 ring-1 ring-navy-900/10"
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="text-navy-900/45">0{i + 1}</span> {label}
                    </span>
                  </p>
                  <h3 className="mt-5 text-2xl leading-tight font-bold tracking-[-0.02em] text-navy-950 sm:text-3xl">{title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-navy-900/70">{body}</p>
                  <ul className="mt-5 space-y-2">
                    {points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-[15px] font-medium text-navy-900/80">
                        <Check aria-hidden className="size-4 shrink-0 text-brand" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <Frame className="mt-8 lg:hidden">
                  <Image src={image} alt={alt} fill sizes="100vw" className="object-cover object-top" />
                </Frame>
              </li>
            ))}
          </ol>

          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-[calc(50vh-15rem)]">
              <div className="mb-5 grid grid-cols-5 gap-1.5">
                {Array.from({ length: stepCount }, (_, i) => {
                  const current = activeSteps.includes(i)
                  const done = i <= lastDone
                  return (
                    <div key={i} className="min-w-0">
                      <div
                        className={cn(
                          "h-1.5 rounded-full transition-colors duration-700 ease-in-out",
                          current ? "bg-brand" : done ? "bg-navy-900" : "bg-navy-900/12"
                        )}
                      />
                    </div>
                  )
                })}
              </div>

              <Frame>
                {phases.map(({ image, alt }, i) => (
                  <Image
                    key={image}
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1280px) 720px, 58vw"
                    className={cn(
                      "object-cover object-top transition-[opacity,scale] duration-700 ease-in-out motion-reduce:transition-none",
                      active === i ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
                    )}
                  />
                ))}
              </Frame>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
