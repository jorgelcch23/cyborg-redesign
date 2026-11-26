"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Activity, Cpu, Laptop, Monitor, Server, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-in-view";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { WorkspaceApp } from "@/components/mockups/workspace-app";
import { Canvas } from "./canvas";
import { FitWidth } from "./fit-width";
import { useStep } from "./use-step";
import { Display, PillLink, QuietLink, Wrap } from "./ui";

/*
 * One face per kind of teammate, cycling: a person, an agent, a computer.
 * Together they spell the headline's "one team".
 */
const humans = ["Ana", "Theo", "Maya", "Seb"];
const agents: BrandName[] = ["claude", "codex", "gemini", "cursor"];
const computers = [Laptop, Server, Cpu, Monitor];

function Slot({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <span
      title={label}
      className={cn(
        "relative -ml-[0.16em] inline-grid size-[0.82em] place-items-center overflow-hidden rounded-full ring-[3px] ring-mist first:ml-0",
        className,
      )}
    >
      {children}
    </span>
  );
}

function FaceStack() {
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setTick((t) => t + 1), 2600);
    return () => clearInterval(id);
  }, [reduced]);

  // stagger: each slot flips on its own beat of a 3-step cycle
  const at = (slot: number) => Math.floor((tick + (2 - slot)) / 3);
  const h = humans[at(0) % humans.length];
  const a = agents[at(1) % agents.length];
  const C = computers[at(2) % computers.length];

  return (
    <span aria-hidden className="mx-[0.12em] inline-flex translate-y-[0.1em] items-center align-baseline">
      <Slot label="A person" className="bg-fog">
        <span key={h} className="grid size-full place-items-center animate-glitch-in [&>span]:!size-full">
          <HumanAvatar name={h} size="xl" />
        </span>
      </Slot>
      <Slot label="An agent" className="bg-[#f4efe8]">
        <span key={a} className="grid size-full place-items-center animate-glitch-in">
          <BrandIcon name={a} size={30} className="size-[0.42em]" />
        </span>
      </Slot>
      <Slot label="A computer" className="bg-[#161616] text-white">
        <span key={at(2)} className="grid size-full place-items-center animate-glitch-in">
          <C className="size-[0.36em]" strokeWidth={1.6} />
        </span>
      </Slot>
    </span>
  );
}

