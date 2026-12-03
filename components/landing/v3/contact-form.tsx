"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { Send } from "lucide-react"
import { site } from "@/lib/site"

const topics = ["Sales & demo", "Support", "Billing", "Partnerships", "Other"]

const fieldClass =
  "mt-2 w-full rounded-xl border border-navy-900/12 bg-white px-4 py-3 text-sm text-navy-950 outline-none transition placeholder:text-navy-900/35 focus:border-brand/60 focus:ring-2 focus:ring-brand/10 sm:text-base"
const labelClass = "text-sm font-semibold text-navy-950"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? "").trim()
    const subject = `[${get("topic")}] ${get("company") || get("name")}`
    const details = [
      ["Name", get("name")],
      ["Email", get("email")],
      ["Company", get("company")],
      ["Phone", get("phone")],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
    const body = [get("message"), "", ...details].join("\n")

    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className={labelClass}>
        Full name
        <input name="name" required autoComplete="name" placeholder="Jordan Smith" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Work email
        <input name="email" type="email" required autoComplete="email" placeholder="jordan@company.com" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Company <span className="font-normal text-navy-900/45">(optional)</span>
        <input name="company" autoComplete="organization" placeholder="Smith Roofing" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Phone <span className="font-normal text-navy-900/45">(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={fieldClass} />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        What can we help with?
        <select name="topic" defaultValue={topics[0]} className={fieldClass}>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        Message
        <textarea name="message" required rows={5} placeholder="Tell us a bit about your team and what you need." className={`${fieldClass} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          Send message <Send aria-hidden className="size-4" />
        </button>
        <p role="status" className="text-xs text-navy-900/55">
          {sent ? <>Your email app should open with your message. If it didn&apos;t, email us at {site.contactEmail}.</> : "Opens your email app with your message ready to send."}
        </p>
      </div>
    </form>
  )
}
