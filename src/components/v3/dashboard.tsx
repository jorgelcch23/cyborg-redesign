"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Bot, Cloud, Download, Monitor, Server, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView } from "@/lib/use-in-view";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";

/* ------------------------------------------------------------------ */
/* Sessions chart                                                       */
/* ------------------------------------------------------------------ */

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const track = [70, 88, 72, 96, 76, 58, 72];
const value = [36, 52, 34, 80, 50, 30, 38];
const tint = ["#b3b5f8", "#bccffb", "#d6d7fb", "#86e07a", "#b1a9f5", "#f59a3c", "#c9d4fb"];
const PEAK = 3;

export function SessionsCard() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px" });

  return (
    <div ref={ref} className="p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] text-ink-3">Agent sessions this week</p>
          <p className="mt-1.5 flex items-baseline gap-2">
            <span className="text-[32px] leading-none font-medium tracking-[-0.035em] text-ink tabular">1,284</span>
            <span className="rounded-full bg-[#e7f6ea] px-1.5 py-0.5 text-[11px] font-medium text-[#1f7a45]">+18%</span>
          </p>
        </div>
        <IconButton>
          <Download />
        </IconButton>
      </div>

      <div className="mt-7 flex gap-2">
        {/* y axis */}
        <div className="flex h-[176px] flex-col justify-between text-[10px] leading-none text-ink-4 tabular" aria-hidden>
          {["300", "200", "100", "0"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[176px] flex-col justify-between" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="border-t border-dashed border-black/[0.09]" />
            ))}
          </div>
          <ol className="relative flex h-[176px] items-end gap-[7px]" aria-label="Sessions per day">
            {days.map((d, i) => (
              <li key={d} className="relative flex h-full flex-1 items-end" aria-label={`${d}: ${Math.round(value[i] * 3)} sessions`}>
                <span
                  className="absolute inset-x-0 bottom-0 rounded-t-[5px] bg-[#f1f1f1] transition-[height] duration-[900ms] ease-out motion-reduce:transition-none"
                  style={{ height: inView ? `${track[i]}%` : "0%", transitionDelay: `${i * 50}ms` }}
                />
                <span
                  className="relative w-full rounded-t-[5px] transition-[height] duration-[1100ms] ease-out motion-reduce:transition-none"
                  style={{ height: inView ? `${value[i]}%` : "0%", backgroundColor: tint[i], transitionDelay: `${150 + i * 60}ms` }}
                >
                  {i === PEAK ? (
                    <span
                      className={cn(
                        "absolute bottom-full left-1/2 mb-1.5 flex -translate-x-[30%] flex-col items-start transition-opacity duration-500",
                        inView ? "opacity-100 delay-[1200ms]" : "opacity-0",
                      )}
                    >
                      <span className="rounded-full bg-[#2aa5a0] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow-[0_4px_10px_-4px_rgb(42_165_160/0.7)]">
                        {Math.round(value[i] * 3)} sessions
                      </span>
                      <span className="mt-1 ml-[18%] size-2 rounded-full bg-[#2aa5a0] ring-2 ring-white" />
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-2 flex gap-[7px] text-[10px] text-ink-4" aria-hidden>
            {days.map((d) => (
              <span key={d} className="flex-1 text-center">
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Workspace overview                                                   */
/* ------------------------------------------------------------------ */

const split = [
  { label: "Agents running", value: "6", color: "#4cb782", share: 40, icon: Bot },
  { label: "People online", value: "4", color: "#8b6cf0", share: 22, icon: Users },
  { label: "Computers", value: "5", color: "#f08a3c", share: 16, icon: Monitor },
  { label: "Approvals", value: "1", color: "#5b8def", share: 22, icon: ShieldCheck },
];

const live = [
  { agent: "Apex", where: "Office Mac mini", since: "Since 9:04 AM", tile: "#9fc35f", icon: Server },
  { agent: "Juno", where: "Cloud", since: "Since 9:07 AM", tile: "#7c6bd9", icon: Cloud },
];

export function WorkspaceCard() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px" });

  return (
    <div ref={ref} className="p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <HumanAvatar name="Ana" size="md" />
          <div className="leading-tight">
            <p className="text-[12px] text-ink-4">Workspace owner</p>
            <p className="text-[14px] font-medium text-ink">Ana Ruiz</p>
          </div>
        </div>
        <span className="grid size-8 place-items-center rounded-full text-ink-2 ring-1 ring-black/15">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <p className="mt-7 text-[21px] font-medium tracking-[-0.025em] text-ink">Northwind workspace</p>

      <div className="mt-4 flex h-[10px] gap-[3px]" aria-hidden>
        {split.map((s, i) => (
          <span
            key={s.label}
            className="rounded-[3px] transition-[width] duration-[1000ms] ease-out motion-reduce:transition-none"
            style={{ width: inView ? `${s.share}%` : "0%", backgroundColor: s.color, transitionDelay: `${200 + i * 120}ms` }}
          />
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
        {split.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-[12.5px]">
            <span className="grid size-5 shrink-0 place-items-center rounded-[5px] text-white" style={{ backgroundColor: s.color }}>
              <s.icon className="size-3" strokeWidth={2.2} />
            </span>
            <dt className="whitespace-nowrap text-ink-2">{s.label}</dt>
            <dd className="ml-auto font-medium text-ink tabular">{s.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 text-[17px] font-medium tracking-[-0.02em] text-ink">Live sessions</p>
      <ul className="mt-3 space-y-2">
        {live.map((l) => (
          <li key={l.agent} className="flex items-center gap-3 rounded-[10px] bg-[#f6f6f5] p-2.5 pr-3.5">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-[8px] text-white" style={{ backgroundColor: l.tile }}>
              <l.icon className="size-[18px]" strokeWidth={1.8} />
              <AgentAvatar name={l.agent} size="xs" className="absolute -right-1.5 -bottom-1.5 ring-2 ring-[#f6f6f5]" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[13px] text-ink">
                <span className="font-medium">{l.agent}</span> on {l.where}
              </p>
              <p className="mt-0.5 text-[12px] text-[#5b6ee1]">{l.since}</p>
            </div>
            <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#2f9a58]">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-[#2f9a58]" />
              Running
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function IconButton({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden className="grid size-8 place-items-center rounded-[8px] bg-[#f3f3f2] text-ink-2 [&>svg]:size-4 [&>svg]:stroke-[1.7]">
      {children}
    </span>
  );
}
