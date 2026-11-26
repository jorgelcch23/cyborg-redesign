"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Cpu, HardDrive, Monitor, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { fmt, frames, rows, useTween } from "@/components/mockups/computers";
import { Face } from "./app-ui";

/*
 * v7's fleet panel, drawn like Home in the app ("Your computers and models"):
 * four stat cards (Computers, Memory free, SSD free, Workspace) on the gray
 * page, then the Computers card with its count pill, "N of 6 online" and the
 * table. Sizes and colors were read off app.cyborg7.com. Status is the dot
 * left of the name (filled when online, a ring when offline, with "Offline
 * since" under the name). Bars fill with what is used, so a disk that is
 * almost full shows a long red bar, as in the app.
 *
 * It plays the same story as v4 (Mac-mini-1 runs low, Nova moves to the DGX,
 * Theo's laptop comes and goes) through the numbers and the Agents column
 * alone; no row is ever tinted.
 */

const BAR = "bg-[#5b7be0]";
const BAR_LOW = "bg-[#e5484d]";

/** A tweened number, rounded to `digits`. */
function Num({ value, digits = 0 }: { value: number; digits?: number }) {
  return useTween(value).toFixed(digits);
}

function Bar({ used, low, faded }: { used: number; low?: boolean; faded?: boolean }) {
  return (
    <span className="block h-1 overflow-hidden rounded-full bg-black/7">
      <span
        className={cn("block h-full rounded-full transition-[width,background-color] duration-700", low ? BAR_LOW : BAR, faded && "opacity-40")}
        style={{ width: `${Math.min(100, Math.max(used * 100, 3))}%` }}
      />
    </span>
  );
}

