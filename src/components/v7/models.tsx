"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, Monitor, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { useTween } from "@/components/mockups/computers";
import { Face } from "./app-ui";

/*
 * v7's accounts mockup: the Models panel from the app, in its light theme
 * (the same white card, #e6e8ec borders and #5f6672 secondary text as Home). Each computer shows the account it is using,
 * how much of that plan is left and when it resets; Mac Ultra is open to
 * show its accounts in order.
 *
 * The loop: the account in use runs down to 0%, Backup 1 takes over (the
 * In use tag moves, the computer's row updates) and the agents keep working.
 * Then it settles back and starts over.
 */

type Acct = { email: string; plan: string; brand: BrandName; left: number; resets: string };

const macUltra: Acct[] = [
  { email: "seb@northwind.io", plan: "Claude Max", brand: "claude", left: 14, resets: "Resets 3:00 PM" },
  { email: "agents@northwind.io", plan: "Claude Max", brand: "claude", left: 88, resets: "Resets Thu 9:00 AM" },
  { email: "theo@northwind.io", plan: "ChatGPT Pro", brand: "codex", left: 73, resets: "Resets Fri 11:00 AM" },
];

// 0 draining · 1 ran out, Switch pressed · 2 on Backup 1 · 3 the list fades and starts over
const HOLD = [2600, 1400, 4600, 600];
const SEB_LEFT = [2, 0, 0, 14];

const DOT = "bg-[#d97757]"; // the provider's color next to what is left
const TEXT = "text-[#111827]";
const DIM = "text-[#5f6672]";

function Left({ value, out, ms }: { value: number; out?: boolean; ms?: number }) {
  const v = Math.round(useTween(value, ms));
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[13px] tabular-nums", out ? "text-[#c8262c]" : TEXT)}>
      <span className={cn("size-1.5 rounded-full", out ? "bg-[#e5484d]" : DOT)} />
      {v}% left
    </span>
  );
}

function Brand({ name }: { name: BrandName }) {
  return <BrandIcon name={name} size={14} />;
}

function Faces({ names, count }: { names: string[]; count: number }) {
  return (
    <span className="hidden items-center gap-1.5 sm:inline-flex">
      <span className="flex -space-x-1">
        {names.map((n) => (
          <span key={n} className="flex rounded-full ring-2 ring-white">
            <Face name={n} size={16} />
          </span>
        ))}
      </span>
      <span className={cn("text-[12px] tabular-nums", DIM)}>{count}</span>
    </span>
  );
}

/**
 * A computer's row. On a phone what is left moves up next to the name and
 * the reset time, the last part of the line and the faces drop, so nothing
 * gets cut off. A warning (amber) keeps only its dot by the name there and
 * takes the second line instead.
 */
function ComputerRow({
  name,
  status,
  line,
  more,
  left,
  resets,
  faces,
  open,
}: {
  name: string;
  status: { text: string; tone: "green" | "amber" };
  line: string;
  /** the end of the line, from sm up */
  more?: string;
  left: ReactNode;
  resets: string;
  faces?: { names: string[]; count: number };
  open?: boolean;
}) {
  const warn = status.tone === "amber";
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 sm:px-5">
      <Monitor className={cn("size-4 shrink-0", DIM)} strokeWidth={1.7} />
      <div className="min-w-0 flex-1 leading-[18px]">
        <p className="flex items-center gap-x-2 sm:flex-wrap">
          <span className="text-[13.5px] font-semibold whitespace-nowrap text-[#111827]">{name}</span>
          <span
            className={cn(
              "inline-flex items-center gap-1 text-[12px] whitespace-nowrap",
              status.tone === "green" ? "text-[#0f7b55]" : "text-[#b45309]",
            )}
          >
            <span className={cn("size-1.5 rounded-full", status.tone === "green" ? "bg-[#3daa7c]" : "bg-[#e5a63b]")} />
            <span className={cn(warn && "hidden sm:inline")}>{status.text}</span>
          </span>
          <span className="ml-auto shrink-0 pl-2 sm:hidden">{left}</span>
        </p>
        {warn ? <p className="truncate text-[12px] text-[#b45309] sm:hidden">{status.text}</p> : null}
        <p className={cn("truncate text-[12px]", DIM, warn && "hidden sm:block")}>
          {line}
          {more ? <span className="hidden sm:inline">{more}</span> : null}
        </p>
      </div>
      <div className="hidden shrink-0 text-right leading-[18px] sm:block">
        {left}
        <span className={cn("block text-[11.5px]", DIM)}>{resets}</span>
      </div>
      {faces ? <Faces {...faces} /> : null}
      {open ? (
        <ChevronDown className={cn("size-4 shrink-0", DIM)} strokeWidth={1.8} />
      ) : (
        <ChevronRight className={cn("size-4 shrink-0", DIM)} strokeWidth={1.8} />
      )}
    </div>
  );
}

