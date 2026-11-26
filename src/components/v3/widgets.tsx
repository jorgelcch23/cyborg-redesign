"use client";

import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { useStep } from "../v2/use-step";

/* ------------------------------------------------------------------ */
/* AI plans                                                             */
/* ------------------------------------------------------------------ */

const plans = [
  ["Claude Max · Ana", 90],
  ["Claude Max · Theo", 60],
  ["Codex Pro · Team", 48],
  ["Gemini · Maya", 64],
] as const;

export function PlansWidget() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <p className="text-[14px] font-medium text-ink">Your AI plans</p>
      <ul className="mt-4 space-y-3.5">
        {plans.map(([name, pct], i) => (
          <li key={name}>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-ink-2">{name}</span>
              <span className="text-ink tabular">{pct}%</span>
            </div>
            <span className="mt-1.5 block h-[10px] overflow-hidden rounded-full bg-[#ececeb]" aria-hidden>
              <span
                className="block h-full rounded-full bg-[#2a2a2a] transition-[width] duration-[1100ms] ease-out motion-reduce:transition-none"
                style={{ width: inView ? `${pct}%` : "0%", transitionDelay: `${i * 110}ms` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Schedules                                                            */
/* ------------------------------------------------------------------ */

const week = ["S", "M", "T", "W", "T", "F", "S"];
const runs = "M0,46 L24,40 L48,44 L72,22 L96,30 L120,16 L144,26 L168,12 L192,20 L216,8 L240,18";
const people = "M0,52 L24,50 L48,38 L72,46 L96,52 L120,44 L144,50 L168,52 L192,42 L216,50 L240,52";

export function ScheduleWidget({ className }: { className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("flex flex-col justify-between rounded-[12px] bg-white p-4 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.25)]", className)}
    >
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-medium text-ink">Scheduled runs</span>
        <span className="flex items-center gap-3 text-ink-4">
          <span className="flex items-center gap-1.5">
            <span className="h-[2px] w-3 rounded-full bg-[#2fa866]" />
            Agents
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-[2px] w-3 rounded-full bg-[#cfcfcf]" />
            People
          </span>
        </span>
      </div>
      <svg viewBox="0 0 240 60" className="h-[60px] w-full" aria-hidden>
        <path d={people} fill="none" stroke="#cfcfcf" strokeWidth="1.5" strokeLinejoin="round" />
        <path
          d={runs}
          fill="none"
          stroke="#2fa866"
          strokeWidth="1.8"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          className="transition-[stroke-dashoffset] duration-[1600ms] ease-out motion-reduce:transition-none"
          style={{ strokeDashoffset: inView ? 0 : 1 }}
        />
        <circle
          cx="216"
          cy="8"
          r="3"
          fill="#2fa866"
          className={cn("transition-opacity delay-[1400ms] duration-300", inView ? "opacity-100" : "opacity-0")}
        />
      </svg>
      <div className="flex justify-between">
        {week.map((d, i) => (
          <span
            key={i}
            className={cn(
              "grid size-7 place-items-center rounded-full text-[11px] font-medium",
              i === 3 ? "bg-[#111] text-white" : "bg-[#efefee] text-ink-2",
            )}
          >
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {[
          ["24/7", "Machines on duty"],
          ["0%", "Token markup"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-[8px] bg-[#f4f4f3] px-3 py-4 text-center">
            <p className="text-[26px] leading-none font-medium tracking-[-0.03em] text-ink">{v}</p>
            <p className="mt-2 text-[11.5px] text-ink-3">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Permissions                                                          */
/* ------------------------------------------------------------------ */

const rules = [
  ["Read the codebase", "Allowed"],
  ["Run the test suite", "Allowed"],
  ["Merge to main", "ask"],
  ["Deploy to production", "Owner only"],
  ["Audit trail", "Recording"],
] as const;

export function RulesWidget() {
  // 0: the merge waits on a person · 1: approved
  const [ref, step] = useStep(2, (s) => (s === 0 ? 2800 : 2400));
  return (
    <div ref={ref}>
      <ul className="space-y-2">
        {rules.map(([label, state]) => {
          const ask = state === "ask";
          return (
            <li
              key={label}
              className={cn(
                "flex h-10 items-center gap-2.5 rounded-[9px] px-3 text-[13px]",
                ask ? "bg-white ring-[1.5px] ring-ink" : "bg-[#f4f4f3]",
              )}
            >
              <span className={cn("size-[5px] rounded-full", ask ? "bg-ink" : "bg-ink-4")} />
              <span className="text-ink-2">{label}</span>
              <span
                key={ask ? step : "s"}
                className={cn(
                  "ml-auto",
                  ask ? "animate-fade-up font-medium" : "text-ink-3",
                  ask && (step === 0 ? "text-[#b4690e]" : "text-[#1f7a45]"),
                )}
              >
                {ask ? (step === 0 ? "Waiting for Ana" : "Approved") : state}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
