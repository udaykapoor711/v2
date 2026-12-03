"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CalendarDays,
  Camera,
  FilePen,
  FileText,
  HardHat,
  UserPlus,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

export type HeroStage = {
  /** Word shown in the hero headline ("…for your ___"). */
  word: string;
  label: string;
  icon: LucideIcon;
  prompt: string;
  answer: string;
  chips: string[];
  action: string;
};

export const heroStages: HeroStage[] = [
  {
    word: "Leads",
    label: "Lead",
    icon: UserPlus,
    prompt: "Which new lead should I call first?",
    answer:
      "Miller residence came in 12 min ago: an insurance lead with storm damage, marked urgent.",
    chips: ["Insurance lead", "Est. $18.4k"],
    action: "Approved · assigned to Jake",
  },
  {
    word: "Inspections",
    label: "Inspect",
    icon: Camera,
    prompt: "Is the Miller inspection done?",
    answer:
      "Yes. Jake completed the inspection checklist this morning and uploaded 32 photos to the job.",
    chips: ["Checklist complete", "32 photos"],
    action: "Inspection record opened",
  },
  {
    word: "Proposals",
    label: "Proposal",
    icon: FileText,
    prompt: "Draft a proposal for the Miller job",
    answer:
      "Drafted from your estimate template with three quote options. Review the scope and line items before it goes out.",
    chips: ["Total $18,450", "3 quote options"],
    action: "Approved · sent for e-signature",
  },
  {
    word: "Scheduling",
    label: "Schedule",
    icon: CalendarDays,
    prompt: "When can we start the build?",
    answer:
      "Crew B is open Thursday at 7:00 AM. Want me to put the build on the calendar?",
    chips: ["Thu · 7:00 AM", "Crew B"],
    action: "Approved · build on the calendar",
  },
  {
    word: "Crews",
    label: "Crew",
    icon: HardHat,
    prompt: "Who's on the Miller build Thursday?",
    answer:
      "Crew B has four roofers assigned, and Peak Gutters has the gutter work order for the afternoon.",
    chips: ["Crew B · 4 roofers", "1 subcontractor"],
    action: "Job details opened",
  },
  {
    word: "Changes",
    label: "Change",
    icon: FilePen,
    prompt: "The homeowner wants gutter guards added",
    answer:
      "I prepared a $640 change order for the Miller job. Review it before it goes to the homeowner to sign.",
    chips: ["+$640", "Needs signature"],
    action: "Approved · sent to homeowner",
  },
  {
    word: "Payments",
    label: "Payment",
    icon: WalletCards,
    prompt: "Has the Miller deposit cleared?",
    answer:
      "Yes, the $5,535 deposit is recorded on the invoice. $12,915 is due when the job is complete.",
    chips: ["Deposit paid", "Balance $12,915"],
    action: "Invoice opened",
  },
];

/** 0 typing prompt · 1 thinking · 2 answer · 3 action done */
export type HeroStep = 0 | 1 | 2 | 3;
const STEP_MS: Record<HeroStep, number> = { 0: 1300, 1: 900, 2: 1100, 3: 2200 };

type HeroStageValue = {
  stage: number;
  step: HeroStep;
  animated: boolean;
  goTo: (stage: number) => void;
  setPaused: (paused: boolean) => void;
};

const HeroStageContext = createContext<HeroStageValue | null>(null);

export function useHeroStage() {
  return useContext(HeroStageContext);
}

/**
 * Drives the hero's Copilot timeline and shares the active stage with the
 * headline word, so the copy and the animation always talk about the same thing.
 */
export function HeroStageProvider({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState(0);
  // Render fully revealed for the server / no-JS / reduced motion.
  const [step, setStep] = useState<HeroStep>(3);
  const [animated, setAnimated] = useState(false);
  const [paused, setPaused] = useState(false);

  // Start once the intro loader has left, unless the user prefers reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const loaderActive = () =>
      document.querySelector('.page-loader[data-phase="loading"]') !== null;
    const start = () => {
      setStep(0);
      setAnimated(true);
    };
    if (!loaderActive()) {
      start();
      return;
    }
    const poll = window.setInterval(() => {
      if (loaderActive()) return;
      window.clearInterval(poll);
      start();
    }, 120);
    return () => window.clearInterval(poll);
  }, []);

  useEffect(() => {
    if (!animated || paused) return;
    const timer = window.setTimeout(() => {
      if (step < 3) {
        setStep((step + 1) as HeroStep);
      } else {
        setStage((current) => (current + 1) % heroStages.length);
        setStep(0);
      }
    }, STEP_MS[step]);
    return () => window.clearTimeout(timer);
  }, [animated, paused, stage, step]);

  const goTo = useCallback(
    (next: number) => {
      setStage(next);
      setStep(animated ? 0 : 3);
    },
    [animated],
  );

  const value = useMemo(
    () => ({ stage, step, animated, goTo, setPaused }),
    [stage, step, animated, goTo],
  );

  return (
    <HeroStageContext.Provider value={value}>
      {children}
    </HeroStageContext.Provider>
  );
}
