"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { heroStages, useHeroStage } from "@/components/landing/v3/hero-stage";

const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300";

/**
 * Hero visual: Roof Copilot walking one job through the RoofX lifecycle.
 * Each stage types a prompt, "thinks", answers with context and completes an action.
 */
export function HeroCopilotFlow() {
  const ctx = useHeroStage();
  const stage = ctx?.stage ?? 0;
  const step = ctx?.step ?? 3;
  const animated = ctx?.animated ?? false;
  const current = heroStages[stage];
  const rootRef = useRef<HTMLDivElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const setPaused = ctx?.setPaused;

  // Pause while hovered (so people can read) or scrolled out of view.
  useEffect(() => {
    setPaused?.(hovered || offscreen);
  }, [hovered, offscreen, setPaused]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOffscreen(!entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Type the prompt into the input bar without re-rendering per character.
  useEffect(() => {
    if (!animated || step !== 0 || !typedRef.current) return;
    const node = typedRef.current;
    const text = current.prompt;
    const duration = 950;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const count = Math.min(
        text.length,
        Math.round(((now - started) / duration) * text.length),
      );
      node.textContent = text.slice(0, count);
      if (count < text.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animated, step, current.prompt]);

  const showPrompt = step >= 1;
  const thinking = step === 1;
  const showAnswer = step >= 2;
  const showAction = step >= 3;
  const typing = animated && step === 0;
  const progress = (stage / (heroStages.length - 1)) * 100;

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="overflow-hidden rounded-[28px] border border-white/80 bg-white/85 shadow-[0_36px_90px_-35px_rgb(0_19_56/0.38)] backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-navy-900/8 px-5 py-4 sm:px-6">
        <span className="relative shrink-0">
          <span
            aria-hidden
            className={cn(
              "absolute -inset-1 rounded-full bg-linear-to-br from-brand via-[#F0567A] to-[#7C5CFF] opacity-0 transition-opacity duration-300",
              thinking && "opacity-100 motion-safe:animate-spin [animation-duration:2.4s]",
            )}
          />
          <Image
            src="/screens/copilot-avatar.png"
            alt=""
            width={40}
            height={40}
            className="relative size-10 rounded-full bg-[#FFF5EC] object-contain ring-2 ring-white"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-bold text-navy-950">
            Roof Copilot
            <Sparkles aria-hidden className="size-3.5 fill-[#7C5CFF] text-[#7C5CFF]" />
          </p>
          <p className="mt-0.5 truncate text-xs text-navy-900/50">
            Miller residence · Full replacement
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#22A06B]">
          <span className="relative flex size-1.5">
            <span className="absolute inset-0 rounded-full bg-[#22A06B] motion-safe:animate-ping" />
            <span className="relative size-1.5 rounded-full bg-[#22A06B]" />
          </span>
          {thinking ? "Thinking" : "Live"}
        </span>
      </div>

      {/* Lifecycle rail */}
      <div className="px-4 pt-5 pb-4 sm:px-6">
        <div className="relative">
          <div
            aria-hidden
            className="absolute top-4 right-[calc(100%/14)] left-[calc(100%/14)] h-0.5 rounded-full bg-navy-900/8"
          >
            <div
              className="h-full rounded-full bg-linear-to-r from-brand to-[#F0567A] transition-[width] duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <ol className="relative grid grid-cols-7">
            {heroStages.map((item, index) => {
              const Icon = item.icon;
              const active = index === stage;
              const done = index < stage;
              return (
                <li key={item.word} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => ctx?.goTo(index)}
                    aria-current={active ? "step" : undefined}
                    aria-label={`Show ${item.label} step`}
                    className="group flex flex-col items-center gap-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <span
                      className={cn(
                        "grid size-8 place-items-center rounded-full ring-4 ring-white transition-all duration-300",
                        active
                          ? "scale-110 bg-brand text-white shadow-lg shadow-brand/30"
                          : done
                            ? "bg-[#FFE7D6] text-brand"
                            : "bg-[#F1F2F5] text-navy-900/40 group-hover:text-navy-900/70",
                      )}
                    >
                      {done ? (
                        <Check aria-hidden className="size-3.5" strokeWidth={3} />
                      ) : (
                        <Icon aria-hidden className="size-3.5" />
                      )}
                    </span>
                    <span
                      className={cn(
                        "text-[9px] font-bold transition-colors sm:text-[10px]",
                        active ? "text-navy-950" : "text-navy-900/40",
                      )}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Conversation */}
      <div className="relative h-[256px] space-y-3 overflow-hidden bg-[#FAFAF8] px-4 py-4 sm:h-[248px] sm:px-6">
        {showPrompt && (
          <div key={`q-${stage}`} className={cn("flex justify-end", enter)}>
            <p className="max-w-[80%] rounded-2xl rounded-br-md bg-navy-950 px-3.5 py-2.5 text-[13px] font-medium text-white">
              {current.prompt}
            </p>
          </div>
        )}

        {thinking && (
          <div className={cn("flex items-center gap-2", enter)}>
            <span className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 ring-1 ring-navy-900/6">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="size-1.5 rounded-full bg-brand motion-safe:animate-bounce"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
            <span className="text-[11px] font-semibold text-navy-900/40">
              Checking {current.label.toLowerCase()} records…
            </span>
          </div>
        )}

        {showAnswer && (
          <div
            key={`a-${stage}`}
            className={cn(
              "max-w-[90%] rounded-2xl rounded-bl-md bg-white p-3.5 shadow-sm ring-1 ring-navy-900/6",
              enter,
            )}
          >
            <p className="text-[13px] leading-snug text-navy-900/80">
              {current.answer}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {current.chips.map((chip, index) => (
                <span
                  key={chip}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-bold",
                    index === 0
                      ? "bg-[#FFF2E8] text-brand"
                      : "bg-[#F2F0FF] text-[#6E55E0]",
                    enter,
                  )}
                  style={{ animationDelay: `${150 + index * 120}ms` }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        )}

        {showAction && (
          <div
            key={`d-${stage}`}
            className={cn(
              "inline-flex items-center gap-2 rounded-full bg-[#EAF7F2] py-1.5 pr-3.5 pl-1.5 text-xs font-bold text-[#1C8A5B]",
              enter,
              "motion-safe:zoom-in-95",
            )}
          >
            <span className="grid size-5 place-items-center rounded-full bg-[#22A06B] text-white">
              <Check aria-hidden className="size-3" strokeWidth={3} />
            </span>
            {current.action}
          </div>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-[#FAFAF8] to-transparent"
        />
      </div>

      {/* Prompt bar */}
      <div className="border-t border-navy-900/8 px-4 py-3.5 sm:px-6">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-4 ring-1 transition-shadow duration-300",
            typing ? "ring-brand/40 shadow-[0_0_0_4px_rgb(243_112_33/0.08)]" : "ring-navy-900/10",
          )}
        >
          <span className="min-w-0 flex-1 truncate text-[13px]">
            {typing ? (
              <>
                <span ref={typedRef} className="text-navy-950" />
                <span
                  aria-hidden
                  className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-brand motion-safe:animate-pulse"
                />
              </>
            ) : (
              <span className="text-navy-900/40">Ask Roof Copilot anything…</span>
            )}
          </span>
          <span
            aria-hidden
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full text-white transition-colors duration-300",
              typing ? "bg-brand" : "bg-navy-900/15",
            )}
          >
            <ArrowUp className="size-4" />
          </span>
        </div>
      </div>
    </div>
  );
}
