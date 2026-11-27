"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowDownUp } from "lucide-react";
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

/**
 * `compact` (v7): the two windows drawn smaller inside the same frame (narrower,
 * smaller type and faces, the thread fading out at the top instead of being
 * cut), so the background breathes around them. On a phone they stack full
 * width without overlapping, with a "synced both ways" chip between them,
 * instead of the Cyborg window covering the end of the Slack one.
 */
export function SlackSync({ compact = false }: { compact?: boolean }) {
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

      <div className={cn("flex flex-col gap-0 p-4 sm:relative sm:h-[440px] sm:p-0", compact && "px-4 py-5")}>
        <Window
          compact={compact}
          className={compact ? "sm:absolute sm:top-10 sm:left-10 sm:w-[58%]" : "sm:absolute sm:top-7 sm:left-7 sm:w-[68%]"}
          title={
            <>
              <BrandIcon name="slack" size={compact ? 11 : 13} /> Slack
            </>
          }
        >
          {shown.map((m, i) => (
            <Line key={i} m={m} side="slack" compact={compact} />
          ))}
        </Window>
        {compact ? (
          <div aria-hidden className="flex justify-center py-2.5 sm:hidden">
            <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-white/85 px-2.5 text-[11px] font-medium text-ink-2 shadow-card backdrop-blur">
              <ArrowDownUp className="size-3" strokeWidth={2} /> Synced both ways
            </span>
          </div>
        ) : null}
        <Window
          compact={compact}
          className={cn(
            "z-10 sm:mt-0 sm:ml-0",
            !compact && "-mt-6 ml-6",
            compact ? "sm:absolute sm:right-10 sm:bottom-10 sm:w-[58%]" : "sm:absolute sm:right-7 sm:bottom-7 sm:w-[68%]",
          )}
          title={
            <>
              <span className={cn("grid place-items-center rounded-[4px] bg-ink text-white", compact ? "size-[13px]" : "size-[15px]")}>
                <LogoMark className={compact ? "h-[8px]" : "h-[9px]"} />
              </span>
              Cyborg
            </>
          }
        >
          {shown.map((m, i) => (
            <Line key={i} m={m} side="cyborg" compact={compact} />
          ))}
        </Window>
      </div>
    </div>
  );
}

function Window({ title, children, className, compact }: { title: ReactNode; children: ReactNode; className?: string; compact?: boolean }) {
  const dot = compact ? "size-1.5 rounded-full bg-line-2" : "size-2 rounded-full bg-line-2";
  return (
    <div className={cn("overflow-hidden bg-white shadow-float", compact ? "rounded-[10px]" : "rounded-xl", className)}>
      <div className={cn("relative flex items-center border-b border-line", compact ? "h-7 px-2.5" : "h-8 px-3")}>
        <div className="flex gap-1" aria-hidden>
          <span className={dot} />
          <span className={dot} />
          <span className={dot} />
        </div>
        <span
          className={cn(
            "absolute left-1/2 inline-flex -translate-x-1/2 items-center font-medium text-ink-2",
            compact ? "gap-1 text-[11px]" : "gap-1.5 text-[12px]",
          )}
        >
          {title}
        </span>
      </div>
      <div className={cn("flex items-center gap-1.5 border-b border-line", compact ? "px-3 py-1.5 text-[11.5px]" : "px-3.5 py-2 text-[13px]")}>
        <span className="text-ink-3">#</span>
        <span className="font-semibold text-ink">billing</span>
      </div>
      <ol
        className={cn(
          "flex flex-col justify-end overflow-hidden",
          compact
            ? "h-[136px] gap-2 px-3 py-2.5 [mask-image:linear-gradient(to_bottom,transparent,black_28px)] sm:h-[158px]"
            : "h-[188px] gap-2.5 px-3.5 py-3",
        )}
      >
        {children}
      </ol>
    </div>
  );
}

function Line({ m, side, compact }: { m: Msg; side: "slack" | "cyborg"; compact?: boolean }) {
  const foreign = m.from !== side;
  return (
    <li className={cn("flex shrink-0 animate-rise", compact ? "gap-2" : "gap-2.5")}>
      <Avatar person={m.who} size={compact ? "sm" : "md"} className={compact ? "mt-0.5" : undefined} />
      <div className="min-w-0">
        <div className={cn("flex flex-wrap items-center", compact ? "gap-1 text-[11px] leading-4" : "gap-1.5 text-[12.5px]")}>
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
          <span className={cn("text-ink-4", compact ? "text-[9.5px]" : "text-[10.5px]")}>{m.time}</span>
        </div>
        <p className={cn("text-ink-2", compact ? "text-[11px] leading-[1.45]" : "mt-0.5 text-[12.5px] leading-[1.45]")}>{m.text}</p>
      </div>
    </li>
  );
}