export function HeroV2() {
  return (
    <section className="pt-16 pb-14 sm:pt-24 sm:pb-20">
      <Wrap className="text-center">
        <Display as="h1" className="mx-auto max-w-[1000px]">
          Humans, agents and computers.
          <br />
          One <FaceStack /> team.
        </Display>
        <p className="mx-auto mt-6 max-w-[480px] text-[17px] leading-[1.55] text-pretty text-ink-3 sm:text-[18px]">
          One workspace for your people, their AI agents and every computer you own. Laptops, machines that run 24/7
          and cloud agents, with permissions you control.
        </p>
        <div className="mt-8 flex justify-center">
          <PillLink href={site.earlyAccess}>Get early access</PillLink>
        </div>
        <p className="mt-4 text-[14px] text-ink-4">
          $20 per person, agents unlimited. <QuietLink href="/v2/pricing">See pricing</QuietLink>
        </p>
      </Wrap>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The app, wide, on a soft rose wash                                   */
/* ------------------------------------------------------------------ */

// design size of the window; FitWidth scales it to the canvas
const APP_W = 1320;
const APP_H = 780;

const session: { t: string; kind?: "cmd" | "ok" | "dim" | "wait" }[] = [
  { t: "pnpm test --filter offline-sync", kind: "cmd" },
  { t: "✓ 214 passed · 3.2s", kind: "ok" },
  { t: "gh pr merge 812 --squash", kind: "cmd" },
  { t: "waiting for Theo to approve…", kind: "wait" },
  { t: "✓ merged #812 into main", kind: "ok" },
  { t: "pnpm deploy --env staging", kind: "cmd" },
  { t: "building web, sync-worker", kind: "dim" },
  { t: "✓ offline sync is live on staging", kind: "ok" },
];

/** A live session docked beside the channel: the work behind Apex's messages. */
function SessionPanel() {
  const [ref, step] = useStep(session.length + 2, (s) => (s >= session.length ? 2600 : s === 3 ? 1800 : 1000));
  const shown = Math.min(step + 1, session.length);

  return (
    <aside ref={ref} aria-label="Collab session" className="flex w-[340px] shrink-0 flex-col border-l border-line bg-white">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
        <Activity className="size-3.5 text-[#2f9a58]" />
        <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">Collab session</span>
        <X className="ml-auto size-3.5 text-ink-3" />
      </header>

      <div className="flex items-center gap-2.5 px-4 pt-4">
        <AgentAvatar name="Apex" size="md" />
        <div className="min-w-0 text-[12.5px] leading-4">
          <p className="font-semibold text-ink">Apex</p>
          <p className="text-ink-3">on Mac-mini-2 · as Theo</p>
        </div>
        <span className="ml-auto inline-flex h-5 items-center gap-1 rounded-full bg-[#eaf6ee] px-2 text-[10.5px] font-medium text-[#1f7a45]">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-[#2f9a58]" /> Live
        </span>
      </div>

      <div className="mt-4 flex gap-1 px-4 text-[12px]">
        <span className="rounded-md bg-sand-2 px-2 py-1 font-medium text-ink">Terminal</span>
        <span className="px-2 py-1 text-ink-3">Browser</span>
        <span className="px-2 py-1 text-ink-3">Files</span>
      </div>

      <div className="mx-4 mt-2.5 flex-1 overflow-hidden rounded-[10px] bg-[#161616] px-3.5 py-3 font-mono text-[11.5px] leading-[1.8]">
        {session.slice(0, shown).map((l, i) => (
          <p
            key={i}
            className={cn(
              "truncate",
              l.kind === "cmd" && "text-[#e9e7e3]",
              l.kind === "ok" && "text-[#7ccf9a]",
              l.kind === "dim" && "text-white/40",
              l.kind === "wait" && "text-[#f0b45a]",
            )}
          >
            {l.kind === "cmd" ? <span className="text-white/35">$ </span> : null}
            {l.t}
          </p>
        ))}
        {shown < session.length ? <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-white/70" /> : null}
      </div>

      <div className="flex items-center gap-2 px-4 pt-3.5 pb-4">
        <span className="flex -space-x-1.5">
          <HumanAvatar name="Ana" size="sm" className="ring-2 ring-white" />
          <HumanAvatar name="Theo" size="sm" className="ring-2 ring-white" />
        </span>
        <span className="text-[12px] text-ink-3">Ana and Theo are watching</span>
        <span className="ml-auto inline-flex h-7 items-center rounded-lg bg-ink px-3 text-[12px] font-medium text-white">Take over</span>
      </div>
    </aside>
  );
}

export function ProductCanvas() {
  return (
    <section aria-label="The Cyborg workspace" className="pb-14">
      <Wrap>
        {/*
         * Phones and tablets keep the window at a readable minimum scale and
         * crop it off the right and bottom edges, like a screenshot.
         */}
        <Canvas tone="rose" className="h-[460px] pt-8 pl-6 sm:h-[560px] sm:pt-12 sm:pl-12 lg:h-auto lg:p-[72px]">
          <FitWidth width={APP_W} height={APP_H} min={0.62}>
            <div className="relative size-full overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_40px_90px_-30px_rgb(60_20_10/0.45)]">
              <span aria-hidden className="absolute top-[15px] left-4 z-10 flex gap-[6px]">
                <span className="size-[11px] rounded-full bg-[#ff5f57]" />
                <span className="size-[11px] rounded-full bg-[#febc2e]" />
                <span className="size-[11px] rounded-full bg-[#28c840]" />
              </span>
              <WorkspaceApp height={APP_H} aside={<SessionPanel />} />
            </div>
          </FitWidth>
        </Canvas>
      </Wrap>
    </section>
  );
}
