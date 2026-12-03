"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  Paperclip,
  Phone,
  Plus,
  ReceiptText,
  Search,
  Send,
  Sparkles,
} from "lucide-react";

type CardKind = "lead" | "slots" | "proposal" | "invoices" | "confirm" | "booked";
type Message = {
  id: number;
  role: "user" | "copilot";
  text: string;
  card?: CardKind;
  detail?: string;
};
type Prompt = {
  title: string;
  detail: string;
  icon: typeof Search;
  prompt: string;
  color: string;
};
type Stream = {
  id: number;
  fullText: string;
  index: number;
  phase: "thinking" | "typing";
};

const AUTOPLAY_PROMPT = "Find lead Jordan Miller";

const prompts: Prompt[] = [
  {
    title: "Find a lead",
    detail: "Search and view leads",
    icon: Search,
    prompt: "Find lead Jordan Miller",
    color: "text-brand bg-[#FFF2E8]",
  },
  {
    title: "Schedule visit",
    detail: "Book an appointment",
    icon: CalendarDays,
    prompt: "Schedule a visit",
    color: "text-[#12396E] bg-[#EDF7FA]",
  },
  {
    title: "Draft proposal",
    detail: "Create a new proposal",
    icon: FileText,
    prompt: "Draft a proposal",
    color: "text-[#7A55EA] bg-[#F2EDFF]",
  },
  {
    title: "Check invoices",
    detail: "View invoice status",
    icon: ReceiptText,
    prompt: "Check invoices",
    color: "text-[#17965C] bg-[#EAF8F0]",
  },
];

const followUps: Record<CardKind | "none", string[]> = {
  lead: ["Schedule a visit", "Draft a proposal"],
  slots: [],
  confirm: [],
  booked: ["Draft a proposal", "Check invoices"],
  proposal: ["Check invoices", "Schedule a visit"],
  invoices: ["Find lead Jordan Miller", "Draft a proposal"],
  none: ["Find lead Jordan Miller", "Schedule a visit", "Check invoices"],
};

function answerFor(prompt: string): { text: string; card?: CardKind } {
  const normalized = prompt.toLowerCase();
  if (normalized.includes("invoice") || normalized.includes("billing"))
    return {
      text: "Here are the latest invoices for Jordan Miller's project. One payment is still due.",
      card: "invoices",
    };
  if (normalized.includes("lead") || normalized.includes("follow"))
    return {
      text: "Found it. Jordan Miller is an active lead with an inspection already on file.",
      card: "lead",
    };
  if (
    normalized.includes("schedule") ||
    normalized.includes("visit") ||
    normalized.includes("appointment")
  )
    return {
      text: "Here are the next open slots for a site visit at 1428 Oak Ridge Dr. Pick one to book it.",
      card: "slots",
    };
  if (normalized.includes("proposal"))
    return {
      text: "I drafted a proposal from the latest inspection. Review the scope before sending.",
      card: "proposal",
    };
  return {
    text: "I can help with leads, projects, appointments, proposals, and invoices. Tell me which record or task you have in mind.",
  };
}

const slots = ["Thu · 9:00 AM", "Thu · 1:30 PM", "Fri · 10:00 AM", "Mon · 8:30 AM"];