function Stat({
  icon,
  label,
  value,
  unit,
  bar,
  sub,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  unit: string;
  bar?: number;
  sub: string;
}) {
  return (
    <div className="rounded-[12px] border border-[#e6e8ec] bg-white px-3 py-3 shadow-[0_1px_2px_rgb(17_24_39/0.04)] sm:px-[18px] sm:py-4">
      <p className="flex items-center gap-2">
        <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[#f1f2f5] text-[#5f6672]">{icon}</span>
        <span className="text-[13px] leading-[18px] font-medium text-[#5f6672]">{label}</span>
      </p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5">
        <b className="text-[22px] leading-[26px] font-bold tabular-nums sm:text-[26px]">{value}</b>
        <span className="text-[13px] leading-[18px] text-[#5f6672]">{unit}</span>
      </p>
      {bar === undefined ? null : (
        <span className="mt-2.5 block">
          <Bar used={bar} />
        </span>
      )}
      <p className="mt-2 text-[12px] leading-[18px] text-[#5f6672]">{sub}</p>
    </div>
  );
}

/** A cell's number over its bar; red once less than 15% is free. */
function Meter({ free, total, online }: { free: number; total: number; online: boolean }) {
  const v = useTween(free);
  const low = online && v / total < 0.15;
  return (
    <div className="w-full max-w-[190px]">
      <span className={cn("text-[13px] leading-[18px] font-medium tabular-nums", !online ? "text-[#9ca3af]" : low ? "text-[#c8262c]" : "text-[#111827]")}>
        {fmt(Math.round(v))}
      </span>
      <span className="mt-1 block">
        <Bar used={1 - v / total} low={low} faded={!online} />
      </span>
    </div>
  );
}

/** The app's presence dot: filled green online, an empty ring offline. */
function Dot({ on, live }: { on: boolean; live: boolean }) {
  return (
    <span
      key={live ? String(on) : undefined}
      className={cn(
        "mt-[5.5px] size-[7px] shrink-0 rounded-full",
        on ? "bg-[#065f46]" : "border border-[#5f6672]",
        live && "animate-pop",
      )}
    >
      <span className="sr-only">{on ? "Online" : "Offline"}</span>
    </span>
  );
}

export function FleetPanelV7() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const run = visible && !reduced;
  const [step, setStep] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!run) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % frames.length), frames[step]!.hold);
    return () => clearTimeout(id);
  }, [run, step]);

  const f = frames[step]!;

  // the stat cards count what the online computers have, as the app does
  const online = rows.filter((_, i) => f.online[i]);
  const up = online.length;
  const memFree = rows.reduce((sum, _, i) => sum + (f.online[i] ? f.mem[i]! : 0), 0);
  const memTotal = online.reduce((sum, r) => sum + r.mem[1], 0);
  const ssdFree = online.reduce((sum, r) => sum + r.ssd[0], 0) / 1000;
  const ssdTotal = online.reduce((sum, r) => sum + r.ssd[1], 0) / 1000;

  // fly the moving agent's face from its old row to the end of its new one
  useLayoutEffect(() => {
    const g = ghost.current;
    const box = wrap.current;
    if (!g || !box) return;
    const fly = f.fly;
    const src = fly && box.querySelector<HTMLElement>(`[data-agent="${fly.from}/${fly.name}"]`);
    const dst = fly && box.querySelector<HTMLElement>(`[data-agents="${fly.to}"] > :last-child`);
    if (!src || !dst || !src.offsetWidth || !dst.offsetWidth) {
      g.style.visibility = "hidden";
      return;
    }
    const b = box.getBoundingClientRect();
    const s = src.getBoundingClientRect();
    const d = dst.getBoundingClientRect();
    g.style.transition = "none";
    g.style.transform = `translate(${s.left - b.left}px, ${s.top - b.top}px)`;
    g.style.visibility = "visible";
    void g.offsetWidth;
    g.style.transition = "";
    // -space-x-1: the next face tucks 4px under the last one
    g.style.transform = `translate(${d.right - b.left - 4}px, ${d.top - b.top}px)`;
  }, [f]);

  const icon = "size-[13px]";

  return (
    <div
      ref={ref}
      className="rounded-[16px] border border-[#e6e8ec] bg-[#f7f8fa] p-3 font-sans text-[#111827] shadow-[0_24px_60px_-34px_rgb(0_0_0/0.28)] sm:p-6"
    >
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Stat
          icon={<Monitor className={icon} strokeWidth={1.8} />}
          label="Computers"
          value={<Num value={up} />}
          unit={`of ${rows.length} online`}
          sub={up === rows.length ? "All online" : `${rows.length - up} offline`}
        />
        <Stat
          icon={<Cpu className={icon} strokeWidth={1.8} />}
          label="Memory free"
          value={<Num value={memFree} />}
          unit={`GB of ${memTotal} GB`}
          bar={1 - memFree / memTotal}
          sub="on online computers"
        />
        <Stat
          icon={<HardDrive className={icon} strokeWidth={1.8} />}
          label="SSD free"
          value={<Num value={ssdFree} digits={1} />}
          unit={`TB of ${ssdTotal.toFixed(1)} TB`}
          bar={1 - ssdFree / ssdTotal}
          sub="on online computers"
        />
        <Stat
          icon={<Users className={icon} strokeWidth={1.8} />}
          label="Workspace"
          value="38"
          unit="agents"
          sub="35 live · 6 people"
        />
      </div>

      <div className="mt-4 rounded-[12px] border border-[#e6e8ec] bg-white px-4 pt-4 pb-1 shadow-[0_1px_2px_rgb(17_24_39/0.04)] sm:mt-6 sm:px-6 sm:pt-5 sm:pb-2">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#f1f2f5] text-[#5f6672]">
            <Monitor className="size-[15px]" strokeWidth={1.8} />
          </span>
          <span className="text-[15px] font-medium">Computers</span>
          <span className="inline-grid h-5 min-w-[21px] place-items-center rounded-full bg-[#f1f2f5] px-1.5 text-[11px] font-medium text-[#5f6672]">
            {rows.length}
          </span>
          <span className="ml-auto text-[13px] text-[#5f6672] tabular-nums">
            <Num value={up} /> of {rows.length} online
          </span>
        </div>

        <div ref={wrap} className="relative mt-3">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[12px] leading-[18px] font-medium whitespace-nowrap text-[#5f6672]">
                <th className="py-2 pr-3 font-medium">Computer</th>
                <th className="py-2 pr-3 font-medium">Memory free</th>
                <th className="hidden py-2 pr-3 font-medium md:table-cell">SSD free</th>
                <th className="hidden py-2 font-medium lg:table-cell">Agents</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const on = f.online[i]!;
                const agents = f.agents[i]!;
                return (
                  <tr key={r.name} className="border-t border-[#eeeff1]">
                    <td className="py-2 pr-3">
                      <div className="flex items-start gap-2">
                        <Dot on={on} live={run} />
                        <div className="min-w-0 leading-[18px]">
                          <p className={cn("text-[13px] font-semibold", on ? "text-[#111827]" : "text-[#5f6672]")}>{r.name}</p>
                          <p className="flex flex-wrap items-center gap-x-1 text-[12px] text-[#5f6672]">
                            {r.owner ? (
                              <>
                                <Face name={r.owner} size={14} className={cn(!on && "opacity-60 grayscale")} />
                                <span className="whitespace-nowrap">{r.owner}&apos;s laptop</span>
                              </>
                            ) : (
                              "Always on"
                            )}
                            {on ? null : <span className={cn("whitespace-nowrap", run && "animate-rise")}>· Offline since 9:41 AM</span>}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="w-[38%] min-w-[96px] py-2 pr-3 sm:w-auto">
                      <Meter free={f.mem[i]!} total={r.mem[1]} online={on} />
                    </td>
                    <td className="hidden py-2 pr-3 md:table-cell">
                      <Meter free={r.ssd[0]} total={r.ssd[1]} online={on} />
                    </td>
                    <td className="hidden py-2 lg:table-cell">
                      {agents.length ? (
                        <span data-agents={i} className="flex -space-x-1">
                          {agents.map((a) => (
                            <span
                              key={a}
                              data-agent={`${i}/${a}`}
                              className={cn(
                                "flex rounded-full ring-2 ring-white",
                                f.fly?.from === i && f.fly.name === a && "opacity-0",
                                f.pop === `${i}/${a}` && "animate-pop",
                                f.out === `${i}/${a}` && "animate-pop-out",
                              )}
                            >
                              <Face name={a} size={22} />
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="text-[12px] text-[#9ca3af]">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <span
            ref={ghost}
            aria-hidden
            className="pointer-events-none invisible absolute top-0 left-0 z-10 flex rounded-full shadow-[0_6px_14px_-4px_rgb(0_0_0/0.35)] ring-2 ring-white transition-transform duration-[900ms] ease-[cubic-bezier(0.5,0,0.2,1)]"
          >
            {f.fly ? <Face name={f.fly.name} size={22} /> : null}
          </span>
        </div>
      </div>
    </div>
  );
}
