"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";

const SEAT = 20;
const MACHINE = 99;
const stops = [1, 2, 3, 5, 8, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];
const labeled = new Set([1, 10, 25, 50, 100, 200]);

const fmt = (n: number) => n.toLocaleString("en-US");

export function Estimator({ className, compact }: { className?: string; compact?: boolean }) {
  const [idx, setIdx] = useState(3); // 5 people
  const [machines, setMachines] = useState(1);
  const people = stops[idx];
  const total = people * SEAT + machines * MACHINE;
  const fill = (idx / (stops.length - 1)) * 100;

  return (
    <div className={cn("grid overflow-hidden rounded-[var(--radius-frame)] border border-line bg-white shadow-[0_1px_2px_rgb(26_24_21/0.04)] md:grid-cols-[1.45fr_1fr]", className)}>
      <div className="p-5 sm:p-8">
        <div className="flex items-baseline gap-3">
          <output htmlFor="people" className="font-display text-[52px] leading-none font-medium tracking-[-0.045em] text-ink tabular sm:text-[64px]">
            {fmt(people)}
          </output>
          <span className="text-[15px] text-ink-3">{people === 1 ? "person" : "people"}</span>
        </div>
        <p className="mt-3 text-sm text-ink-2">Seats are for humans. Agents never take a seat, however many you run.</p>

        <div className="mt-6">
          <label htmlFor="people" className="sr-only">
            Number of people
          </label>
          <input
            id="people"
            type="range"
            min={0}
            max={stops.length - 1}
            step={1}
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            aria-valuetext={`${people} people`}
            className="range"
            style={{ ["--fill" as string]: `${fill}%` }}
          />
          <div className="relative mt-1 h-8" aria-hidden>
            {stops.map((s, i) => (
              <span
                key={s}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                style={{ left: `calc(17px + (100% - 34px) * ${i / (stops.length - 1)})` }}
              >
                <span className={cn("w-px", labeled.has(s) ? "h-2 bg-ink-4" : "h-1.5 bg-line-2")} />
                {labeled.has(s) ? (
                  <span className={cn("mt-1 font-mono text-[10px]", s === people ? "font-semibold text-ink" : "text-ink-3")}>{s}</span>
                ) : null}
              </span>
            ))}
          </div>
        </div>

        {!compact ? (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-sand p-3.5 ring-1 ring-line ring-inset">
            <div>
              <p className="text-sm font-medium text-ink">Workspace machines</p>
              <p className="text-[13px] text-ink-3">Optional. ${MACHINE} each, shared by the team.</p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-btn ring-1 ring-line-2 ring-inset">
              <button
                type="button"
                aria-label="Remove a workspace machine"
                onClick={() => setMachines((m) => Math.max(0, m - 1))}
                disabled={machines === 0}
                className="grid size-7 place-items-center rounded-full text-ink hover:bg-sand-2 disabled:text-ink-5"
              >
                <Minus className="size-3.5" />
              </button>
              <output aria-live="polite" className="w-6 text-center text-sm font-medium tabular">
                {machines}
              </output>
              <button
                type="button"
                aria-label="Add a workspace machine"
                onClick={() => setMachines((m) => Math.min(20, m + 1))}
                className="grid size-7 place-items-center rounded-full text-ink hover:bg-sand-2"
              >
                <Plus className="size-3.5" />
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col items-center justify-center border-t border-line bg-sand p-6 text-center sm:p-8 md:border-t-0 md:border-l">
        <div className="flex items-baseline gap-1.5" aria-live="polite">
          <span className="font-display text-[52px] leading-none font-medium tracking-[-0.045em] text-ink tabular">${fmt(total)}</span>
          <span className="text-[15px] text-ink-3">/ month</span>
        </div>
        <p className="mt-2 text-[13px] text-ink-2 tabular">
          {people} {people === 1 ? "seat" : "seats"} × ${SEAT}
          {machines > 0 ? ` + ${machines} machine${machines === 1 ? "" : "s"} × $${MACHINE}` : ""}
        </p>
        <ButtonLink href={site.earlyAccess} size="lg" className="mt-6 w-full">
          Get early access
        </ButtonLink>
        <dl className="mt-5 w-full space-y-1.5 text-left font-mono text-[11px] tracking-wide text-ink-3 uppercase">
          {[
            ["Agents", "Unlimited"],
            ["Computers you own", "Unlimited"],
            ["Token bills from us", "$0"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-t border-line pt-1.5">
              <dt>{k}</dt>
              <dd className="font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
