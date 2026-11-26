"use client";

import { Cloud, Cpu, KeyRound, Laptop, Server } from "lucide-react";
import { cn } from "@/lib/cn";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { MiniButton, Win } from "../ui";
import { useStep } from "../use-step";

const machines = [
  { icon: Laptop, name: "Ana's MacBook Pro", kind: "Personal", agents: ["Iris", "Juno"], load: 38, state: "Online" },
  { icon: Server, name: "Office Mac mini", kind: "Workspace · 24/7", agents: ["Apex", "Nova", "Max"], load: 62, state: "Online" },
  { icon: Cpu, name: "DGX Spark", kind: "GPU · local Qwen", agents: ["Quinn"], load: 81, state: "Busy" },
  { icon: Cloud, name: "Cloud", kind: "Cloud agents · always on", agents: ["Atlas"], load: 24, state: "Online" },
  { icon: Laptop, name: "Theo's ThinkPad", kind: "Personal", agents: [], load: 0, state: "Asleep" },
] as const;

const REQUESTED = "Office Mac mini";

export function FleetFigure() {
  // 0: request waiting on the Mac mini's owner · 1: allowed, Rhys joins it
  const [ref, step] = useStep(2, (s) => (s === 0 ? 3400 : 2800));
  const allowed = step === 1;

  return (
    <div ref={ref} className="flex flex-col gap-3 p-4 sm:block sm:h-full sm:p-0">
      <Win
        title={
          <>
            <Server className="size-3.5 text-ink-3" /> <span className="text-ink">Computers</span>
          </>
        }
        dots={false}
        className="sm:absolute sm:top-[24%] sm:left-[5%] sm:w-[76%]"
        bodyClassName="p-1.5"
      >
        <ul className="divide-y divide-hair">
          {machines.map((m) => {
            const asked = m.name === REQUESTED;
            const agents = asked && allowed ? [...m.agents, "Rhys"] : m.agents;
            const pending = asked && !allowed;
            return (
              <li
                key={m.name}
                className={cn(
                  "flex items-center gap-2.5 rounded-[7px] px-2 py-2 transition-colors duration-500",
                  pending && "bg-[#fbf5e9]",
                )}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-[7px] bg-fog text-ink-2">
                  <m.icon className="size-3.5" strokeWidth={1.7} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-medium text-ink">{m.name}</p>
                  <p className="truncate text-[11px] text-ink-4">{m.kind}</p>
                </div>
                <span className="hidden w-[64px] sm:block" aria-hidden>
                  <span className="block h-1 overflow-hidden rounded-full bg-fog-2">
                    <span
                      className={cn("block h-full rounded-full", m.load > 75 ? "bg-[#d08a1c]" : "bg-ink-4")}
                      style={{ width: `${m.load}%` }}
                    />
                  </span>
                </span>
                <span className="flex justify-end -space-x-1.5 sm:w-[66px]">
                  {agents.map((a) => (
                    <AgentAvatar key={a} name={a} size="sm" className={cn("ring-2 ring-white", a === "Rhys" && "animate-fade-up")} />
                  ))}
                </span>
                <span
                  key={pending ? "pending" : "state"}
                  className={cn(
                    "inline-flex animate-fade-up items-center justify-end gap-1 text-[11px] sm:w-[64px]",
                    pending ? "font-medium text-[#a5620f]" : m.state === "Asleep" ? "text-ink-4" : "text-ink-3",
                  )}
                >
                  {pending ? (
                    <>
                      <KeyRound className="size-3" /> <span className="hidden sm:inline">Request</span>
                    </>
                  ) : (
                    <>
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          m.state === "Online" && "bg-[#2f9a58]",
                          m.state === "Busy" && "bg-[#d08a1c]",
                          m.state === "Asleep" && "bg-ink-5",
                        )}
                      />
                      <span className="hidden sm:inline">{m.state}</span>
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </Win>

      {/* arrives like a notification, over the window's empty title bar */}
      <Win dots={false} className="sm:absolute sm:top-[6%] sm:right-[4%] sm:w-[56%] sm:min-w-[330px]" bodyClassName="p-3">
        <div className="flex gap-2.5">
          <HumanAvatar name="Theo" size="md" />
          <div className="min-w-0 flex-1 text-[12.5px] leading-[1.45] text-ink-2">
            <p>
              <span className="font-medium text-ink">Theo</span> wants <span className="font-medium text-mention">Rhys</span> to run
              on <span className="font-medium text-ink">Office Mac mini</span>
            </p>
            <p className="mt-0.5 text-[11px] text-ink-4">For 2 hours · you own this computer</p>
            <div className="mt-2 flex h-[26px] items-center gap-1.5">
              {allowed ? (
                <span key="ok" className="inline-flex animate-fade-up items-center gap-1 text-[12px] font-medium text-[#1f7a45]">
                  ✓ Allowed until 6:00 pm
                </span>
              ) : (
                <>
                  <MiniButton>Allow</MiniButton>
                  <MiniButton kind="soft">Not now</MiniButton>
                </>
              )}
            </div>
          </div>
        </div>
      </Win>
    </div>
  );
}