export function ModelsPanel() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(3);
  const s = reduced ? 2 : step;

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(() => setStep((n) => (n + 1) % HOLD.length), HOLD[step]);
    return () => clearTimeout(id);
  }, [inView, reduced, step]);

  const inUse = s === 2 ? 1 : 0;
  const out = s === 1 || s === 2; // seb@ has run out
  const left = (i: number) => (i === 0 ? SEB_LEFT[s]! : macUltra[i]!.left);
  const drainMs = s === 0 ? 2400 : 500;
  const current = macUltra[inUse]!;
  const label = (i: number) => (i === inUse ? "In use" : i === 0 && out ? "Ran out" : `Backup ${i}`);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[12px] border border-[#e6e8ec] bg-white font-sans shadow-[0_30px_60px_-28px_rgb(26_24_21/0.45)]"
    >
      {/* header */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 pt-4 sm:px-5">
        <span className="grid size-7 place-items-center rounded-lg bg-[#f1f2f5] text-[#5f6672]">
          <Sparkles className="size-[14px]" strokeWidth={1.8} />
        </span>
        <span className="text-[15px] font-medium text-[#111827]">Models</span>
        <span className="inline-grid h-5 min-w-[21px] place-items-center rounded-full bg-[#f1f2f5] px-1.5 text-[11px] font-medium text-[#5f6672]">
          8
        </span>
        <span className={cn("ml-auto hidden truncate text-[12.5px] sm:block", DIM)}>
          Best now: <span className={TEXT}>agents@</span> on Mac Ultra
        </span>
      </div>
      {/* the filters are left off on a phone */}
      <div className="hidden items-center gap-2 px-4 pt-3 pb-1 sm:flex sm:px-5">
        <span className="inline-flex h-7 items-center gap-1 rounded-md border border-[#e6e8ec] px-2.5 text-[12px] text-[#111827]">
          Problems first <ChevronDown className="size-3" strokeWidth={2} />
        </span>
        <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[#e6e8ec] px-2.5 text-[12px] text-[#111827]">
          <span className="size-3 rounded-[3px] border border-[#c9ccd2]" /> Has room left
        </span>
      </div>

      {/* your computers */}
      <p className={cn("px-4 pt-4 pb-1 text-[11px] font-medium tracking-[0.04em] uppercase sm:px-5 sm:pt-3", DIM)}>Your computers · 3</p>
      <div className="border-t border-[#eeeff1]">
        <ComputerRow
          name="Mac Ultra"
          status={{ text: "Online", tone: "green" }}
          line={`${current.email} · ${current.plan}`}
          more=" · Codex"
          left={
            <span key={inUse} className={cn("block", !reduced && "animate-rise")}>
              <Left value={left(inUse)} out={inUse === 0 && out} ms={drainMs} />
            </span>
          }
          resets={current.resets}
          faces={{ names: ["Max", "Saul", "Iris"], count: 6 }}
          open
        />

        {/* Mac Ultra, open: its accounts in order */}
        <ol
          className={cn(
            "mx-4 mb-2.5 rounded-lg bg-[#f7f8fa] py-1 transition-opacity duration-300 sm:mr-5 sm:ml-12",
            s === 3 && !reduced && "opacity-0",
          )}
        >
          {macUltra.map((a, i) => {
            const using = i === inUse;
            const ran = i === 0 && out;
            const tone = using ? "font-medium text-[#111827]" : ran ? "text-[#c8262c]" : DIM;
            // a phone puts the label over the email, so the whole address fits
            return (
              <li key={a.email} className="flex items-center gap-3 px-3 py-2 sm:py-[7px]">
                <span key={label(i)} className={cn("hidden w-[62px] shrink-0 text-[12px] sm:block", tone, !reduced && "animate-rise")}>
                  {label(i)}
                </span>
                <Brand name={a.brand} />
                <span className="min-w-0 flex-1">
                  <span key={label(i)} className={cn("block text-[11.5px] leading-4 sm:hidden", tone, !reduced && "animate-rise")}>
                    {label(i)}
                  </span>
                  <span className={cn("block truncate text-[13px] leading-[18px]", TEXT)}>{a.email}</span>
                </span>
                <span className="shrink-0 text-right leading-[17px]">
                  <Left value={left(i)} out={ran} ms={i === 0 ? drainMs : undefined} />
                  <span className={cn("hidden text-[11px] sm:block", DIM)}>{a.resets}</span>
                </span>
                <span className="hidden w-[54px] shrink-0 justify-end sm:flex">
                  {i === 1 && !using ? (
                    <span
                      className={cn(
                        "inline-flex h-6 items-center rounded-md border px-2 text-[11.5px] transition-colors duration-300",
                        s === 1 ? "border-[#111827] bg-[#111827] text-white" : "border-[#e6e8ec] bg-white text-[#111827]",
                        s === 1 && !reduced && "animate-[press_0.3s_0.6s_ease-in-out]",
                      )}
                    >
                      Switch
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
          <li className="flex items-center gap-3 px-3 py-2 sm:py-[7px]">
            <span className={cn("hidden w-[62px] shrink-0 text-[12px] sm:block", DIM)}>Local</span>
            <Brand name="qwen" />
            <span className="min-w-0 flex-1">
              <span className={cn("block text-[11.5px] leading-4 sm:hidden", DIM)}>Local</span>
              <span className={cn("block truncate font-mono text-[12px] leading-[18px]", TEXT)}>qwen3.6-35b-a3b</span>
            </span>
            <span className={cn("shrink-0 text-[12px]", DIM)}>No limit</span>
            <span className="hidden w-[54px] shrink-0 sm:block" />
          </li>
        </ol>

        <div className="border-t border-[#eeeff1]">
          <ComputerRow
            name="NVIDIA DGX"
            status={{ text: "Online", tone: "green" }}
            line="agents@northwind.io · Claude Max"
            more=" · Local"
            left={<Left value={64} />}
            resets="Resets Thu 9:00 AM"
            faces={{ names: ["Quinn", "Lena"], count: 3 }}
          />
        </div>
        <div className="border-t border-[#eeeff1]">
          <ComputerRow
            name="Mac-mini-1"
            status={{ text: "1 account needs sign-in", tone: "amber" }}
            line="ana@northwind.io · Claude Pro"
            left={<Left value={41} />}
            resets="Resets Wed 6:00 PM"
            faces={{ names: ["Nova"], count: 1 }}
          />
        </div>
      </div>

      <div className="h-2" />
    </div>
  );
}
