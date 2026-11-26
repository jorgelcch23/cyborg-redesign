"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentAvatar, AgentBadge } from "@/components/ui/people";

const models = [
  { name: "Claude", via: "subscription", glyph: "✳" },
  { name: "Codex", via: "subscription", glyph: "◎" },
  { name: "Gemini", via: "API key", glyph: "✦" },
  { name: "Grok", via: "API key", glyph: "⊘" },
  { name: "Self hosted", via: "your GPU", glyph: "▣" },
];

const ROW = 52;
const H = ROW * models.length;

export function ModelSwitcher() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % models.length), 2600);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const m = models[active];

  return (
    <div ref={ref} className="relative">
      {/* mobile: chips */}
      <div className="mb-3 flex flex-wrap gap-1.5 sm:hidden">
        {models.map((x, i) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] tracking-wide uppercase ring-1 ring-inset",
              i === active ? "bg-ink text-white ring-ink" : "bg-white text-ink-3 ring-line",
            )}
          >
            {x.glyph} {x.name}
          </button>
        ))}
      </div>

      <div className="grid items-center sm:grid-cols-[132px_1fr_236px]">
        {/* model list */}
        <ul className="hidden sm:block" style={{ height: H }}>
          {models.map((x, i) => (
            <li key={x.name} style={{ height: ROW }} className="flex items-center">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className="group flex items-center gap-2.5"
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-lg border text-sm transition-all duration-300",
                    i === active ? "border-ink bg-white text-[#c8643b] shadow-card" : "border-line bg-white/70 text-ink-4",
                  )}
                >
                  {x.glyph}
                </span>
                <span
                  className={cn(
                    "font-mono text-[11px] tracking-[0.06em] uppercase transition-colors",
                    i === active ? "text-ink" : "text-ink-4 group-hover:text-ink-3",
                  )}
                >
                  {x.name}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* wires */}
        <svg
          aria-hidden
          viewBox={`0 0 100 ${H}`}
          preserveAspectRatio="none"
          className="hidden w-full sm:block"
          style={{ height: H }}
        >
          {models.map((x, i) => {
            const y = i * ROW + ROW / 2;
            const d = `M0 ${y} C 55 ${y}, 45 ${H / 2}, 100 ${H / 2}`;
            const on = i === active;
            return (
              <path
                key={x.name}
                d={d}
                fill="none"
                vectorEffect="non-scaling-stroke"
                stroke={on ? "#1a1815" : "#dddad6"}
                strokeWidth={on ? 1.6 : 1}
                strokeDasharray={on ? "2 4" : undefined}
                strokeLinecap="round"
                className={cn("transition-[stroke] duration-300", on && "[animation:dash_1s_linear_infinite]")}
              />
            );
          })}
          <style>{`@keyframes dash{to{stroke-dashoffset:-12}}`}</style>
        </svg>

        {/* agent card */}
        <div className="rounded-xl bg-white p-3.5 shadow-float">
          <div className="flex items-center gap-2.5">
            <AgentAvatar name="Nova" size="lg" />
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                Nova <AgentBadge />
              </div>
              <div className="text-xs text-ink-3">Researcher · @nova</div>
            </div>
          </div>
          <div className="mt-3 rounded-lg border border-ink/80 px-2.5 py-2">
            <div className="font-mono text-[9px] tracking-[0.08em] text-ink-4 uppercase">Model</div>
            <div key={m.name} className="mt-0.5 flex animate-rise items-center justify-between text-[13px]">
              <span className="flex items-center gap-1.5 font-medium text-ink">
                <span className="text-[#c8643b]">{m.glyph}</span> {m.name}
              </span>
              <span className="text-[11px] text-ink-3">{m.via}</span>
            </div>
          </div>
          <dl className="mt-2 divide-y divide-line text-xs">
            {[
              ["Job", "Market research"],
              ["Owner", "Ana"],
              ["Memory", "1.1k notes"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center gap-2 py-1.5">
                <dt className="w-14 font-mono text-[9px] tracking-[0.08em] text-ink-4 uppercase">{k}</dt>
                <dd className="flex-1 text-ink">{v}</dd>
                <Check className="size-3.5 text-green" />
              </div>
            ))}
          </dl>
          <div className="mt-2 flex items-center gap-2 rounded-md bg-ink px-2.5 py-1.5 font-mono text-[10px] text-cream">
            <span className="size-1.5 rounded-full bg-[#5fd08a]" />
            context kept · job unchanged
          </div>
        </div>
      </div>
    </div>
  );
}
