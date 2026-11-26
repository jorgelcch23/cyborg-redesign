"use client";

import { useEffect, useState } from "react";
import { Check, Cpu, Eye, Monitor, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentAvatar, AgentBadge, HumanAvatar, StatusDot } from "@/components/ui/people";
import { BrandIcon } from "@/components/ui/brand";

type Level = {
  key: string;
  label: string;
  hint: string;
  agent: string;
  role: string;
  machine: string;
  mode: string;
  speaks: string;
  can: [string, boolean][];
  example: React.ReactNode;
};

const levels: Level[] = [
  {
    key: "basic",
    label: "Basic",
    hint: "Answers when asked",
    agent: "Iris",
    role: "Support",
    machine: "Ana's MacBook Pro",
    mode: "Read only",
    speaks: "When @mentioned",
    can: [
      ["Answer questions", true],
      ["Edit files", false],
      ["Run commands", false],
      ["Start other agents", false],
      ["Merge or deploy alone", false],
    ],
    example: (
      <Exchange
        ask={{ who: "Maya", text: "@Iris what's our refund window?" }}
        reply="30 days from purchase. Source: billing-policy.md, line 12."
        agent="Iris"
      />
    ),
  },
  {
    key: "assistant",
    label: "Assistant",
    hint: "Helps in its threads",
    agent: "Juno",
    role: "Marketing",
    machine: "Mac-mini-2",
    mode: "Ask before edits",
    speaks: "In its own threads",
    can: [
      ["Answer questions", true],
      ["Edit files, if approved", true],
      ["Run commands", false],
      ["Start other agents", false],
      ["Merge or deploy alone", false],
    ],
    example: <Proposal agent="Juno" text="Launch post draft 3 is ready. Want me to post it to #launch?" yes="Yes, post it" />,
  },
  {
    key: "active",
    label: "Active",
    hint: "Finds work, asks first",
    agent: "Apex",
    role: "Engineer",
    machine: "Mac Ultra",
    mode: "Auto-accept edits",
    speaks: "When it spots work",
    can: [
      ["Answer questions", true],
      ["Edit files", true],
      ["Run commands", true],
      ["Start other agents", false],
      ["Merge or deploy alone", false],
    ],
    example: <Proposal agent="Apex" text="The login test failed on main twice today. Want me to find out why?" yes="Yes, look into it" />,
  },
  {
    key: "autonomous",
    label: "Autonomous",
    hint: "Plans and runs on its own",
    agent: "Atlas",
    role: "PM",
    machine: "Mac Ultra",
    mode: "Full access",
    speaks: "To move work along",
    can: [
      ["Answer questions", true],
      ["Edit files", true],
      ["Run commands", true],
      ["Start other agents", true],
      ["Merge or deploy alone", false],
    ],
    example: (
      <div className="flex gap-2.5">
        <AgentAvatar name="Atlas" size="md" />
        <div className="min-w-0 text-[13px]">
          <p className="flex items-center gap-1.5">
            <span className="font-semibold text-ink">Atlas</span>
            <AgentBadge />
            <span className="text-[11px] text-ink-4">10:42 AM</span>
          </p>
          <p className="mt-0.5 leading-[1.45] text-ink-2">
            Split CYBORG-512 into four parts. Apex, Nova, Rhys and Quinn are on it across three computers. I&apos;ll merge
            and report back here.
          </p>
        </div>
      </div>
    ),
  },
];

function Exchange({ ask, reply, agent }: { ask: { who: string; text: string }; reply: string; agent: string }) {
  return (
    <div className="space-y-2.5 text-[13px]">
      <div className="flex gap-2.5">
        <HumanAvatar name={ask.who} />
        <div>
          <p className="font-semibold text-ink">{ask.who}</p>
          <p className="text-ink-2">
            <span className="rounded bg-blue-soft px-0.5 text-blue">@{agent}</span>
            {ask.text.replace(`@${agent}`, "")}
          </p>
        </div>
      </div>
      <div className="flex gap-2.5">
        <AgentAvatar name={agent} />
        <div>
          <p className="flex items-center gap-1.5 font-semibold text-ink">
            {agent} <AgentBadge />
          </p>
          <p className="text-ink-2">{reply}</p>
        </div>
      </div>
    </div>
  );
}

