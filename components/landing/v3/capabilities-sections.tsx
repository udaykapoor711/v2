import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Camera,
  CreditCard,
  FileSignature,
  FilePen,
  FileText,
  FolderKanban,
  GraduationCap,
  Hammer,
  HardHat,
  House,
  LayoutTemplate,
  ListChecks,
  MapPin,
  Mic,
  Package,
  Percent,
  Phone,
  Receipt,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  WalletCards,
  Wrench,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* 1. Lead-to-paid flow                                               */
/* ------------------------------------------------------------------ */

const flow: { icon: LucideIcon; label: string }[] = [
  { icon: UserPlus, label: "Lead" },
  { icon: ClipboardCheck, label: "Inspect" },
  { icon: FileText, label: "Proposal" },
  { icon: FileSignature, label: "Sign" },
  { icon: CalendarDays, label: "Schedule" },
  { icon: Hammer, label: "Build" },
  { icon: Receipt, label: "Invoice" },
  { icon: WalletCards, label: "Paid" },
];

export function CapabilityFlow() {
  return (
    <div id="feature-list" className="scroll-mt-28">
      <SectionHeading
        title={
          <>
            Every step of the job,{" "}
            <span className="text-brand">in one place.</span>
          </>
        }
      />
      <div className="-mx-5 mt-10 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <ol className="relative flex min-w-[720px] justify-between">
          <span
            aria-hidden
            className="absolute top-7 right-[6%] left-[6%] h-0.5 bg-[repeating-linear-gradient(90deg,rgb(243_112_33/0.45)_0_8px,transparent_8px_14px)]"
          />
          {flow.map(({ icon: Icon, label }, index) => {
            const last = index === flow.length - 1;
            return (
              <li
                key={label}
                className="relative flex w-20 flex-col items-center text-center"
              >
                <span
                  className={`grid size-14 place-items-center rounded-2xl shadow-[0_14px_30px_-18px_rgb(0_19_56/0.5)] ring-1 transition-transform duration-300 hover:-translate-y-1 ${last ? "bg-brand text-white ring-brand" : "bg-white text-navy-950 ring-navy-900/8"}`}
                >
                  <Icon aria-hidden className="size-6" />
                </span>
                <span className="mt-3 text-sm font-bold text-navy-950">
                  {label}
                </span>
                <span className="mt-0.5 font-mono text-[10px] text-navy-900/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Workspace bento                                                 */
/* ------------------------------------------------------------------ */

function Tile({
  icon: Icon,
  iconContent,
  title,
  body,
  children,
  className = "",
  dark = false,
}: {
  icon?: LucideIcon;
  iconContent?: ReactNode;
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[26px] p-6 transition-shadow duration-300 sm:p-7 ${dark ? "bg-navy-950 text-white" : "border border-navy-900/8 bg-white hover:shadow-[0_24px_60px_-38px_rgb(0_19_56/0.45)]"} ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-xl ${dark ? "bg-white/10 text-brand" : "bg-[#FFF2E8] text-brand"}`}
        >
          {iconContent ?? (Icon && <Icon aria-hidden className="size-5" />)}
        </span>
        <h3
          className={`text-lg font-extrabold tracking-tight sm:text-xl ${dark ? "text-white" : "text-navy-950"}`}
        >
          {title}
        </h3>
      </div>
      <p
        className={`mt-3 max-w-md text-sm leading-relaxed ${dark ? "text-white/60" : "text-navy-900/60"}`}
      >
        {body}
      </p>
      <div aria-hidden className="mt-6 flex flex-1 flex-col justify-end">
        {children}
      </div>
    </article>
  );
}

const pipeline = [
  { stage: "Lead", count: 12, width: "w-full" },
  { stage: "Inspection", count: 7, width: "w-[62%]" },
  { stage: "Proposal", count: 9, width: "w-[74%]" },
  { stage: "Production", count: 5, width: "w-[46%]" },
  { stage: "Complete", count: 8, width: "w-[66%]" },
];

const week = [
  { day: "Mon", events: ["bg-brand", "bg-[#2986A3]"] },
  { day: "Tue", events: ["bg-[#258767]"] },
  { day: "Wed", events: ["bg-brand", "bg-[#6E63C9]", "bg-[#2986A3]"] },
  { day: "Thu", events: ["bg-[#6E63C9]"] },
  { day: "Fri", events: ["bg-[#258767]", "bg-brand"] },
];

const team = [
  { initials: "AM", name: "Alex Morgan", role: "Owner", tone: "bg-brand" },
  {
    initials: "JR",
    name: "Jamie Reyes",
    role: "Manager",
    tone: "bg-[#2986A3]",
  },
  { initials: "SK", name: "Sam Kim", role: "Staff", tone: "bg-[#6E63C9]" },
  {
    initials: "PC",
    name: "Peak Crew",
    role: "Subcontractor",
    tone: "bg-[#258767]",
  },
];

export function CapabilityBento() {
  return (
    <div>
      <SectionHeading
        title={
          <>
            Built around how{" "}
            <span className="text-brand">roofing teams work.</span>
          </>
        }
      />
      <div className="mt-10 grid gap-4 md:grid-flow-dense md:grid-cols-2 lg:grid-cols-6">
        <Tile
          icon={FolderKanban}
          title="Projects & sales"
          body="Retail and insurance leads, estimates, and proposals in one pipeline."
          className="md:col-span-2 lg:col-span-4"
        >
          <div className="space-y-2.5">
            {pipeline.map(({ stage, count, width }) => (
              <div key={stage} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-xs font-semibold text-navy-900/55">
                  {stage}
                </span>
                <span className="h-7 flex-1 rounded-lg bg-[#F6F5F1]">
                  <span
                    className={`flex h-full items-center justify-end rounded-lg bg-gradient-to-r from-brand/15 to-brand/35 pr-2.5 text-[11px] font-bold text-navy-950 transition-[width] duration-700 ${width}`}
                  >
                    {count}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          icon={CalendarDays}
          title="Calendar & field"
          body="Appointments, inspections, jobs, and tasks on one schedule."
          className="lg:col-span-2"
        >
          <div className="grid grid-cols-5 gap-1.5">
            {week.map(({ day, events }) => (
              <div key={day} className="flex flex-col gap-1.5">
                <span className="text-center text-[10px] font-bold text-navy-900/45">
                  {day}
                </span>
                <div className="flex h-28 flex-col gap-1 rounded-lg bg-[#F6F5F1] p-1">
                  {events.map((tone, i) => (
                    <span
                      key={i}
                      className={`h-6 rounded-md ${tone} opacity-80`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          dark
          iconContent={
            <Image
              src="/screens/copilot-avatar.png"
              alt=""
              aria-hidden
              width={36}
              height={36}
              className="size-8 object-contain"
            />
          }
          title="Roof Copilot / AI"
          body="Ask in plain language. Review every suggested action before it runs."
          className="md:row-span-2 lg:col-span-2 lg:row-span-2"
        >
          <div className="space-y-3">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2.5 text-xs text-white/90">
              Book the Miller inspection for Thursday morning
            </p>
            <div className="rounded-2xl bg-white p-4 text-navy-950">
              <span className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-brand uppercase">
                <Sparkles className="size-3.5" /> Suggested action
              </span>
              <p className="mt-2 text-sm font-bold">Create appointment</p>
              <p className="mt-0.5 text-xs text-navy-900/55">
                Miller residence · Thu, 9:30 AM
              </p>
              <div className="mt-3 flex gap-2">
                <span className="flex-1 rounded-full bg-navy-950 py-2 text-center text-xs font-semibold text-white">
                  Approve
                </span>
                <span className="flex-1 rounded-full border border-navy-900/15 py-2 text-center text-xs font-semibold text-navy-900/70">
                  Cancel
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { icon: Search, label: "Lead lookup" },
                { icon: Mic, label: "Voice input" },
                { icon: FileText, label: "Attachments" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-medium text-white/70 ring-1 ring-white/10"
                >
                  <Icon className="size-3" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Tile>

        <Tile
          icon={WalletCards}
          title="Finance"
          body="Invoices, payments, and vendor bills tied to each job."
          className="lg:col-span-2"
        >
          <div className="space-y-2">
            {[
              {
                id: "INV-1042",
                amount: "$8,450",
                status: "Paid",
                tone: "bg-[#E8F5EF] text-[#258767]",
              },
              {
                id: "INV-1043",
                amount: "$2,100",
                status: "Sent",
                tone: "bg-[#FFF4D6] text-[#9A6B00]",
              },
              {
                id: "INV-1044",
                amount: "$5,900",
                status: "Draft",
                tone: "bg-navy-900/5 text-navy-900/55",
              },
            ].map(({ id, amount, status, tone }) => (
              <div
                key={id}
                className="flex items-center gap-3 rounded-xl bg-[#F8F9FC] px-3 py-2.5"
              >
                <Receipt className="size-4 shrink-0 text-navy-900/40" />
                <span className="font-mono text-[11px] text-navy-900/55">
                  {id}
                </span>
                <span className="ml-auto text-xs font-bold text-navy-950">
                  {amount}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tone}`}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          icon={House}
          title="Homeowner portal"
          body="Customers review options, sign, and follow their project."
          className="lg:col-span-2"
        >
          <div className="rounded-2xl border border-navy-900/8 bg-[#F8F9FC] p-3">
            <div className="grid grid-cols-3 gap-1.5">
              {["Good", "Better", "Best"].map((option) => (
                <span
                  key={option}
                  className={`rounded-lg py-2 text-center text-[11px] font-bold ${option === "Better" ? "bg-navy-950 text-white" : "bg-white text-navy-900/60 ring-1 ring-navy-900/8"}`}
                >
                  {option}
                </span>
              ))}
            </div>
            <span className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-brand py-2 text-xs font-semibold text-white">
              <FileSignature className="size-3.5" /> Sign & accept
            </span>
          </div>
        </Tile>

        <Tile
          icon={ShieldCheck}
          title="Team & access"
          body="Role-based workspaces for staff and subcontractors."
          className="lg:col-span-2"
        >
          <div className="space-y-2">
            {team.map(({ initials, name, role, tone }) => (
              <div key={name} className="flex items-center gap-3">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white ${tone}`}
                >
                  {initials}
                </span>
                <span className="text-sm font-semibold text-navy-950">
                  {name}
                </span>
                <span className="ml-auto rounded-full bg-[#F6F5F1] px-2.5 py-1 text-[10px] font-bold text-navy-900/60">
                  {role}
                </span>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          icon={GraduationCap}
          title="Team learning"
          body="Courses, assessments, and AI voice mock-call practice."
          className="lg:col-span-2"
        >
          <div className="space-y-3">
            {[
              {
                course: "Storm damage basics",
                progress: "w-[82%]",
                value: "82%",
              },
              {
                course: "Insurance claim walkthrough",
                progress: "w-[45%]",
                value: "45%",
              },
            ].map(({ course, progress, value }) => (
              <div key={course}>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-navy-950">
                    <BookOpen className="size-3.5 text-navy-900/40" />
                    {course}
                  </span>
                  <span className="font-bold text-navy-900/55">{value}</span>
                </div>
                <span className="mt-1.5 block h-1.5 rounded-full bg-[#F6F5F1]">
                  <span
                    className={`block h-full rounded-full bg-[#6E63C9] ${progress}`}
                  />
                </span>
              </div>
            ))}
            <div className="flex items-center gap-3 rounded-xl bg-[#F2EDFF] px-3 py-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-[#6E63C9] text-white">
                <Mic className="size-4" />
              </span>
              <span className="text-xs font-semibold text-navy-950">
                Mock call · homeowner objection
              </span>
              <span className="ml-auto flex items-end gap-0.5">
                {[3, 6, 4, 8, 5, 7, 3].map((h, i) => (
                  <span
                    key={i}
                    className="w-0.5 rounded-full bg-[#6E63C9]"
                    style={{ height: h * 2 }}
                  />
                ))}
              </span>
            </div>
          </div>
        </Tile>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Everything else, at a glance                                    */
/* ------------------------------------------------------------------ */

const extras: { icon: LucideIcon; label: string }[] = [
  { icon: LayoutTemplate, label: "Estimate templates" },
  { icon: FilePen, label: "Change orders" },
  { icon: Package, label: "Purchase orders" },
  { icon: Wrench, label: "Work orders" },
  { icon: Camera, label: "Inspection photos" },
  { icon: ListChecks, label: "Completion checklists" },
  { icon: CreditCard, label: "Payment schedules" },
  { icon: Percent, label: "Commissions & discounts" },
  { icon: HardHat, label: "Subcontractor portal" },
  { icon: Users, label: "Seat management" },
  { icon: Settings2, label: "Trade & material catalogs" },
  { icon: MapPin, label: "Google Maps addresses" },
  { icon: Phone, label: "Browser calling" },
  { icon: Mic, label: "Voice-to-text" },
  { icon: Sparkles, label: "AI quiz & script builder" },
  { icon: Trash2, label: "Recycle bin" },
];

export function CapabilityIndex() {
  return (
    <div>
      <SectionHeading
        title={
          <>
            The details, <span className="text-brand">already handled.</span>
          </>
        }
      />
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {extras.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="group flex items-center gap-3 rounded-2xl border border-navy-900/8 bg-white/80 px-4 py-3.5 text-sm font-semibold text-navy-950 transition duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white motion-reduce:transition-none"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#F6F5F1] text-navy-900/60 transition-colors group-hover:bg-[#FFF2E8] group-hover:text-brand">
              <Icon aria-hidden className="size-4" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SectionHeading({ title }: { title: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
