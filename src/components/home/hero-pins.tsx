"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";

/*
 * Notes pinned to things in the hero photo, so the desk itself tells the
 * story: Seb's Mac is busy with Nova, Ana's MacBook is lent to Iris, and the
 * chair is empty because Seb went to bed. Each note hangs on a hairline from
 * a spot on the photo, floats a little, and its status moves on every few
 * seconds while the hero is on screen.
 *
 * The parent lays this out over the photo with the photo's own aspect ratio,
 * so `at` (in % of the photo) stays on the same object at every screen size.
 */

function useBeat(ms: number, run: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setN((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [ms, run]);
  return n;
}

const novaSteps = [
  { text: "Reading 6 h of pod events", done: false },
  { text: "Patching registry.ts", done: false },
  { text: "Running 214 tests", done: false },
  { text: "Opened #874 for review", done: true },
];

const irisSteps = ["Fixing the flaky login test", "5 runs in a row, all green", "Pushed the fix to #871"];

function Pin({
  at,
  dir,
  delay,
  noteClassName,
  className,
  children,
}: {
  at: [number, number];
  dir: "up" | "down";
  delay: number;
  /** Where the note sits against the spot, horizontally. */
  noteClassName: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("absolute", className)} style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      <span
        className="absolute -top-[5px] -left-[5px] size-2.5 animate-fade-up rounded-full bg-white shadow-[0_0_0_4px_rgb(255_255_255/0.22),0_2px_8px_rgb(0_0_0/0.4)]"
        style={{ animationDelay: `${delay}ms` }}
      />
      <span className="absolute -top-[5px] -left-[5px] size-2.5 animate-ping rounded-full bg-white/60 [animation-duration:2.4s]" />
      <span
        className={cn(
          "absolute -left-px w-px animate-grow-y",
          dir === "up"
            ? "bottom-2 h-11 origin-bottom bg-gradient-to-t from-white/90 to-white/40"
            : "top-2 h-11 origin-top bg-gradient-to-b from-white/90 to-white/40",
        )}
        style={{ animationDelay: `${delay + 150}ms` }}
      />
      <div className={cn("absolute w-max", dir === "up" ? "bottom-[52px]" : "top-[52px]", noteClassName)}>
        <div className="animate-fade-up [animation-duration:0.7s]" style={{ animationDelay: `${delay + 380}ms` }}>
          <div className="animate-bob" style={{ animationDelay: `${-delay * 3}ms` }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white/92 p-3 text-ink shadow-[0_24px_48px_-18px_rgb(0_0_0/0.6),0_0_0_1px_rgb(0_0_0/0.05)] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function HeroPins() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const run = visible && !reduced;
  const a = useBeat(2600, run);
  const b = useBeat(3400, run);

  const nova = reduced ? 3 : a % novaSteps.length;
  const step = novaSteps[nova]!;
  const iris = reduced ? 1 : b % irisSteps.length;

  return (
    <div ref={ref} aria-hidden className="absolute inset-0">
      {/* Seb's Mac: the big monitor */}
      <Pin at={[55, 36]} dir="up" delay={500} noteClassName="left-0 -translate-x-1/2 sm:-left-3 sm:translate-x-0">
        <Card className="w-[232px] sm:w-[262px]">
          <div className="flex items-center gap-2">
            <AgentAvatar name="Nova" size="sm" />
            <span className="text-[13px] font-semibold">Nova</span>
            <span className="truncate text-[11px] text-ink-3">on Seb&apos;s Mac</span>
            <span className="ml-auto font-mono text-[10.5px] text-ink-4 tabular-nums">2:{14 + nova * 3} AM</span>
          </div>
          <div className="mt-2.5 flex h-5 items-center text-[12.5px] text-ink-2">
            <span key={nova} className="inline-flex animate-rise items-center gap-1.5">
              {step.done ? (
                <Check className="size-3.5 text-green" strokeWidth={2.5} />
              ) : (
                <Loader2 className="size-3.5 animate-spin text-ink-3" />
              )}
              {step.text}
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-1">
            {novaSteps.map((s, i) => (
              <span
                key={s.text}
                className={cn(
                  "h-1 rounded-full transition-colors duration-500",
                  i > nova ? "bg-sand-3" : step.done ? "bg-green-data" : "bg-ink",
                )}
              />
            ))}
          </div>
        </Card>
      </Pin>

      {/* Ana's MacBook, lent out for the night */}
      <Pin at={[74, 30]} dir="down" delay={1100} noteClassName="-right-3" className="hidden 2xl:block">
        <Card className="w-[250px]">
          <div className="flex items-center gap-2">
            <HumanAvatar name="Ana" size="sm" />
            <div className="min-w-0 leading-tight">
              <p className="text-[13px] font-semibold">Ana&apos;s MacBook</p>
              <p className="text-[11px] text-ink-3">Lent to Iris until 3 AM</p>
            </div>
            <span className="ml-auto flex h-4 w-7 shrink-0 items-center rounded-full bg-green-data p-0.5">
              <span className="size-3 translate-x-3 rounded-full bg-white shadow-sm" />
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-lg bg-sand-2 px-2 py-1.5 text-[12px] text-ink-2">
            <AgentAvatar name="Iris" size="xs" />
            <span key={iris} className="animate-rise truncate">
              {irisSteps[iris]}
            </span>
          </div>
        </Card>
      </Pin>

      {/* the empty chair */}
      <Pin at={[57, 69]} dir="up" delay={1700} noteClassName="-left-3" className="hidden xl:block">
        <div className="inline-flex items-center gap-2 rounded-full bg-black/45 py-1 pr-3.5 pl-1 text-[12.5px] text-white ring-1 ring-white/15 backdrop-blur-md ring-inset">
          <HumanAvatar name="Seb" size="sm" className="grayscale" />
          Seb is asleep
          <span className="text-white/55">· back at 9</span>
        </div>
      </Pin>
    </div>
  );
}