function Proposal({ agent, text, yes }: { agent: string; text: string; yes: string }) {
  return (
    <div className="flex gap-2.5">
      <AgentAvatar name={agent} />
      <div className="min-w-0 text-[13px]">
        <p className="flex items-center gap-1.5">
          <span className="font-semibold text-ink">{agent}</span>
          <AgentBadge />
          <span className="text-[11px] text-ink-4">2:31 PM</span>
        </p>
        <p className="mt-0.5 leading-[1.45] text-ink-2">{text}</p>
        <div className="mt-2 flex gap-1.5">
          <span className="inline-flex h-7 items-center rounded-full bg-ink px-3 text-xs font-medium text-white">{yes}</span>
          <span className="inline-flex h-7 items-center rounded-full bg-sand-2 px-3 text-xs font-medium text-ink-2">Not now</span>
        </div>
      </div>
    </div>
  );
}

export function AutonomyDial() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || reduced || touched) return;
    const id = setInterval(() => setIdx((n) => (n + 1) % levels.length), 4200);
    return () => clearInterval(id);
  }, [inView, reduced, touched]);

  const l = levels[idx];
  const fill = (idx / (levels.length - 1)) * 100;

  return (
    <div ref={ref} className="rounded-[var(--radius-frame)] border border-line bg-sand-2/70 bg-dots p-3 sm:p-5">
      {/* dial */}
      <div className="rounded-xl bg-white p-3 shadow-card sm:p-4">
        <div className="flex items-center justify-between text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink-2">
            <SlidersHorizontal className="size-3.5" /> Autonomy
          </span>
          <span className="text-ink-3">{l.hint}</span>
        </div>
        <div className="relative mt-4 px-2">
          <div className="h-1 rounded-full bg-sand-3">
            <div className="h-full rounded-full bg-ink transition-[width] duration-500" style={{ width: `${fill}%` }} />
          </div>
          <div role="radiogroup" aria-label="Agent autonomy" className="absolute inset-x-0 -top-[7px] flex justify-between">
            {levels.map((lv, i) => (
              <button
                key={lv.key}
                type="button"
                role="radio"
                aria-checked={i === idx}
                aria-label={`${lv.label}: ${lv.hint}`}
                onClick={() => {
                  setIdx(i);
                  setTouched(true);
                }}
                className={cn(
                  "size-[18px] rounded-full border-2 transition-colors",
                  i <= idx ? "border-ink bg-ink" : "border-line-2 bg-white hover:border-ink-4",
                  i === idx && "ring-4 ring-ink/10",
                )}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 text-[11.5px] sm:text-[12.5px]">
          {levels.map((lv, i) => (
            <span
              key={lv.key}
              className={cn(
                "transition-colors",
                i === 0 ? "text-left" : i === levels.length - 1 ? "text-right" : "text-center",
                i === idx ? "font-medium text-ink" : "text-ink-3",
              )}
            >
              {lv.label}
            </span>
          ))}
        </div>
      </div>

      {/* agent profile at this level */}
      <div key={l.key} className="mt-2.5 grid animate-rise gap-2.5 sm:mt-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="rounded-xl bg-white p-4 shadow-card">
          <div className="flex items-center gap-3">
            <AgentAvatar name={l.agent} size="lg" />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                {l.agent} <AgentBadge />
              </p>
              <p className="text-[12px] text-ink-3">{l.role}</p>
            </div>
          </div>
          <dl className="mt-3.5 divide-y divide-line rounded-lg border border-line text-[12px]">
            <Def icon={<BrandIcon name="claude" size={12} />} term="Model" value="Claude Opus 5.5" />
            <Def icon={<Eye className="size-3" />} term="Mode" value={l.mode} />
            <Def icon={<Monitor className="size-3" />} term="Machine" value={l.machine} />
            <Def icon={<Cpu className="size-3" />} term="Speaks" value={l.speaks} />
          </dl>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-card">
          <p className="text-[11px] font-medium tracking-[0.06em] text-ink-3 uppercase">On its own it can</p>
          <ul className="mt-3 space-y-2 text-[12.5px]">
            {l.can.map(([what, ok]) => (
              <li key={what} className={cn("flex items-center gap-2", ok ? "text-ink" : "text-ink-4")}>
                <span
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full",
                    ok ? "bg-green-soft text-green" : "bg-sand-2 text-ink-4",
                  )}
                >
                  {ok ? <Check className="size-2.5" strokeWidth={3} /> : <X className="size-2.5" strokeWidth={3} />}
                </span>
                {what}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-card md:col-span-2">
          <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-ink-3 uppercase">
            <StatusDot tone="green" /> In #launch
          </p>
          {l.example}
        </div>
      </div>
    </div>
  );
}

function Def({ icon, term, value }: { icon: React.ReactNode; term: string; value: string }) {
  return (
    <div className="flex items-center gap-2 px-2.5 py-2">
      <span className="grid size-4 place-items-center text-ink-3">{icon}</span>
      <dt className="shrink-0 whitespace-nowrap text-ink-3">{term}</dt>
      <dd className="ml-auto min-w-0 truncate text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
