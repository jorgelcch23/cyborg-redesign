"use client";

import { Globe, Lock, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/cn";
import { At, Chip, MiniButton, Msg, Win, who } from "../ui";
import { useStep } from "../use-step";

const lines: { t: string; kind?: "cmd" | "dim" | "warn" | "ok" }[] = [
  { t: "kubectl logs deploy/checkout --since=20m | grep -c 502", kind: "cmd" },
  { t: "1284", kind: "warn" },
  { t: "git log --oneline -3 deploy/checkout", kind: "cmd" },
  { t: "a41c9e2  Lower pool timeout to 2s  (deploy 14:00)" },
  { t: "9f2b01d  Add retry to tax lookup", kind: "dim" },
  { t: "cyborg ask owen \"Roll back checkout to 9f2b01d?\"", kind: "cmd" },
  { t: "waiting for Owen in #deployments…", kind: "ok" },
];

export function SessionsFigure() {
  const [ref, step] = useStep(lines.length + 3, (s) => (s >= lines.length ? 1600 : s % 2 === 0 ? 1100 : 600));
  const shown = Math.min(step + 1, lines.length);
  const asked = step >= lines.length - 1;

  return (
    <div ref={ref} className="flex flex-col gap-3 p-4 md:block md:h-full md:p-0">
      <Win title={<span className="text-ink"># deployments</span>} dots={false} className="md:absolute md:top-[9%] md:left-[4%] md:w-[37%]">
        <div className="space-y-3">
          <Msg who={who.owen} time="14:06">
            checkout is throwing 502s since 14:02
          </Msg>
          <Msg who={who.juno} time="14:06">
            On it. Opened a session on Office Mac mini.
            <span className="mt-1.5 flex">
              <Chip>
                <span className="size-1.5 animate-pulse-dot rounded-full bg-[#2f9a58]" />
                Session · live
              </Chip>
            </span>
          </Msg>
          <div className={cn("transition-opacity duration-500", asked ? "opacity-100" : "opacity-0")}>
            <Msg who={who.juno} time="14:11">
              The 14:00 deploy dropped the pool timeout. <At>Owen</At> OK to roll back?
              <span className="mt-2 flex gap-1.5">
                <MiniButton>Roll back</MiniButton>
                <MiniButton kind="soft">Not now</MiniButton>
              </span>
            </Msg>
          </div>
        </div>
      </Win>

      <Win
        dark
        title={
          <>
            <SquareTerminal className="size-3" /> juno@office-mac-mini: ~/checkout
          </>
        }
        className="md:absolute md:top-[6%] md:right-[4%] md:w-[53%]"
        bodyClassName="h-[214px] px-3.5 py-3 font-mono text-[11.5px] leading-[1.7]"
      >
        {lines.slice(0, shown).map((l, i) => (
          <p
            key={i}
            className={cn(
              "truncate",
              l.kind === "cmd" && "text-[#e9e7e3]",
              l.kind === "dim" && "text-white/35",
              l.kind === "warn" && "text-[#f0b45a]",
              l.kind === "ok" && "text-[#7ccf9a]",
              !l.kind && "text-white/60",
            )}
          >
            {l.kind === "cmd" ? <span className="text-white/35">$ </span> : null}
            {l.t}
          </p>
        ))}
        {!asked ? <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-white/70" /> : null}
      </Win>

      <Win
        dots
        title={
          <>
            <Globe className="size-3" /> Agent browser
          </>
        }
        className="md:absolute md:right-[9%] md:bottom-[6%] md:w-[44%]"
        bodyClassName="p-0"
      >
        <div className="flex h-7 items-center gap-1.5 border-b border-hair bg-fog/60 px-2.5 text-[11px] text-ink-3">
          <Lock className="size-2.5" /> grafana.northwind.dev/d/checkout
        </div>
        <div className="px-3 pt-2.5 pb-3">
          <p className="flex items-center justify-between text-[11px] text-ink-3">
            <span className="font-medium text-ink">checkout · 5xx per minute</span>
            <span className="text-[#c2412f]">▲ 14:02</span>
          </p>
          <svg viewBox="0 0 260 64" className="mt-2 h-16 w-full" aria-hidden>
            <defs>
              <linearGradient id="v2-err" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#c2412f" stopOpacity="0.22" />
                <stop offset="1" stopColor="#c2412f" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 58 L40 57 L80 58 L112 57 L124 22 L140 12 L160 16 L180 9 L200 14 L220 10 L260 12 L260 64 L0 64Z" fill="url(#v2-err)" />
            <path d="M0 58 L40 57 L80 58 L112 57 L124 22 L140 12 L160 16 L180 9 L200 14 L220 10 L260 12" fill="none" stroke="#c2412f" strokeWidth="1.5" />
            <line x1="118" x2="118" y1="0" y2="64" stroke="#141414" strokeDasharray="2 3" strokeOpacity="0.35" />
          </svg>
        </div>
      </Win>
    </div>
  );
}