function LeadCard() {
  const stages = ["New", "Inspected", "Proposal", "Won"];
  return (
    <div className="rounded-2xl border border-navy-900/8 bg-white p-3.5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FFF2E8] text-sm font-bold text-brand">
          JM
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy-950">Jordan Miller</p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-navy-900/55">
            <MapPin aria-hidden className="size-3 shrink-0" />
            1428 Oak Ridge Dr, Austin TX
          </p>
        </div>
        <span className="rounded-full bg-[#EAF8F0] px-2 py-0.5 text-[10px] font-bold text-[#17965C]">
          Hot lead
        </span>
      </div>
      <div className="mt-3 flex gap-1">
        {stages.map((stage, index) => (
          <div key={stage} className="flex-1">
            <span
              className={`block h-1 rounded-full ${index <= 1 ? "bg-brand" : "bg-navy-900/10"}`}
            />
            <span
              className={`mt-1 block text-[10px] font-semibold ${index <= 1 ? "text-navy-950" : "text-navy-900/40"}`}
            >
              {stage}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-navy-900/6 pt-2.5 text-[11px] text-navy-900/55">
        <span className="flex items-center gap-1">
          <Phone aria-hidden className="size-3" /> (512) 555-0148
        </span>
        <span className="flex items-center gap-0.5 font-semibold text-brand">
          Open lead <ArrowUpRight aria-hidden className="size-3" />
        </span>
      </div>
    </div>
  );
}

function ProposalCard() {
  const items = [
    ["Tile replacement · 180 sq ft", "$4,860"],
    ["Batten repair", "$1,240"],
    ["Underlayment & flashing", "$980"],
  ];
  return (
    <div className="rounded-2xl border border-navy-900/8 bg-white p-3.5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-navy-950">Proposal #P-2041</p>
        <span className="rounded-full bg-[#F2EDFF] px-2 py-0.5 text-[10px] font-bold text-[#7A55EA]">
          Draft
        </span>
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {items.map(([label, price]) => (
          <li key={label} className="flex justify-between text-[12px] text-navy-900/70">
            <span>{label}</span>
            <span className="font-semibold text-navy-950">{price}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex items-center justify-between border-t border-navy-900/6 pt-2.5">
        <span className="text-[11px] font-semibold text-navy-900/55">Total</span>
        <span className="text-base font-extrabold text-navy-950">$7,080</span>
      </div>
    </div>
  );
}

function InvoicesCard() {
  const invoices = [
    ["INV-1187", "Deposit", "$2,124", "Paid", "bg-[#EAF8F0] text-[#17965C]"],
    ["INV-1203", "Materials", "$3,540", "Due Dec 12", "bg-[#FFF2E8] text-brand"],
    ["INV-1219", "Final", "$1,416", "Scheduled", "bg-[#EDF7FA] text-[#12396E]"],
  ];
  return (
    <div className="divide-y divide-navy-900/6 rounded-2xl border border-navy-900/8 bg-white px-3.5 shadow-sm">
      {invoices.map(([id, label, amount, status, tone]) => (
        <div key={id} className="flex items-center gap-3 py-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F7F8FA] text-navy-900/50">
            <ReceiptText aria-hidden className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold text-navy-950">{id}</p>
            <p className="text-[11px] text-navy-900/50">{label}</p>
          </div>
          <span className="text-[12px] font-bold text-navy-950">{amount}</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tone}`}>{status}</span>
        </div>
      ))}
    </div>
  );
}

function ConfirmCard({
  slot,
  disabled,
  onDecide,
}: {
  slot: string;
  disabled: boolean;
  onDecide: (approved: boolean) => void;
}) {
  return (
    <div className="rounded-2xl border border-navy-900/8 bg-white p-3.5 shadow-sm">
      <p className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-brand uppercase">
        <Sparkles aria-hidden className="size-3" /> Needs your approval
      </p>
      <p className="mt-1.5 text-sm font-bold text-navy-950">Create appointment</p>
      <p className="mt-0.5 text-[11px] text-navy-900/55">
        Site visit · Jordan Miller · {slot}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDecide(true)}
          className="rounded-full bg-navy-950 py-2 text-xs font-semibold text-white transition hover:bg-navy-900 disabled:opacity-50"
        >
          Approve
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDecide(false)}
          className="rounded-full py-2 text-xs font-semibold text-navy-900/70 ring-1 ring-navy-900/15 transition hover:text-navy-950 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function BookedCard({ slot }: { slot: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#17965C]/20 bg-[#F3FBF6] p-3.5">
      <CheckCircle2 aria-hidden className="size-6 shrink-0 text-[#17965C]" />
      <div>
        <p className="text-sm font-bold text-navy-950">Site visit booked</p>
        <p className="mt-0.5 text-[11px] text-navy-900/60">
          {slot} · Jordan Miller · Added to the calendar
        </p>
      </div>
    </div>
  );
}

export function RoofCopilotDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [view, setView] = useState<"chat" | "history">("chat");
  const [stream, setStream] = useState<Stream | null>(null);
  const [autoTyping, setAutoTyping] = useState(false);
  const nextMessageId = useRef(0);
  const conversationRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const userInteracted = useRef(false);
  const autoplayDone = useRef(false);

  // Thinking → typing → done
  useEffect(() => {
    if (!stream) return;
    if (stream.phase === "thinking") {
      const timer = window.setTimeout(
        () => setStream({ ...stream, phase: "typing" }),
        650,
      );
      return () => window.clearTimeout(timer);
    }
    if (stream.index >= stream.fullText.length) {
      const timer = window.setTimeout(() => setStream(null), 0);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => {
      const nextIndex = Math.min(stream.index + 2, stream.fullText.length);
      setMessages((current) =>
        current.map((message) =>
          message.id === stream.id
            ? { ...message, text: stream.fullText.slice(0, nextIndex) }
            : message,
        ),
      );
      setStream({ ...stream, index: nextIndex });
    }, 16);
    return () => window.clearTimeout(timer);
  }, [stream]);

  useEffect(() => {
    // Scroll only the chat panel — scrollIntoView would also scroll the page.
    const container = conversationRef.current;
    if (!container || messages.length === 0) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, stream]);

  // One-time autoplay: type a prompt into the composer when the demo comes into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || autoplayDone.current) return;
        autoplayDone.current = true;
        observer.disconnect();

        timers.push(
          window.setTimeout(() => {
            if (userInteracted.current) return;
            setAutoTyping(true);
            for (let i = 1; i <= AUTOPLAY_PROMPT.length; i++) {
              timers.push(
                window.setTimeout(() => {
                  if (userInteracted.current) return;
                  setDraft(AUTOPLAY_PROMPT.slice(0, i));
                }, i * 55),
              );
            }
            timers.push(
              window.setTimeout(
                () => {
                  setAutoTyping(false);
                  if (userInteracted.current) return;
                  const reply = answerFor(AUTOPLAY_PROMPT);
                  const userId = nextMessageId.current++;
                  const replyId = nextMessageId.current++;
                  setMessages([
                    { id: userId, role: "user", text: AUTOPLAY_PROMPT },
                    { id: replyId, role: "copilot", text: "", card: reply.card },
                  ]);
                  setStream({ id: replyId, fullText: reply.text, index: 0, phase: "thinking" });
                  setDraft("");
                },
                AUTOPLAY_PROMPT.length * 55 + 450,
              ),
            );
          }, 1600),
        );
      },
      { threshold: 0.5 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  function markInteracted() {
    if (userInteracted.current) return;
    userInteracted.current = true;
    if (autoTyping) {
      setAutoTyping(false);
      setDraft("");
    }
  }

  function pushExchange(userText: string, reply: { text: string; card?: CardKind; detail?: string }) {
    const userId = nextMessageId.current++;
    const replyId = nextMessageId.current++;
    setMessages((current) => [
      ...current,
      { id: userId, role: "user", text: userText },
      { id: replyId, role: "copilot", text: "", card: reply.card, detail: reply.detail },
    ]);
    setStream({ id: replyId, fullText: reply.text, index: 0, phase: "thinking" });
    setDraft("");
    setView("chat");
  }

  function sendPrompt(prompt: string) {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || stream) return;
    pushExchange(trimmedPrompt, answerFor(trimmedPrompt));
  }

  function bookSlot(slot: string) {
    if (stream) return;
    markInteracted();
    pushExchange(`Book ${slot}`, {
      text: "I prepared the appointment. Approve it to add it to the calendar.",
      card: "confirm",
      detail: slot,
    });
  }

  function decide(slot: string, approved: boolean) {
    if (stream) return;
    markInteracted();
    pushExchange(
      approved ? "Approve" : "Cancel",
      approved
        ? { text: "Booked. The site visit is on the calendar.", card: "booked", detail: slot }
        : {
            text: "Cancelled. Nothing was booked. Pick another time below.",
            card: "slots",
          },
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markInteracted();
    sendPrompt(draft);
  }

  function startNewChat() {
    markInteracted();
    setMessages([]);
    setDraft("");
    setStream(null);
    setView("chat");
  }

  const lastMessage = messages[messages.length - 1];
  const suggestions =
    !stream && lastMessage?.role === "copilot"
      ? followUps[lastMessage.card ?? "none"]
      : [];

  return (
    <div
      ref={rootRef}
      onPointerDown={markInteracted}
      className="relative flex h-[560px] flex-col overflow-hidden rounded-[28px] border border-navy-900/10 bg-white shadow-[0_32px_80px_-38px_rgb(0_19_56/0.35)] sm:h-[600px]"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 bg-navy-950 px-4 py-4 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative shrink-0">
            <Image
              src="/screens/copilot-avatar.png"
              alt=""
              width={48}
              height={48}
              className="size-10 rounded-full bg-white/10 object-contain"
            />
            <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-[#28C840] ring-2 ring-navy-950" />
          </span>
          <div className="min-w-0">
            <p className="font-bold leading-tight">Roof Copilot / AI</p>
            <p className="mt-1 text-xs text-white/60">
              {stream ? (
                <span className="text-white/80">
                  {stream.phase === "thinking" ? "Looking through RoofX…" : "Typing…"}
                </span>
              ) : (
                "Ask. Review. Get it done."
              )}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setView("chat")}
            aria-pressed={view === "chat"}
            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${view === "chat" ? "bg-white text-navy-950" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
          >
            <Bot aria-hidden className="size-4" />
            <span className="hidden sm:inline">Chat</span>
          </button>
          <button
            type="button"
            onClick={() => setView("history")}
            aria-pressed={view === "history"}
            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${view === "history" ? "bg-white text-navy-950" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
          >
            <Clock3 aria-hidden className="size-4" />
            <span className="hidden sm:inline">History</span>
          </button>
          <span aria-hidden className="mx-1 hidden h-7 w-px bg-white/30 sm:block" />
          <button
            type="button"
            onClick={startNewChat}
            aria-label="Start a new chat"
            className="grid size-9 place-items-center rounded-xl text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <Plus aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={startNewChat}
            aria-label="Clear chat"
            className="hidden size-9 place-items-center rounded-xl text-white/75 transition hover:bg-white/10 hover:text-white sm:grid"
          >
            <span aria-hidden className="text-2xl leading-none">
              ×
            </span>
          </button>
        </div>
      </div>

      {view === "history" ? (
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5 sm:p-7">
          <p className="text-xs font-bold tracking-[0.14em] text-navy-900/45 uppercase">
            Recent conversations
          </p>
          {messages.length > 0 ? (
            <button
              type="button"
              onClick={() => setView("chat")}
              className="mt-4 flex items-start gap-3 rounded-2xl border border-navy-900/8 p-4 text-left transition hover:border-brand/30 hover:bg-[#FFF8F3]"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#FFF0E5] text-brand">
                <Bot aria-hidden className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-bold text-navy-950">
                  Roofing workflow help
                </span>
                <span className="mt-1 block text-xs text-navy-900/55">
                  {messages.find((message) => message.role === "user")?.text ??
                    "Recent conversation"}
                </span>
              </span>
            </button>
          ) : (
            <p className="mt-4 text-sm text-navy-900/50">
              Your recent chats will appear here.
            </p>
          )}
          <p className="mt-auto pt-8 text-center text-xs leading-relaxed text-navy-900/40">
            Pick up a recent conversation where you left off.
          </p>
        </div>
      ) : (
        <>
          <div
            ref={conversationRef}
            aria-live="polite"
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5 sm:p-6"
          >
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col justify-center">
                <h3 className="mb-5 text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
                  What can I help you with?
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {prompts.map(({ title, detail, icon: Icon, prompt, color }) => (
                    <button
                      key={title}
                      type="button"
                      onClick={() => {
                        markInteracted();
                        sendPrompt(prompt);
                      }}
                      className="group flex min-h-[82px] items-center gap-3 rounded-2xl border border-navy-900/10 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-4"
                    >
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-xl transition group-hover:scale-105 ${color}`}
                      >
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-navy-950 sm:text-base">
                          {title}
                        </span>
                        <span className="mt-0.5 block text-xs text-navy-900/55 sm:text-sm">
                          {detail}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const isStreaming = stream?.id === message.id;
                const isThinking = isStreaming && stream?.phase === "thinking";
                const showCard = message.card && !isStreaming;
                return (
                  <div
                    key={message.id}
                    className={`flex shrink-0 animate-[inspection-pop_300ms_ease-out_both] items-start gap-2.5 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role === "copilot" && (
                      <Image
                        src="/screens/copilot-avatar.png"
                        alt="Roof Copilot / AI"
                        width={32}
                        height={32}
                        className="mt-1 size-8 shrink-0 rounded-full bg-[#F1F7FA] object-contain"
                      />
                    )}
                    <div
                      className={`flex min-w-0 flex-col gap-2 ${message.role === "copilot" ? "w-full max-w-[88%]" : "max-w-[80%]"}`}
                    >
                      {isThinking ? (
                        <span className="inline-flex w-fit items-center gap-1 rounded-2xl bg-[#F7F8FA] px-4 py-3.5">
                          {[0, 150, 300].map((delay) => (
                            <span
                              key={delay}
                              className="size-1.5 animate-bounce rounded-full bg-navy-900/40"
                              style={{ animationDelay: `${delay}ms` }}
                            />
                          ))}
                        </span>
                      ) : (
                        <p
                          className={`w-fit rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "self-end bg-navy-950 text-white" : "bg-[#F7F8FA] text-navy-900/80"}`}
                        >
                          {message.text}
                          {isStreaming && (
                            <span
                              aria-hidden
                              className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-brand align-middle"
                            />
                          )}
                        </p>
                      )}
                      {showCard && (
                        <div className="animate-[inspection-pop_400ms_ease-out_both]">
                          {message.card === "lead" && <LeadCard />}
                          {message.card === "proposal" && <ProposalCard />}
                          {message.card === "invoices" && <InvoicesCard />}
                          {message.card === "confirm" && (
                            <ConfirmCard
                              slot={message.detail ?? ""}
                              disabled={Boolean(stream) || message.id !== lastMessage?.id}
                              onDecide={(approved) => decide(message.detail ?? "", approved)}
                            />
                          )}
                          {message.card === "booked" && (
                            <BookedCard slot={message.detail ?? ""} />
                          )}
                          {message.card === "slots" && (
                            <div className="grid grid-cols-2 gap-2">
                              {slots.map((slot) => (
                                <button
                                  key={slot}
                                  type="button"
                                  disabled={Boolean(stream) || message.id !== lastMessage?.id}
                                  onClick={() => bookSlot(slot)}
                                  className="flex items-center gap-2 rounded-xl border border-navy-900/10 bg-white px-3 py-2.5 text-left text-[12px] font-semibold text-navy-950 transition hover:border-brand/40 hover:bg-[#FFF8F3] disabled:cursor-default disabled:opacity-50 disabled:hover:border-navy-900/10 disabled:hover:bg-white"
                                >
                                  <CalendarDays aria-hidden className="size-3.5 shrink-0 text-brand" />
                                  {slot}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {message.role === "user" && (
                      <span
                        aria-hidden
                        className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-brand text-[10px] font-bold text-white"
                      >
                        YOU
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="flex shrink-0 animate-[inspection-pop_400ms_ease-out_both] gap-2 overflow-x-auto px-5 pb-3 sm:px-6">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    markInteracted();
                    sendPrompt(suggestion);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand/25 bg-[#FFF8F3] px-3 py-1.5 text-xs font-semibold text-brand transition hover:bg-[#FFEEDF]"
                >
                  <Sparkles aria-hidden className="size-3" />
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {messages.length === 0 && (
            <div className="shrink-0 px-5 pb-3 text-center text-xs text-navy-900/45 sm:px-7">
              Choose a prompt or type your own
            </div>
          )}
          <div className="shrink-0 border-t border-navy-900/8 px-4 pt-3 pb-4 sm:px-5 sm:pt-4">
            <div className="mb-2 inline-flex items-center gap-2">
              <span className="rounded-full bg-[#EDF7FA] px-3 py-1 text-[11px] font-semibold text-[#12396E]">
                This project
              </span>
              <button
                type="button"
                aria-label="Remove project context"
                className="grid size-6 place-items-center rounded-full text-navy-900/40 transition hover:bg-navy-900/5 hover:text-navy-900"
              >
                <span aria-hidden className="text-lg leading-none">
                  ×
                </span>
              </button>
            </div>
            <form
              onSubmit={submit}
              className={`flex items-center gap-2 rounded-full border bg-white px-3 py-2 transition focus-within:border-brand/55 focus-within:ring-2 focus-within:ring-brand/10 sm:px-4 ${autoTyping ? "border-brand/55 ring-2 ring-brand/10" : "border-navy-900/12"}`}
            >
              <label htmlFor="copilot-demo-prompt" className="sr-only">
                Message Roof Copilot / AI
              </label>
              <input
                id="copilot-demo-prompt"
                value={draft}
                onChange={(event) => {
                  markInteracted();
                  setDraft(event.target.value);
                }}
                onFocus={markInteracted}
                placeholder="Ask or describe the next step…"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-navy-950 outline-none placeholder:text-navy-900/35 sm:text-base"
              />
              <Paperclip aria-hidden className="hidden size-4 shrink-0 text-navy-900/40 sm:block" />
              <button
                type="submit"
                disabled={!draft.trim() || Boolean(stream)}
                aria-label="Send message"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-[#F7D2BC] sm:size-10"
              >
                <Send aria-hidden className="size-4" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
