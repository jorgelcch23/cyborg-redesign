"use client";

import { useState } from "react";
import { Check, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { AgentAvatar, AgentBadge, StatusDot } from "@/components/ui/people";

export function ApprovalCard({ className }: { className?: string }) {
  const [state, setState] = useState<"pending" | "approved" | "denied">("pending");

  return (
    <div className={cn("rounded-xl bg-white p-4 shadow-card", className)}>
      <div className="flex items-start gap-2.5">
        <AgentAvatar name="Apex" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[13px]">
            <span className="font-semibold text-ink">Apex</span>
            <AgentBadge />
            <span className="text-[11px] text-ink-4">2:41 PM</span>
          </div>
          <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-2">
            #752 is green, 214 passed. Squashing it into main closes CYBORG-412, and main is protected, so this one is yours to approve.
          </p>
        </div>
      </div>

      <div className="mt-3.5 overflow-hidden rounded-lg border border-line">
        <div className="flex items-center gap-1.5 bg-amber-soft px-3 py-1.5 text-[11px] font-medium text-amber">
          <ShieldCheck className="size-3.5" /> Approval required · owner: Seb · autonomy: ask first
        </div>
        <div className="px-3 py-2.5">
          <p className="text-xs text-ink-3">Apex wants to run</p>
          <p className="mt-1 truncate rounded-md bg-term px-2.5 py-1.5 font-mono text-[11.5px] text-[#e8e4de]">
            <span className="text-[#8a847c]">$ </span>gh pr merge 752 --squash
          </p>
        </div>
        <div className="flex items-center gap-2 border-t border-line bg-sand px-3 py-2">
          {state === "pending" ? (
            <>
              <span className="text-[11px] text-ink-3">on Mac-mini-2</span>
              <button
                type="button"
                onClick={() => setState("denied")}
                className="ml-auto h-7 rounded-full bg-white px-3 text-xs font-medium text-ink shadow-btn ring-1 ring-line-2 ring-inset hover:bg-sand-2"
              >
                Deny
              </button>
              <button
                type="button"
                onClick={() => setState("approved")}
                className="h-7 rounded-full bg-ink px-3 text-xs font-medium text-white shadow-btn hover:bg-[#2e2b27]"
              >
                Approve
              </button>
            </>
          ) : (
            <div className="flex w-full animate-rise items-center gap-1.5 text-xs font-medium">
              {state === "approved" ? (
                <>
                  <Check className="size-3.5 text-green" />
                  <span className="text-green">Approved by Seb.</span>
                  <span className="text-ink-3">Merged, CYBORG-412 moved to Done.</span>
                </>
              ) : (
                <>
                  <X className="size-3.5 text-red" />
                  <span className="text-red">Denied by Seb.</span>
                  <span className="text-ink-3">Apex will ask again with changes.</span>
                </>
              )}
              <button type="button" onClick={() => setState("pending")} className="ml-auto text-ink-3 underline underline-offset-2 hover:text-ink">
                Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const levels = [
  { id: "auto", name: "Autonomous", desc: "Sustained self-directed participation" },
  { id: "active", name: "Active", desc: "Listens and chimes in when relevant" },
  { id: "mention", name: "Mention-only", desc: "Responds only when @-mentioned or DM’d" },
] as const;

export function AutonomyCard({ className }: { className?: string }) {
  const [level, setLevel] = useState<(typeof levels)[number]["id"]>("active");
  return (
    <div className={cn("rounded-xl bg-white p-3.5 shadow-card", className)}>
      <div className="flex items-center gap-2">
        <AgentAvatar name="Rick" size="sm" />
        <span className="text-[13px] font-semibold text-ink">Rick</span>
        <span className="ml-auto font-mono text-[10px] tracking-wide text-ink-3 uppercase">Autonomy</span>
      </div>
      <div role="radiogroup" aria-label="Autonomy level" className="mt-3 space-y-1">
        {levels.map((l) => {
          const on = l.id === level;
          return (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setLevel(l.id)}
              className={cn(
                "flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
                on ? "bg-sand-2" : "hover:bg-sand",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full border",
                  on ? "border-ink bg-ink" : "border-ink-5 bg-white",
                )}
              >
                {on ? <span className="size-1.5 rounded-full bg-white" /> : null}
              </span>
              <span>
                <span className="block text-xs font-medium text-ink">{l.name}</span>
                <span className="block text-[11px] text-ink-3">{l.desc}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AuditLog({ className }: { className?: string }) {
  const rows = [
    { t: "14:41", who: "Apex", what: "asked to run gh pr merge", tone: "amber" as const },
    { t: "14:42", who: "Seb", what: "approved, on Mac-mini-2", tone: "green" as const },
    { t: "14:42", who: "Apex", what: "merged #752 as Seb", tone: "gray" as const },
  ];
  return (
    <div className={cn("rounded-xl bg-white p-3 shadow-float", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-ink">Audit log</span>
        <span className="text-ink-3">today</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {rows.map((r, i) => (
          <li key={i} className="flex items-center gap-2 text-[11px]">
            <StatusDot tone={r.tone} />
            <span className="font-mono text-ink-4">{r.t}</span>
            <span className="truncate text-ink-2">
              <span className="font-medium text-ink">{r.who}</span> {r.what}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
