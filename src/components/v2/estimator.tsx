"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { PillLink } from "./ui";

const SEAT = 20;
const MACHINE = 99;
const stops = [1, 2, 3, 5, 8, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];
const labeled = new Set([1, 10, 25, 50, 100, 200]);
const fmt = (n: number) => n.toLocaleString("en-US");

/** The bill is a short sum: seats plus optional workspace machines. */
export function EstimatorV2() {
  const [idx, setIdx] = useState(3); // 5 people
  const [machines, setMachines] = useState(1);
  const people = stops[idx];
  const total = people * SEAT + machines * MACHINE;
  const fill = (idx / (stops.length - 1)) * 100;

  return (
    <div className="grid overflow-hidden rounded-[10px] bg-white ring-1 ring-black/[0.07] md:grid-cols-[1.4fr_1fr]">
      <div className="p-6 sm:p-8">
        <label htmlFor="v2-people" className="text-[13px] text-ink-4">
          People on your team
        </label>
        <div className="mt-2 flex items-baseline gap-2.5">
          <output htmlFor="v2-people" className="font-serif text-[56px] leading-none tracking-[-0.02em] text-ink tabular">
            {fmt(people)}
          </output>
          <span className="text-[15px] text-ink-3">{people === 1 ? "person" : "people"}</span>
        </div>

        <div className="mt-7">
          <input
            id="v2-people"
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
          <div className="relative mt-1 h-7" aria-hidden>
            {stops.map((s, i) => (
              <span
                key={s}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                style={{ left: `calc(17px + (100% - 34px) * ${i / (stops.length - 1)})` }}
              >
                <span className={cn("w-px", labeled.has(s) ? "h-2 bg-ink-4" : "h-1.5 bg-black/10")} />
                {labeled.has(s) ? <span className={cn("mt-1 text-[11px] tabular", s === people ? "text-ink" : "text-ink-4")}>{s}</span> : null}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-hair pt-6">
          <div>
            <p className="text-[15px] text-ink">Workspace machines</p>
            <p className="text-[13px] text-ink-4">Optional. ${MACHINE} each, shared by the team.</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-fog p-1">
            <button
              type="button"
              aria-label="Remove a workspace machine"
              onClick={() => setMachines((m) => Math.max(0, m - 1))}
              disabled={machines === 0}
              className="grid size-7 place-items-center rounded-full text-ink transition-colors hover:bg-white disabled:text-ink-5 disabled:hover:bg-transparent"
            >
              <Minus className="size-3.5" />
            </button>
            <output aria-live="polite" className="w-6 text-center text-[14px] text-ink tabular">
              {machines}
            </output>
            <button
              type="button"
              aria-label="Add a workspace machine"
              onClick={() => setMachines((m) => Math.min(20, m + 1))}
              className="grid size-7 place-items-center rounded-full text-ink transition-colors hover:bg-white"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 border-t border-hair bg-fog/60 p-6 sm:p-8 md:border-t-0 md:border-l">
        <div>
          <p className="text-[13px] text-ink-4">Your monthly bill</p>
          <p className="mt-2 flex items-baseline gap-1.5" aria-live="polite">
            <span className="font-serif text-[56px] leading-none tracking-[-0.02em] text-ink tabular">${fmt(total)}</span>
            <span className="text-[15px] text-ink-3">/ month</span>
          </p>
          <p className="mt-2 text-[13px] text-ink-3 tabular">
            {people} {people === 1 ? "seat" : "seats"} × ${SEAT}
            {machines > 0 ? ` + ${machines} machine${machines === 1 ? "" : "s"} × $${MACHINE}` : ""}
          </p>
        </div>
        <dl className="space-y-2 text-[13px]">
          {[
            ["Agents", "Unlimited"],
            ["Computers you own", "Unlimited"],
            ["Token bills from us", "$0"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-t border-black/[0.06] pt-2">
              <dt className="text-ink-3">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <PillLink href={site.earlyAccess} className="w-full">
          Get early access
        </PillLink>
      </div>
    </div>
  );
}
