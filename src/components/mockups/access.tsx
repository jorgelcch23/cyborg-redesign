"use client";

import { useState } from "react";
import { Check, Clock, Crown, Laptop, Minus } from "lucide-react";
import { cn } from "@/lib/cn";
import { Photo } from "@/components/ui/photo";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";

/** A real desk, and the request its owner gets on it. Interactive. */
export function OwnerRequest() {
  const [state, setState] = useState<"ask" | "allowed" | "declined">("ask");

  return (
    <div className="relative aspect-[4/4.4] overflow-hidden rounded-[22px] bg-sand-3 sm:aspect-[5/4.6] lg:aspect-auto lg:h-full lg:min-h-[440px]">
      <Photo name="owner" sizes="(min-width: 1024px) 480px, 100vw" position="55% 45%" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/5" />

      <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
        <div className="rounded-2xl bg-white/95 p-3.5 shadow-float backdrop-blur-md">
          <div className="flex items-start gap-2.5">
            <HumanAvatar name="Theo" />
            <div className="min-w-0 flex-1 text-[13px]">
              <p className="leading-snug text-ink">
                <span className="font-semibold">Theo</span> wants <span className="font-semibold">Apex</span> to run on your
                MacBook Pro
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-ink-3">
                <span className="inline-flex items-center gap-1">
                  <Laptop className="size-3" /> For CYBORG-88
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3" /> Up to 2 hours
                </span>
              </p>
            </div>
          </div>

          {state === "ask" ? (
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setState("allowed")}
                className="inline-flex h-8 flex-1 items-center justify-center rounded-full bg-ink text-[12.5px] font-medium text-white transition-colors hover:bg-ink-2"
              >
                Allow
              </button>
              <button
                type="button"
                onClick={() => setState("declined")}
                className="inline-flex h-8 flex-1 items-center justify-center rounded-full bg-sand-2 text-[12.5px] font-medium text-ink-2 transition-colors hover:bg-sand-3"
              >
                Not now
              </button>
            </div>
          ) : (
            <div className="mt-3 flex animate-rise items-center justify-between rounded-xl bg-sand-2 px-3 py-2 text-[12px]">
              <span className={cn("inline-flex items-center gap-1.5 font-medium", state === "allowed" ? "text-green" : "text-ink-2")}>
                {state === "allowed" ? <Check className="size-3.5" /> : <Minus className="size-3.5" />}
                {state === "allowed" ? "Allowed for 2 hours · logged" : "Declined · Theo was told"}
              </span>
              <button type="button" onClick={() => setState("ask")} className="text-ink-3 underline underline-offset-2 hover:text-ink">
                Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type Cell = "owner" | "granted" | "none";

const machines = ["Mac Ultra", "Mac-mini-2", "NVIDIA DGX", "Ana's MacBook"];
const members: { name: string; cells: Cell[] }[] = [
  { name: "Seb", cells: ["owner", "owner", "owner", "none"] },
  { name: "Rodrigo", cells: ["granted", "granted", "granted", "none"] },
  { name: "Ana", cells: ["granted", "none", "granted", "owner"] },
  { name: "Theo", cells: ["granted", "granted", "none", "none"] },
  { name: "Maya", cells: ["none", "granted", "none", "none"] },
];

/** Who can prompt agents on which computer. Mirrors Settings → Machines. */
export function AccessMatrix() {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-card">
      <div className="border-b border-line px-4 py-3">
        <p className="text-[14px] font-semibold text-ink">Agent access</p>
        <p className="text-[12px] text-ink-3">Who can run agents on each computer. Owners grant it.</p>
      </div>
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[440px] text-left text-[12px]">
          <thead>
            <tr className="text-ink-3">
              <th className="px-4 py-2 font-normal">Member</th>
              {machines.map((m) => (
                <th key={m} className="px-2 py-2 text-center font-normal">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-t border-line">
            {members.map((r) => (
              <tr key={r.name}>
                <td className="px-4 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-ink">
                    <HumanAvatar name={r.name} size="sm" /> {r.name}
                  </span>
                </td>
                {r.cells.map((c, i) => (
                  <td key={i} className="px-2 py-2 text-center">
                    {c === "owner" ? (
                      <span className="inline-flex h-5 items-center gap-1 rounded-full bg-green-soft px-1.5 text-[10.5px] font-medium text-green">
                        <Crown className="size-2.5" /> Owner
                      </span>
                    ) : c === "granted" ? (
                      <span className="inline-flex h-5 items-center gap-1 rounded-full border border-line px-1.5 text-[10.5px] text-ink-2">
                        <Check className="size-2.5" /> Granted
                      </span>
                    ) : (
                      <span className="text-ink-5">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-2 border-t border-line bg-sand px-4 py-2.5 text-[11.5px] text-ink-3">
        <AgentAvatar name="Apex" size="xs" />
        Browser and terminal sessions on a computer you can&apos;t access stay private to you.
      </div>
    </div>
  );
}
