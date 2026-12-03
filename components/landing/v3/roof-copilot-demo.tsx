"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import {
  Bot,
  CalendarDays,
  Clock3,
  FileText,
  Paperclip,
  Plus,
  ReceiptText,
  Search,
  Send,
} from "lucide-react";

type Message = { id: number; role: "user" | "copilot"; text: string };
type Prompt = {
  title: string;
  detail: string;
  icon: typeof Search;
  prompt: string;
  color: string;
};

const prompts: Prompt[] = [
  {
    title: "Find a lead",
    detail: "Search and view leads",
    icon: Search,
    prompt: "Find a lead",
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

function answerFor(prompt: string) {
  const normalized = prompt.toLowerCase();
  if (normalized.includes("invoice") || normalized.includes("billing"))
    return "I can help you review invoice status. Which customer, project, or invoice number should I look up?";
  if (normalized.includes("lead") || normalized.includes("follow"))
    return "Which lead would you like me to find? Share their name, phone number, email, or lead number and I can help locate the record.";
  if (
    normalized.includes("schedule") ||
    normalized.includes("visit") ||
    normalized.includes("appointment")
  )
    return "I can help with a visit. Which project is it for, and what day or time should I check?";
  if (normalized.includes("proposal"))
    return "I can help you get a proposal started. Which project should it be for, and what scope of work would you like to include?";
  if (normalized.includes("project") || normalized.includes("next"))
    return "I can help review the project and its next steps. Which project name or number should I look up?";
  return "I can help with leads, projects, appointments, proposals, and invoices. Tell me which record or task you have in mind and we can take it from there.";
}

export function RoofCopilotDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [view, setView] = useState<"chat" | "history">("chat");
  const [stream, setStream] = useState<{
    id: number;
    fullText: string;
    index: number;
  } | null>(null);
  const nextMessageId = useRef(0);
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stream) return;
    if (stream.index >= stream.fullText.length) {
      setStream(null);
      return;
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
    }, 18);
    return () => window.clearTimeout(timer);
  }, [stream]);

  useEffect(() => {
    // Scroll only the chat panel — scrollIntoView would also scroll the page.
    const container = conversationRef.current;
    if (!container || messages.length === 0) return;
    container.scrollTop = container.scrollHeight;
  }, [messages]);

  function sendPrompt(prompt: string) {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt || stream) return;
    const userId = nextMessageId.current++;
    const replyId = nextMessageId.current++;
    const response = answerFor(trimmedPrompt);
    setMessages((current) => [
      ...current,
      { id: userId, role: "user", text: trimmedPrompt },
      { id: replyId, role: "copilot", text: "" },
    ]);
    setStream({ id: replyId, fullText: response, index: 0 });
    setDraft("");
    setView("chat");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendPrompt(draft);
  }

  function startNewChat() {
    setMessages([]);
    setDraft("");
    setStream(null);
    setView("chat");
  }

  return (
    <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[28px] border border-navy-900/10 bg-white shadow-[0_32px_80px_-38px_rgb(0_19_56/0.35)] sm:h-[600px]">
      <div className="flex shrink-0 items-center justify-between gap-3 bg-navy-950 px-4 py-4 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src="/screens/copilot-avatar.png"
            alt=""
            width={48}
            height={48}
            className="size-10 shrink-0 rounded-full bg-white/10 object-contain"
          />
          <div className="min-w-0">
            <p className="font-bold leading-tight">Roof Copilot / AI</p>
            <p className="mt-1 text-xs text-white/60">
              Ask. Review. Get it done.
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
          <span
            aria-hidden
            className="mx-1 hidden h-7 w-px bg-white/30 sm:block"
          />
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
            Your conversations stay in your RoofX workspace.
          </p>
        </div>
      ) : (
        <>
          <div
            ref={conversationRef}
            aria-live="polite"
            className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5 sm:p-7"
          >
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col justify-center">
                <h3 className="mb-5 text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
                  What can I help you with?
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {prompts.map(
                    ({ title, detail, icon: Icon, prompt, color }) => (
                      <button
                        key={title}
                        type="button"
                        onClick={() => sendPrompt(prompt)}
                        className="flex min-h-[82px] items-center gap-3 rounded-2xl border border-navy-900/10 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-4"
                      >
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-xl ${color}`}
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
                    ),
                  )}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex shrink-0 items-start gap-2.5 ${message.role === "user" ? "justify-end" : "justify-start"}`}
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
                  <p
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "bg-[#EDF7FA] text-navy-950" : "bg-[#F7F8FA] text-navy-900/80"}`}
                  >
                    {message.text}
                    {message.role === "copilot" &&
                      stream?.id === message.id && (
                        <span
                          aria-hidden
                          className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-brand align-middle"
                        />
                      )}
                  </p>
                  {message.role === "user" && (
                    <span
                      aria-hidden
                      className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-brand text-[10px] font-bold text-white"
                    >
                      YOU
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
          {messages.length === 0 && (
            <div className="shrink-0 px-5 pb-3 text-center text-xs text-navy-900/45 sm:px-7">
              Choose a prompt to start a conversation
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
              className="flex items-center gap-2 rounded-full border border-navy-900/12 bg-white px-3 py-2 focus-within:border-brand/55 focus-within:ring-2 focus-within:ring-brand/10 sm:px-4"
            >
              <label htmlFor="copilot-demo-prompt" className="sr-only">
                Message Roof Copilot / AI
              </label>
              <input
                id="copilot-demo-prompt"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask or describe the next step…"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-navy-950 outline-none placeholder:text-navy-900/35 sm:text-base"
              />
              <Paperclip
                aria-hidden
                className="hidden size-4 shrink-0 text-navy-900/40 sm:block"
              />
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
