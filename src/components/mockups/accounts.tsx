"use client";

import { useEffect, useState } from "react";
import { ArrowDownUp, RefreshCw } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { HumanAvatar } from "@/components/ui/people";
import { BrandIcon, type BrandName } from "@/components/ui/brand";

/*
 * Several AI accounts on one computer. When the active one runs out,
 * agents move to the next and keep their session.
 * Steps: 0 filling · 1 switched · 2 settle
 */
const DURATIONS = [2800, 4200, 900];

type Account = { plan: string; owner: string; icon: BrandName; usage: [number, number, number]; reset?: string; api?: string };

const accounts: Account[] = [
  { plan: "Claude Max", owner: "Seb", icon: "claude", usage: [83, 100, 100], reset: "resets 3:00 PM" },
  { plan: "Claude Max", owner: "Rodrigo", icon: "claude", usage: [38, 44, 44] },
  { plan: "Claude Pro", owner: "Ana", icon: "claude", usage: [12, 12, 12] },
  { plan: "ChatGPT Pro · Codex", owner: "Theo", icon: "codex", usage: [27, 27, 27] },
  { plan: "Anthropic API", owner: "Workspace", icon: "claude", usage: [0, 0, 0], api: "pay as you go · $4.12 today" },
];

const models: { name: string; icon: BrandName }[] = [
  { name: "Claude", icon: "claude" },
  { name: "Codex", icon: "codex" },
  { name: "Gemini", icon: "gemini" },
  { name: "Grok", icon: "grok" },
  { name: "Qwen, local", icon: "qwen" },
];

export function AccountPool() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const s = reduced ? 1 : step;

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(() => setStep((n) => (n + 1) % DURATIONS.length), DURATIONS[step]);
    return () => clearTimeout(id);
  }, [inView, reduced, step]);

  // during the first fill, animate from a lower start so the bar visibly climbs
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [inView]);

  const active = s >= 1 ? 1 : 0;

  return (
    <div ref={ref} className="rounded-[var(--radius-frame)] border border-line bg-sand-2/70 bg-dots p-3 sm:p-5">
      <div className="rounded-xl bg-white shadow-card">
        <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div>
            <p className="text-[14px] font-semibold text-ink">AI accounts on Mac Ultra</p>
            <p className="text-[12px] text-ink-3">How much of each plan is left</p>
          </div>
          <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 text-[12px] font-medium text-ink-2">
            <RefreshCw className="size-3" /> Refresh
          </span>
        </div>

        <ol className="divide-y divide-line">
          {accounts.map((a, i) => {
            const u = mounted ? a.usage[Math.min(s, 2)] : Math.max(a.usage[0] - 20, 0);
            const full = u >= 100;
            const isActive = i === active;
            return (
              <li key={`${a.plan}-${a.owner}`} className={cn("px-4 py-3 transition-colors duration-500", isActive && "bg-sand")}>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[10.5px] text-ink-4 tabular">{i + 1}</span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sand-2">
                    <BrandIcon name={a.icon} size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 truncate text-[13px] font-medium text-ink">
                      {a.plan}
                      {isActive ? (
                        <span className="inline-flex h-[18px] items-center gap-1 rounded-full bg-ink px-1.5 text-[10px] font-medium text-white">
                          In use · 6 agents
                        </span>
                      ) : null}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-ink-3">
                      {a.owner === "Workspace" ? null : <HumanAvatar name={a.owner} size="xs" />}
                      {a.owner}
                      {a.api ? ` · ${a.api}` : ""}
                    </p>
                  </div>
                  {a.api ? null : (
                    <span className={cn("shrink-0 text-right text-[11.5px] tabular", full ? "font-medium text-red" : "text-ink-2")}>
                      {full ? "Limit reached" : `${100 - u}% left`}
                      {full && a.reset ? <span className="block text-[10.5px] font-normal text-ink-3">{a.reset}</span> : null}
                    </span>
                  )}
                </div>
                {a.api ? null : (
                  <div className="mt-2 ml-[54px] h-1 overflow-hidden rounded-full bg-sand-3">
                    <div
                      className={cn(
                        "h-full rounded-full transition-[width,background-color] ease-out",
                        s === 0 ? "duration-[2400ms]" : "duration-700",
                        full ? "bg-[#d0533f]" : u > 75 ? "bg-[#d99a3e]" : "bg-blue-data",
                      )}
                      style={{ width: `${u}%` }}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* switch notice */}
      <div
        aria-live="polite"
        className={cn(
          "mt-2.5 flex items-start gap-2.5 rounded-xl bg-ink px-3.5 py-3 text-[12.5px] leading-[1.45] text-white/85 shadow-float transition-all duration-500",
          s === 1 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0",
        )}
      >
        <ArrowDownUp className="mt-0.5 size-3.5 shrink-0 text-[#9cc5ee]" />
        <p>
          <span className="font-medium text-white">Seb&apos;s Claude Max hit its limit.</span> 6 agents moved to
          Rodrigo&apos;s account. Sessions, memory and owners kept.
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-3">
        <span className="mr-1">Any model, per agent:</span>
        {models.map((m) => (
          <span key={m.name} className="inline-flex h-6 items-center gap-1.5 rounded-full bg-white px-2 font-medium text-ink-2 shadow-card">
            <BrandIcon name={m.icon} size={12} /> {m.name}
          </span>
        ))}
      </div>
    </div>
  );
}
