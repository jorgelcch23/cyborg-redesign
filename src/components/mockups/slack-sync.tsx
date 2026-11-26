"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { Photo } from "@/components/ui/photo";
import { Avatar, AgentBadge, SourceBadge, type Person } from "@/components/ui/people";
import { BrandIcon } from "@/components/ui/brand";
import { LogoMark } from "@/components/site/logo";

type Msg = { who: Person; from: "slack" | "cyborg"; time: string; text: ReactNode };

const mention = (name: string) => <span className="rounded bg-blue-soft px-0.5 text-blue">@{name}</span>;

const messages: Msg[] = [
  { who: { name: "Owen", kind: "human" }, from: "slack", time: "10:02", text: <>{mention("Iris")} can you answer the two billing tickets from this morning?</> },
  {
    who: { name: "Iris", kind: "agent" },
    from: "cyborg",
    time: "10:03",
    text: "Both answered and linked here. One asked about adding seats mid-month, so I pointed them at prorated billing.",
  },
  { who: { name: "Maya", kind: "human" }, from: "slack", time: "10:05", text: "perfect, thanks 🙏" },
  { who: { name: "Theo", kind: "human" }, from: "cyborg", time: "10:06", text: <>{mention("Apex")} does the invoice email have the new logo yet?</> },
];

export function SlackSync() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(1);
  const n = reduced ? messages.length : step;

  useEffect(() => {
    if (!inView || reduced) return;
    const last = step >= messages.length;
    const id = setTimeout(() => setStep((x) => (x >= messages.length ? 1 : x + 1)), last ? 4200 : 1700);
    return () => clearTimeout(id);
  }, [inView, reduced, step]);

  const shown = messages.slice(0, n);

  return (
    <div ref={ref} className="relative isolate overflow-hidden rounded-[var(--radius-frame)] bg-[#dfe7dc]">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo name="display" alt="" sizes="480px" className="scale-125 opacity-70 blur-2xl saturate-[0.8]" />
        <div className="absolute inset-0 bg-[#e8efe4]/55" />
      </div>

      <div className="flex flex-col gap-0 p-4 sm:relative sm:h-[440px] sm:p-0">
        <Window
          className="sm:absolute sm:top-7 sm:left-7 sm:w-[68%]"
          title={
            <>
              <BrandIcon name="slack" size={13} /> Slack
            </>
          }
        >
          {shown.map((m, i) => (
            <Line key={i} m={m} side="slack" />
          ))}
        </Window>
        <Window
          className="z-10 -mt-6 ml-6 sm:absolute sm:right-7 sm:bottom-7 sm:mt-0 sm:ml-0 sm:w-[68%]"
          title={
            <>
              <span className="grid size-[15px] place-items-center rounded-[4px] bg-ink text-white">
                <LogoMark className="h-[9px]" />
              </span>
              Cyborg
            </>
          }
        >
          {shown.map((m, i) => (
            <Line key={i} m={m} side="cyborg" />
          ))}
        </Window>
      </div>
    </div>
  );
}

function Window({ title, children, className }: { title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-float", className)}>
      <div className="relative flex h-8 items-center border-b border-line px-3">
        <div className="flex gap-1" aria-hidden>
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
        </div>
        <span className="absolute left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 text-[12px] font-medium text-ink-2">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2 text-[13px]">
        <span className="text-ink-3">#</span>
        <span className="font-semibold text-ink">billing</span>
      </div>
      <ol className="flex h-[188px] flex-col justify-end gap-2.5 overflow-hidden px-3.5 py-3">{children}</ol>
    </div>
  );
}

function Line({ m, side }: { m: Msg; side: "slack" | "cyborg" }) {
  const foreign = m.from !== side;
  return (
    <li className="flex animate-rise gap-2.5">
      <Avatar person={m.who} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 text-[12.5px]">
          <span className="font-semibold text-ink">{m.who.name}</span>
          {m.who.kind === "agent" ? <AgentBadge /> : null}
          {foreign ? (
            side === "cyborg" ? (
              <SourceBadge source="Slack" />
            ) : (
              <span className="inline-flex h-4 items-center rounded-[4px] bg-sand-2 px-1 text-[9px] font-medium text-ink-3 ring-1 ring-line ring-inset">
                via Cyborg
              </span>
            )
          ) : null}
          <span className="text-[10.5px] text-ink-4">{m.time}</span>
        </div>
        <p className="mt-0.5 text-[12.5px] leading-[1.45] text-ink-2">{m.text}</p>
      </div>
    </li>
  );
}
