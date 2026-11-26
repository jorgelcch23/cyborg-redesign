import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Tone = "green" | "amber" | "blue" | "violet" | "red" | "teal" | "neutral";

const tones: Record<Tone, string> = {
  green: "text-green bg-green-soft ring-green/20",
  amber: "text-amber bg-amber-soft ring-amber/20",
  blue: "text-blue bg-blue-soft ring-blue/20",
  violet: "text-violet bg-violet-soft ring-violet/20",
  red: "text-red bg-red-soft ring-red/20",
  teal: "text-teal bg-teal-soft ring-teal/20",
  neutral: "text-ink-2 bg-sand-2 ring-line-2",
};

export function Tag({ tone = "neutral", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-full px-2.5 text-[13px] leading-5 font-medium tracking-[-0.005em] ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small square icon chip used next to feature titles. */
export function IconChip({ tone = "neutral", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid size-7 shrink-0 place-items-center rounded-lg ring-1 ring-inset [&_svg]:size-3.5",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
