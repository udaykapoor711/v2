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
  FileText,
  GraduationCap,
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
      "Miller residence came in 12 min ago with storm damage on an insurance claim. Best odds to close today.",
    chips: ["Website form", "Est. $18.4k"],
    action: "Assigned to Jake · call booked",
  },
  {
    word: "Inspections",
    label: "Inspect",
    icon: Camera,
    prompt: "Summarize the Miller roof inspection",
    answer:
      "32 photos reviewed. Hail damage on two slopes and three lifted shingles near the ridge.",
    chips: ["28 squares", "6/12 pitch"],
    action: "Inspection report ready",
  },
  {
    word: "Proposals",
    label: "Proposal",
    icon: FileText,
    prompt: "Draft a proposal for the Miller job",
    answer:
      "Full replacement with GAF Timberline HDZ in Charcoal, including tear-off and new underlayment.",
    chips: ["Total $18,450", "Good · Better · Best"],
    action: "Sent for e-signature",
  },
  {
    word: "Scheduling",
    label: "Schedule",
    icon: CalendarDays,
    prompt: "When can we start the build?",
    answer:
      "Thursday at 7:00 AM works. The forecast is clear and materials arrive Wednesday afternoon.",
    chips: ["Thu · 7:00 AM", "0% rain"],
    action: "Build booked on the calendar",
  },
  {
    word: "Crews",
    label: "Crew",
    icon: HardHat,
    prompt: "Who's free to run the Miller build?",
    answer:
      "Crew B has four roofers open Thursday. I added the gutter subcontractor for the afternoon.",
    chips: ["Crew B · 4 roofers", "1 subcontractor"],
    action: "Crew notified",
  },
  {
    word: "Training",
    label: "Training",
    icon: GraduationCap,
    prompt: "Is our new hire ready for the site?",
    answer:
      "Alex finished Safety 101 and Steep-slope basics. One module is left before Thursday.",
    chips: ["2 of 3 modules", "Quiz 94%"],
    action: "Final module assigned",
  },
  {
    word: "Payments",
    label: "Payment",
    icon: WalletCards,
    prompt: "Has the Miller deposit cleared?",
    answer:
      "Yes, the $5,535 deposit was received. The final invoice goes out when the job is completed.",
    chips: ["Deposit paid", "Balance $12,915"],
    action: "Invoice updated",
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
