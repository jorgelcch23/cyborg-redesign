"use client";

import { Check, LoaderCircle, Repeat } from "lucide-react";
import { cn } from "@/lib/cn";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { AgentAvatar } from "@/components/ui/people";
import { Win } from "../ui";
import { useStep } from "../use-step";

type Row = { icon: BrandName; name: string; plan: string };
const rows: Row[] = [
  { icon: "claude", name: "Claude", plan: "Max · Ana" },
  { icon: "claude", name: "Claude", plan: "Max · Theo" },
  { icon: "codex", name: "Codex", plan: "Pro · Team" },
];

const work = ["Read billing/export, 14 files", "Wrote 6 tests for the CSV export", "Fixing rounding in invoice totals"];

/*
 * 0 Ana's plan in use, filling · 1 limit reached, Iris fails over to
 * Theo's · 2 hold on the switched state, the task she was on finishes.
 */
export function AccountsFigure() {
  const [ref, step] = useStep(3, (s) => (s === 0 ? 2600 : s === 1 ? 2400 : 3600));
  const switched = step >= 1;
  const usage = [switched ? 100 : 86, switched ? 34 : 31, 8];

  return (
    // stacked and centred; the session tucks 12px under the list, so the overlap never depends on either height
    <div ref={ref} className="flex flex-col gap-3 p-4 sm:h-full sm:justify-center sm:gap-0 sm:px-[5%] sm:py-0">
      <Win title="AI accounts · Office Mac mini" className="sm:w-[78%]" bodyClassName="p-1.5">
        <ol className="space-y-1">
          {rows.map((r, i) => {
            const active = switched ? i === 1 : i === 0;
            const capped = switched && i === 0;
            return (
              <li
                key={r.plan}
                className={cn(
                  "flex items-center gap-2.5 rounded-[7px] px-2 py-2 transition-colors duration-500",
                  active && "bg-fog",
                )}
              >
                <span className="w-3 text-center font-mono text-[10.5px] text-ink-4">{i + 1}</span>
                <span className="grid size-7 shrink-0 place-items-center rounded-[7px] bg-white ring-1 ring-black/6">
                  <BrandIcon name={r.icon} size={14} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-medium text-ink">
                    {r.name} <span className="font-normal text-ink-3">{r.plan}</span>
                  </p>
                  <span className="mt-1 block h-1 overflow-hidden rounded-full bg-black/6" aria-hidden>
                    <span
                      className={cn(
                        "block h-full rounded-full transition-[width] duration-[1600ms] ease-out",
                        capped ? "bg-[#c2412f]" : active ? "bg-ink" : "bg-ink-5",
                      )}
                      style={{ width: `${usage[i]}%` }}
                    />
                  </span>
                </div>
                <span
                  className={cn(
                    "shrink-0 text-right text-[11px] whitespace-nowrap sm:w-[112px]",
                    capped ? "text-[#b03a2a]" : active ? "font-medium text-[#1f7a45]" : "text-ink-4",
                  )}
                >
                  {capped ? (
                    <>
                      Limit hit<span className="hidden sm:inline"> · resets 4 pm</span>
                    </>
                  ) : active ? (
                    "In use"
                  ) : i === 2 ? (
                    "Next"
                  ) : (
                    "Standby"
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </Win>

      {/* Iris's session, always on screen: the work carries on across the switch */}
      <Win
        title={
          <>
            <AgentAvatar name="Iris" size="xs" />
            <span className="text-mention">Iris</span>
            <span className="font-normal text-ink-4">· invoice-export</span>
          </>
        }
        dots={false}
        action={
          <span className="flex items-center gap-1 text-[11px] text-[#1f7a45]">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-[#2f9a58]" /> Live
          </span>
        }
        className="relative z-10 sm:-mt-3 sm:ml-auto sm:w-[62%] sm:min-w-[320px]"
        bodyClassName="p-0"
      >
        <ul className="space-y-1.5 px-3.5 py-3">
          {work.map((w, i) => {
            const done = i < 2 || step >= 2;
            return (
              <li key={w} className="flex items-center gap-2 text-[12px] text-ink-2">
                <span
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full",
                    done ? "bg-[#1f9d55] text-white" : "text-ink-4",
                  )}
                >
                  {done ? (
                    <Check className="size-2.5" strokeWidth={3} />
                  ) : (
                    <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
                  )}
                </span>
                <span className={cn("truncate", done ? "text-ink-3" : "text-ink")}>
                  {i === 2 && done ? "Fixed rounding in invoice totals" : w}
                </span>
              </li>
            );
          })}
        </ul>
        {/* the account line: two lines in both states, so the window never resizes */}
        <div
          className={cn(
            "flex items-center gap-2.5 border-t px-3.5 py-2.5 transition-colors duration-500",
            switched ? "border-[#ecdcc0] bg-[#fbf5e9]" : "border-hair bg-fog/60",
          )}
        >
          <span
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-[6px] transition-colors duration-500",
              switched ? "bg-[#141414] text-white" : "bg-white ring-1 ring-black/6",
            )}
          >
            {switched ? <Repeat className="size-3" /> : <BrandIcon name="claude" size={12} />}
          </span>
          <p key={switched ? "on" : "off"} className="min-w-0 animate-fade-up text-[11.5px] leading-[1.4]">
            {switched ? (
              <>
                <span className="block truncate font-medium text-ink">Switched to Claude Max · Theo</span>
                <span className="block truncate text-ink-3">Same session, same memory, same owner.</span>
              </>
            ) : (
              <>
                <span className="block truncate font-medium text-ink">On Claude Max · Ana</span>
                <span className="block truncate text-ink-3">86% of this plan used</span>
              </>
            )}
          </p>
        </div>
      </Win>
    </div>
  );
}
