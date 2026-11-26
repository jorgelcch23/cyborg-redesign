"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRightLeft, CircleDashed, GitPullRequest, ListTodo, MemoryStick, Monitor, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentAvatar, AgentBadge, HumanAvatar, StatusDot } from "@/components/ui/people";

/*
 * One task, fanned out across agents and computers, merged back.
 * Steps: 0 plan · 1 spawn · 2 run · 3 rebalance · 4 merge · 5 done
 */
const DURATIONS = [1500, 1300, 1700, 2100, 1400, 4400];
const DONE = 5;

const workers = [
  { agent: "Apex", part: "Services 1 to 4", machine: "Mac-mini-2", run: [0, 0, 42, 78] },
  { agent: "Nova", part: "Services 5 to 9", machine: "Mac-mini-1", moveTo: "NVIDIA DGX", run: [0, 0, 30, 64] },
  { agent: "Rhys", part: "Auth and sessions", machine: "Mac Ultra", run: [0, 0, 55, 86] },
  { agent: "Quinn", part: "End-to-end checks", machine: "Ana's MacBook Pro", run: [0, 0, 36, 70] },
] as const;

export function Orchestration() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const s = reduced ? DONE : step;

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(() => setStep((n) => (n + 1) % DURATIONS.length), DURATIONS[step]);
    return () => clearTimeout(id);
  }, [inView, reduced, step]);

  const fanning = s >= 1 && s <= 3;
  const merging = s >= 4;

  return (
    <div
      ref={ref}
      className="rounded-[var(--radius-frame)] border border-line bg-sand-2/70 bg-dots p-3 sm:p-5 lg:p-6"
    >
      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.95fr)_48px_minmax(0,1.2fr)_48px_minmax(0,0.9fr)] lg:gap-0">
        {/* task + orchestrator */}
        <div className="flex flex-col justify-center gap-2.5">
          <div className="rounded-xl bg-white p-3.5 shadow-card">
            <p className="flex items-center gap-1.5 font-mono text-[10.5px] text-ink-3">
              <ListTodo className="size-3" /> CYBORG-512
            </p>
            <p className="mt-1.5 text-[13.5px] leading-snug font-medium text-ink">
              Audit all 14 services before the auth migration
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-ink-3">
              <HumanAvatar name="Seb" size="xs" /> Seb assigned it to <span className="font-medium text-ink-2">Atlas</span>
            </p>
          </div>
          <div className={cn("rounded-xl bg-white p-3.5 shadow-float transition-shadow", s === 0 && "ring-2 ring-violet/30")}>
            <div className="flex items-center gap-2.5">
              <AgentAvatar name="Atlas" size="md" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                  Atlas <AgentBadge />
                </p>
                <p className="truncate text-[11.5px] text-ink-3">Orchestrating · Mac Ultra</p>
              </div>
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-sand-2 px-2.5 py-1.5 text-[11.5px] text-ink-2">
              {s === 0 ? (
                <>
                  <Sparkles className="size-3 text-violet" /> Planning the work…
                </>
              ) : s < 4 ? (
                <>
                  <CircleDashed className="size-3 animate-spin text-ink-3 [animation-duration:2.4s]" /> 4 parts, 4 agents, 4 computers
                </>
              ) : (
                <>
                  <ArrowRightLeft className="size-3 text-green" /> Merging results
                </>
              )}
            </p>
          </div>
        </div>

        <Wires dir="out" active={fanning} done={s >= 4} />
        <div className="flex justify-center text-ink-4 lg:hidden" aria-hidden>
          <ArrowDown className="size-4" />
        </div>

        {/* workers */}
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-4">
          {workers.map((w) => {
            const moved = "moveTo" in w && s >= 3;
            const lowMem = "moveTo" in w && s === 2;
            const pct = s >= 4 ? 100 : (w.run[Math.min(s, 3)] ?? 0);
            const status = s === 0 ? "Queued" : s === 1 ? "Starting" : s >= 4 ? "Done" : "Running";
            return (
              <li
                key={w.agent}
                className={cn(
                  "flex flex-col justify-center rounded-xl bg-white px-3 py-2.5 shadow-card transition-opacity duration-500",
                  s === 0 && "opacity-45",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <AgentAvatar name={w.agent} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[12.5px] font-semibold text-ink">
                        {w.agent} <span className="font-normal text-ink-3">· {w.part}</span>
                      </p>
                      <span
                        className={cn(
                          "shrink-0 text-[10.5px] font-medium",
                          status === "Done" ? "text-green" : status === "Running" ? "text-blue" : "text-ink-4",
                        )}
                      >
                        {status}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[10.5px] text-ink-3">
                      <Monitor className="size-3 shrink-0" />
                      <span key={moved ? "b" : "a"} className={cn("truncate", moved && "animate-rise font-medium text-ink-2")}>
                        {moved ? w.moveTo : w.machine}
                      </span>
                      {lowMem ? (
                        <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded bg-amber-soft px-1 text-amber">
                          <MemoryStick className="size-2.5" /> low memory
                        </span>
                      ) : moved && s < 4 ? (
                        <span className="ml-auto shrink-0 rounded bg-blue-soft px-1 text-blue">moved · 84 GB free</span>
                      ) : null}
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-sand-3">
                      <div
                        className={cn(
                          "h-full rounded-full transition-[width] duration-[1200ms] ease-out",
                          s >= 4 ? "bg-green-data" : "bg-blue-data",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <Wires dir="in" active={s === 4} done={s >= DONE} />
        <div className="flex justify-center text-ink-4 lg:hidden" aria-hidden>
          <ArrowDown className="size-4" />
        </div>

        {/* merged result */}
        <div className="flex flex-col justify-center">
          <div
            className={cn(
              "rounded-xl bg-white p-3.5 shadow-float transition-all duration-500",
              merging ? "opacity-100" : "opacity-45",
              s === DONE && "ring-2 ring-green/25",
            )}
          >
            <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-ink-3 uppercase">
              <StatusDot tone={s === DONE ? "green" : "gray"} /> {s === DONE ? "Done in 41 min" : "Waiting on 4 parts"}
            </p>
            <div className="mt-2.5 flex gap-2">
              <AgentAvatar name="Atlas" size="sm" />
              <p className="text-[12.5px] leading-[1.45] text-ink-2">
                {s === DONE
                  ? "14 services checked. 11 are ready, 3 need changes. Fixes are in one PR."
                  : "I'll post one answer here when every part is back."}
              </p>
            </div>
            <div
              className={cn(
                "mt-2.5 flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[11.5px] transition-opacity",
                s === DONE ? "opacity-100" : "opacity-0",
              )}
            >
              <GitPullRequest className="size-3 text-green" />
              <span className="font-medium text-ink">#918</span>
              <span className="truncate text-ink-3">auth migration prep</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wires({ dir, active, done }: { dir: "out" | "in"; active: boolean; done: boolean }) {
  const ys = [12.5, 37.5, 62.5, 87.5];
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
      {ys.map((y) => {
        const d = dir === "out" ? `M0 50 C 55 50, 45 ${y}, 100 ${y}` : `M0 ${y} C 55 ${y}, 45 50, 100 50`;
        return (
          <path
            key={y}
            d={d}
            fill="none"
            vectorEffect="non-scaling-stroke"
            stroke={active ? "#1a1815" : done ? "#5fb385" : "#d6d2cc"}
            strokeWidth={active ? 1.5 : 1}
            strokeDasharray={active ? "2 4" : undefined}
            strokeLinecap="round"
            className={cn("transition-[stroke] duration-300", active && "animate-wire")}
          />
        );
      })}
    </svg>
  );
}
