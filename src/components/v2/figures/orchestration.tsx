"use client";

import { ArrowRightLeft, Check, Cpu, Laptop, LoaderCircle, Server, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { BrandIcon } from "@/components/ui/brand";
import { AgentAvatar } from "@/components/ui/people";
import { At, Chip, Msg, Win, who } from "../ui";
import { useStep } from "../use-step";

/*
 * Steps: 0 plan posted · 1 three parts running · 2 Mac mini runs low, its
 * part moves to the DGX · 3 two parts done · 4 merged into one PR (hold).
 */
const parts = [
  {
    task: "Map every producer and consumer",
    agent: "Quinn",
    on: "DGX Spark",
    doneAt: 3,
  },
  {
    task: "Port the billing workers",
    agent: "Apex",
    on: "Office Mac mini",
    movedTo: "DGX Spark",
    doneAt: 4,
  },
  {
    task: "Write the migration tests",
    agent: "Nova",
    on: "Ana's MacBook",
    doneAt: 3,
  },
];

const machineOf = (p: (typeof parts)[number], step: number) => (p.movedTo && step >= 2 ? p.movedTo : p.on);

// memory in use per step; the Mac mini spikes at step 2, which is what moves Apex
const machines: {
  name: string;
  kind: string;
  icon: LucideIcon;
  load: number[];
}[] = [
  {
    name: "DGX Spark",
    kind: "GPU · local models",
    icon: Cpu,
    load: [14, 46, 74, 52, 16],
  },
  {
    name: "Office Mac mini",
    kind: "Workspace · 24/7",
    icon: Server,
    load: [22, 80, 92, 28, 22],
  },
  {
    name: "Ana's MacBook",
    kind: "Personal",
    icon: Laptop,
    load: [18, 50, 52, 20, 16],
  },
];

const status = ["3 online", "3 parts running", "moved", "moved", "All done"];

export function OrchestrationFigure() {
  const [ref, step] = useStep(5, (s) => (s === 4 ? 4200 : 2100));

  return (
    <div ref={ref} className="flex flex-col gap-3 p-4 sm:block sm:h-full sm:p-0">
      <Win
        title={<span className="text-ink"># billing</span>}
        dots={false}
        className="sm:absolute sm:top-[6%] sm:left-[5%] sm:w-[68%]"
      >
        <div className="space-y-3">
          <Msg who={who.maya} time="2:14 pm">
            <At>Atlas</At> move billing to the new queue before Friday.
          </Msg>
          <Msg who={who.atlas} time="2:15 pm">
            Plan, in three parts. Starting them where there is room.
            <ul className="mt-2 space-y-1 rounded-[8px] bg-fog p-1.5">
              {parts.map((p) => {
                const done = step >= p.doneAt;
                const moved = p.movedTo && step >= 2;
                return (
                  <li
                    key={p.task}
                    className="flex items-center gap-2 rounded-[6px] bg-white px-2 py-1.5 shadow-[0_0_0_1px_rgb(0_0_0/0.04)]"
                  >
                    <span
                      className={cn(
                        "grid size-4 shrink-0 place-items-center rounded-full",
                        done ? "bg-[#1f9d55] text-white" : "text-ink-4",
                      )}
                    >
                      {done ? (
                        <Check className="size-2.5" strokeWidth={3} />
                      ) : step >= 1 ? (
                        <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
                      ) : (
                        <span className="size-2.5 rounded-full border border-current" />
                      )}
                    </span>
                    <span className={cn("min-w-0 flex-1 truncate text-[12px]", done ? "text-ink-3" : "text-ink")}>{p.task}</span>
                    <AgentAvatar name={p.agent} size="xs" />
                    <span
                      key={moved ? "moved" : "first"}
                      className={cn(
                        "hidden w-[92px] truncate text-right text-[11px] sm:block",
                        moved ? "animate-fade-up text-[#a5620f]" : "text-ink-4",
                      )}
                    >
                      {moved ? p.movedTo : p.on}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Msg>
          {/* holds its space so the window never changes height mid-loop; a typing line fills it meanwhile */}
          <div className="relative">
            <p
              aria-hidden
              className={cn(
                "absolute top-0 left-[38px] flex h-4 items-center gap-2 text-[11.5px] text-ink-4 transition-opacity duration-300",
                step >= 4 ? "opacity-0" : "opacity-100",
              )}
            >
              <span className="flex gap-0.5">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="size-1 animate-pulse rounded-full bg-ink-4 motion-reduce:animate-none"
                    style={{ animationDelay: `${d * 160}ms` }}
                  />
                ))}
              </span>
              {step === 0 ? "Atlas is starting three agents" : step === 3 ? "Atlas is merging the parts" : "Atlas is working"}
            </p>
            <div className={cn("transition-opacity duration-300", step >= 4 ? "opacity-100" : "opacity-0")}>
              <Msg who={who.atlas} time="3:02 pm">
                Done. One pull request for the whole move.
                <span className="mt-1.5 flex">
                  <Chip className="max-w-full min-w-0">
                    <BrandIcon name="github" size={11} />
                    <span className="shrink-0 text-cobalt">#512</span>
                    <span className="min-w-0 truncate">Move billing to new queue</span>
                    <span className="ml-1 shrink-0 text-[#1f9d55]">+842</span>
                    <span className="shrink-0 text-[#c2412f]">−311</span>
                  </Chip>
                </span>
              </Msg>
            </div>
          </div>
        </div>
      </Win>

      {/*
       * Where each part runs, always on screen. It sits over the empty end of
       * the last message, clear of the PR chip.
       */}
      <Win
        title={
          <>
            <Server className="size-3.5 text-ink-3" /> <span className="text-ink">Computers</span>
          </>
        }
        dots={false}
        action={
          <span
            key={status[step]}
            className={cn(
              "flex animate-fade-up items-center gap-1 text-[11px]",
              status[step] === "moved" ? "font-medium text-[#a5620f]" : "text-ink-4",
            )}
          >
            {status[step] === "moved" ? (
              <>
                <ArrowRightLeft className="size-3" /> Moved Apex to DGX
              </>
            ) : (
              status[step]
            )}
          </span>
        }
        className="sm:absolute sm:right-[4%] sm:bottom-[6%] sm:w-[40%] sm:min-w-[260px]"
        bodyClassName="p-0"
      >
        <ul className="divide-y divide-hair">
          {machines.map((m) => {
            const running = parts.filter((p) => step >= 1 && step < p.doneAt && machineOf(p, step) === m.name);
            const load = m.load[step];
            const hot = load >= 90;
            return (
              <li key={m.name} className="flex items-center gap-2.5 px-3 py-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-[6px] bg-fog text-ink-3">
                  <m.icon className="size-3.5" strokeWidth={1.7} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] leading-4 font-medium text-ink">{m.name}</p>
                  <p className={cn("truncate text-[10.5px] leading-4", hot ? "text-[#a5620f]" : "text-ink-4")}>
                    {hot ? `${load}% memory, moving work` : m.kind}
                  </p>
                </div>
                <span className="flex -space-x-1">
                  {running.map((p) => (
                    // keyed by machine too, so a moved agent fades in on its new row
                    <span key={`${p.agent}-${m.name}`} className="animate-fade-up rounded-[5px] ring-2 ring-white">
                      <AgentAvatar name={p.agent} size="xs" />
                    </span>
                  ))}
                </span>
                <span aria-hidden className="h-1 w-11 shrink-0 overflow-hidden rounded-full bg-fog-2">
                  <span
                    className={cn(
                      "block h-full rounded-full transition-[width,background-color] duration-700 motion-reduce:transition-none",
                      hot ? "bg-[#e08a1e]" : "bg-ink-4",
                    )}
                    style={{ width: `${load}%` }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </Win>
    </div>
  );
}
