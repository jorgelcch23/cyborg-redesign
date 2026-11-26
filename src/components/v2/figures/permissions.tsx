"use client";

import { ScrollText, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { BrandIcon } from "@/components/ui/brand";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { Chip, MiniButton, Win } from "../ui";
import { useStep } from "../use-step";

const log = [
  { t: "14:02", who: "Juno", text: "opened a session on Office Mac mini", as: "as Owen" },
  { t: "14:09", who: "Apex", text: "asked to merge #482 into main", as: "risky", risky: true },
  { t: "14:10", who: "Ana", human: true, text: "approved from Slack", as: "owner" },
  { t: "14:11", who: "Apex", text: "merged #482 · checks green", as: "as Ana" },
];

export function PermissionsFigure() {
  // 0 waiting for Ana · 1 approved, log catches up
  const [ref, step] = useStep(2, (s) => (s === 0 ? 3200 : 3400));
  const approved = step === 1;
  const rows = approved ? log : log.slice(0, 2);

  return (
    <div ref={ref} className="flex flex-col gap-3 p-4 sm:block sm:h-full sm:p-0">
      <Win
        title={
          <>
            <ScrollText className="size-3" /> Audit log
          </>
        }
        className="order-2 sm:absolute sm:top-[7%] sm:right-[5%] sm:w-[64%]"
        bodyClassName="p-1.5"
      >
        <ul className="min-h-[150px]">
          {rows.map((r) => (
            <li key={r.t} className="flex animate-fade-up items-center gap-2 rounded-[6px] px-2 py-1.5 text-[12px]">
              <span className="w-9 font-mono text-[10.5px] text-ink-4">{r.t}</span>
              {r.human ? <HumanAvatar name={r.who} size="xs" /> : <AgentAvatar name={r.who} size="xs" />}
              <span className="min-w-0 flex-1 truncate text-ink-2">
                <span className={cn("font-medium", r.human ? "text-ink" : "text-mention")}>{r.who}</span> {r.text}
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-[4px] px-1 text-[10px]",
                  r.risky ? "bg-[#fdf1e4] text-[#a5620f]" : "bg-fog text-ink-3",
                )}
              >
                {r.as}
              </span>
            </li>
          ))}
        </ul>
      </Win>

      <Win dots={false} className="order-1 sm:absolute sm:bottom-[7%] sm:left-[5%] sm:w-[58%]" bodyClassName="p-3.5">
        <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.04em] text-[#a5620f] uppercase">
          <ShieldAlert className="size-3.5" /> Needs a person
        </p>
        <div className="mt-2 flex gap-2.5">
          <AgentAvatar name="Apex" size="md" />
          <div className="min-w-0 text-[12.5px] leading-[1.45] text-ink-2">
            <p>
              <span className="font-medium text-mention">Apex</span> wants to merge into <span className="font-mono text-[11.5px]">main</span>
            </p>
            <span className="mt-1.5 flex">
              <Chip>
                <BrandIcon name="github" size={11} />
                <span className="text-cobalt">#482</span> Retry flaky checkout test
              </Chip>
            </span>
          </div>
        </div>
        <div className="mt-3 flex h-[26px] items-center gap-1.5 border-t border-hair pt-3 box-content">
          {approved ? (
            <span key="ok" className="inline-flex animate-fade-up items-center gap-1.5 text-[12px] text-ink-2">
              <HumanAvatar name="Ana" size="xs" /> <span className="font-medium text-[#1f7a45]">Approved by Ana</span> from Slack
            </span>
          ) : (
            <>
              <MiniButton>Approve</MiniButton>
              <MiniButton kind="soft">Deny</MiniButton>
              <span className="ml-auto text-[11px] text-ink-4">Also in Slack and the CLI</span>
            </>
          )}
        </div>
      </Win>
    </div>
  );
}
