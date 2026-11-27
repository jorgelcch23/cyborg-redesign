"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Check,
  Cpu,
  Eye,
  FileText,
  GitMerge,
  GitPullRequest,
  ListTree,
  Monitor,
  Moon,
  PenLine,
  Search,
  Send,
  SlidersHorizontal,
  SquareTerminal,
  TriangleAlert,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentAvatar, AgentBadge, HumanAvatar, StatusDot } from "@/components/ui/people";
import { BrandIcon } from "@/components/ui/brand";

/** What the agent says in #launch at that level. */
type Example =
  | { kind: "exchange"; who: string; ask: string; reply: string }
  | { kind: "note"; time: string; text: string; yes?: string };

/** `work` (v7): what the agent gets done at that level, step by step, instead of what it says. */
type Step = { icon: ReactNode; text: string; state: "done" | "run" | "wait" | "idle"; ask?: string };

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
  example: Example;
  work: Step[];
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
    example: {
      kind: "exchange",
      who: "Maya",
      ask: "@Iris what's our refund window?",
      reply: "30 days from purchase. Source: billing-policy.md, line 12.",
    },
    work: [
      { icon: <Search />, text: "Searched billing-policy.md and 40 help articles", state: "done" },
      { icon: <FileText />, text: "Gave Maya the refund window: 30 days, with the source", state: "done" },
      { icon: <Moon />, text: "Can't edit or run anything. Waits for the next question.", state: "idle" },
    ],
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
    example: { kind: "note", time: "2:31 PM", text: "Launch post draft 3 is ready. Want me to post it to #launch?", yes: "Yes, post it" },
    work: [
      { icon: <FileText />, text: "Pulled the launch notes from Notion", state: "done" },
      { icon: <PenLine />, text: "Wrote the launch post, draft 3 · 1,240 words", state: "done" },
      { icon: <Send />, text: "Wants to post it to the blog", state: "wait", ask: "Approve" },
    ],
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
    example: {
      kind: "note",
      time: "2:31 PM",
      text: "The login test failed on main twice today. Want me to find out why?",
      yes: "Yes, look into it",
    },
    work: [
      { icon: <TriangleAlert />, text: "Spotted the login test failing on main, twice today", state: "done" },
      { icon: <SquareTerminal />, text: "Reproduced it on Mac Ultra: an expired test token", state: "done" },
      { icon: <GitPullRequest />, text: "Opened #831 with the fix", state: "wait", ask: "Review" },
    ],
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
    example: {
      kind: "note",
      time: "10:42 AM",
      text: "Split CYBORG-512 into four parts. Apex, Nova, Rhys and Quinn are on it across three computers. I'll merge and report back here.",
    },
    work: [
      { icon: <ListTree />, text: "Split CYBORG-512 into four tasks", state: "done" },
      { icon: <Monitor />, text: "Started Apex, Nova, Rhys and Quinn on three computers", state: "done" },
      { icon: <GitMerge />, text: "Merging their work · 3 of 4 back", state: "run" },
    ],
  },
];

/** The steps rise in one after another when the level changes, so it reads as work happening. */
function Doing({ steps, live }: { steps: Step[]; live: boolean }) {
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li
          key={s.text}
          className={cn("flex min-h-7 items-center gap-2.5 text-[13px]", live && "animate-rise")}
          style={live ? { animationDelay: `${150 + i * 280}ms` } : undefined}
        >
          <span
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-md [&_svg]:size-3.5",
              s.state === "done" && "bg-green-soft text-green",
              s.state === "run" && "bg-blue-soft text-blue",
              s.state === "wait" && "bg-amber-soft text-amber",
              s.state === "idle" && "bg-sand-2 text-ink-4",
            )}
          >
            {s.icon}
          </span>
          <span className={cn("min-w-0 flex-1 leading-snug", s.state === "idle" ? "text-ink-4" : "text-ink-2")}>{s.text}</span>
          {s.state === "wait" && s.ask ? (
            <span className="inline-flex h-7 shrink-0 items-center rounded-full bg-ink px-3 text-xs font-medium text-white">{s.ask}</span>
          ) : null}
          {s.state === "run" ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-blue">
              <span className="size-1.5 animate-pulse rounded-full bg-blue" /> Working
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function Typing() {
  return (
    <span className="mt-1 inline-flex h-6 animate-rise items-center gap-1 rounded-full bg-sand-2 px-2.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-typing rounded-full bg-ink-3" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </span>
  );
}

/**
 * `live` lets the message arrive like a real one: the agent types for a
 * moment, then the text rises in and the buttons pop in after it.
 */
function Message({ agent, example, live, fresh }: { agent: string; example: Example; live: boolean; fresh: boolean }) {
  const [typing, setTyping] = useState(live && fresh);
  useEffect(() => {
    if (!typing) return;
    const id = setTimeout(() => setTyping(false), example.kind === "exchange" ? 1500 : 1100);
    return () => clearTimeout(id);
  }, [typing, example.kind]);

  if (example.kind === "exchange") {
    return (
      <div className="space-y-2.5 text-[13px]">
        <div className={cn("flex gap-2.5", live && "animate-rise")}>
          <HumanAvatar name={example.who} />
          <div>
            <p className="font-semibold text-ink">{example.who}</p>
            <p className="text-ink-2">
              <span className="rounded bg-blue-soft px-0.5 text-blue">@{agent}</span>
              {example.ask.replace(`@${agent}`, "")}
            </p>
          </div>
        </div>
        <div className={cn("flex gap-2.5", live && "animate-rise [animation-delay:300ms]")}>
          <AgentAvatar name={agent} />
          <div>
            <p className="flex items-center gap-1.5 font-semibold text-ink">
              {agent} <AgentBadge />
            </p>
            {typing ? <Typing /> : <p className={cn("text-ink-2", live && "animate-rise")}>{example.reply}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex gap-2.5", live && "animate-rise")}>
      <AgentAvatar name={agent} />
      <div className="min-w-0 text-[13px]">
        <p className="flex items-center gap-1.5">
          <span className="font-semibold text-ink">{agent}</span>
          <AgentBadge />
          <span className="text-[11px] text-ink-4">{example.time}</span>
        </p>
        {typing ? (
          <Typing />
        ) : (
          <>
            <p className={cn("mt-0.5 leading-[1.45] text-ink-2", live && "animate-rise")}>{example.text}</p>
            {example.yes ? (
              <div className="mt-2 flex gap-1.5">
                <span
                  className={cn(
                    "inline-flex h-7 items-center rounded-full bg-ink px-3 text-xs font-medium text-white",
                    live && "animate-pop [animation-delay:350ms]",
                  )}
                >
                  {example.yes}
                </span>
                <span
                  className={cn(
                    "inline-flex h-7 items-center rounded-full bg-sand-2 px-3 text-xs font-medium text-ink-2",
                    live && "animate-pop [animation-delay:440ms]",
                  )}
                >
                  Not now
                </span>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

/** Inverse of an ease-in-out cubic: when, in 0–1 of the slide, the knob passes `p` of the way. */
function passedAt(p: number) {
  return p < 0.5 ? Math.cbrt(p / 4) : 1 - Math.cbrt(2 * (1 - p)) / 2;
}

const SLIDE = 700;

type Move = { from: number; to: number; n: number };
/** One level up, back to Basic after Autonomous. */
const up = (m: Move): Move => ({ from: m.to, to: (m.to + 1) % levels.length, n: m.n + 1 });

/*
 * `live` (on /v4): instead of the level just switching, a "You" cursor grabs
 * the knob and drags it up to the next level, and the cards below change
 * piece by piece. Only the rows that change animate, so it is easy to see
 * what the new level unlocks. Clicking a level stops the loop.
 */
export function AutonomyDial({ live = false, work = false }: { live?: boolean; work?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [move, setMove] = useState({ from: 0, to: 0, n: 0 });
  const [touched, setTouched] = useState(false);
  const [hand, setHand] = useState<"off" | "on" | "drag" | "let">("off");
  const idx = move.to;


  useEffect(() => {
    if (live || !inView || reduced || touched) return;
    const id = setInterval(() => setMove(up), 4200);
    return () => clearInterval(id);
  }, [live, inView, reduced, touched]);

  useEffect(() => {
    if (!live || !inView || reduced || touched) return;
    const hold = { off: 3600, on: 550, drag: SLIDE + 100, let: 450 }[hand];
    const id = setTimeout(() => {
      if (hand === "off") setHand("on");
      else if (hand === "on") {
        setHand("drag");
        setMove(up);
      } else if (hand === "drag") setHand("let");
      else setHand("off");
    }, hold);
    return () => clearTimeout(id);
  }, [live, inView, reduced, touched, hand]);

  const l = levels[idx]!;
  const f = idx / (levels.length - 1);

  /** When the sliding knob reaches dot `i`, so the dots fill (or empty) as it passes. */
  const dotDelay = (i: number) => {
    const { from, to } = move;
    if (from === to) return 0;
    const p = to > from ? (i - from) / (to - from) : (from - i) / (from - to);
    return p > 0 && p <= 1 ? Math.round(passedAt(p) * SLIDE) - 60 : 0;
  };

  return (
    <div ref={ref} className="rounded-[var(--radius-frame)] border border-line bg-sand-2/70 bg-dots p-3 sm:p-5">
      {/* dial */}
      <div className="rounded-xl bg-white p-3 shadow-card sm:p-4">
        <div className="flex items-center justify-between text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink-2">
            <SlidersHorizontal className="size-3.5" /> Autonomy
          </span>
          <span key={live ? l.key : undefined} className={cn("text-ink-3", live && "animate-rise")}>
            {l.hint}
          </span>
        </div>
        <div className="relative mt-4 px-2">
          <div className="h-1 rounded-full bg-sand-3">
            <div
              className={cn(
                "h-full rounded-full bg-ink transition-[width]",
                live ? "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]" : "duration-500",
              )}
              style={{ width: `${f * 100}%` }}
            />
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
                  setMove((m) => ({ from: m.to, to: i, n: m.n + 1 }));
                  setTouched(true);
                  setHand("off");
                }}
                className={cn(
                  "size-[18px] rounded-full border-2 transition-colors",
                  i <= idx ? "border-ink bg-ink" : "border-line-2 bg-white hover:border-ink-4",
                  i === idx && "ring-4 ring-ink/10",
                )}
                style={live ? { transitionDelay: `${dotDelay(i)}ms` } : undefined}
              />
            ))}
          </div>

          {live ? (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute -top-[7px] size-[18px] rounded-full bg-ink ring-4 transition-[left,scale,box-shadow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
                hand === "drag" ? "scale-115 ring-ink/20" : "ring-ink/10",
              )}
              style={{ left: `calc((100% - 18px) * ${f})` }}
            >
              <span className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-white" />
              <span
                className={cn(
                  "absolute top-[9px] left-[9px] transition-[opacity,translate] duration-300",
                  hand === "off" ? "translate-x-3 translate-y-3 opacity-0" : "opacity-100",
                )}
              >
                <svg
                  width="15"
                  height="18"
                  viewBox="0 0 15 18"
                  className={cn(
                    "block origin-top-left drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.3)] transition-transform duration-150",
                    hand === "drag" && "scale-85",
                  )}
                >
                  <path d="M1.2 1.2v13.6l3.6-3.3 2.5 5.4 2.6-1.2-2.5-5.3h5z" fill="var(--color-ink)" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                <span
                  className={cn(
                    "absolute top-[16px] rounded-full bg-ink px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-white shadow-btn",
                    idx === levels.length - 1 ? "right-[6px]" : "left-[10px]",
                  )}
                >
                  You
                </span>
              </span>
            </span>
          ) : null}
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
              style={live && i === idx ? { transitionDelay: `${SLIDE - 200}ms` } : undefined}
            >
              {lv.label}
            </span>
          ))}
        </div>
      </div>

      {/* agent profile at this level */}
      <div
        key={live ? undefined : l.key}
        className={cn("mt-2.5 grid gap-2.5 sm:mt-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]", !live && "animate-rise")}
      >
        <div className="rounded-xl bg-white p-4 shadow-card">
          <div className="flex items-center gap-3">
            <AgentAvatar key={live ? l.agent : undefined} name={l.agent} size="lg" className={live ? "animate-pop" : undefined} />
            <div key={live ? l.key : undefined} className={cn("min-w-0", live && "animate-rise")}>
              <p className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                {l.agent} <AgentBadge />
              </p>
              <p className="text-[12px] text-ink-3">{l.role}</p>
            </div>
          </div>
          <dl className="mt-3.5 divide-y divide-line rounded-lg border border-line text-[12px]">
            <Def icon={<BrandIcon name="claude" size={12} />} term="Model" value="Claude Opus 5.5" />
            <Def icon={<Eye className="size-3" />} term="Mode" value={l.mode} live={live} delay={80} />
            <Def icon={<Monitor className="size-3" />} term="Machine" value={l.machine} live={live} delay={160} />
            <Def icon={<Cpu className="size-3" />} term="Speaks" value={l.speaks} live={live} delay={240} />
          </dl>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-card">
          <p className="text-[11px] font-medium tracking-[0.06em] text-ink-3 uppercase">On its own it can</p>
          <ul className="mt-3 space-y-2 text-[12.5px]">
            {l.can.map(([what, ok], i) => (
              <li
                key={live ? i : what}
                className={cn("flex items-center gap-2", ok ? "text-ink" : "text-ink-4", live && "transition-colors duration-300")}
                style={live ? { transitionDelay: `${200 + i * 110}ms` } : undefined}
              >
                <span
                  key={live ? String(ok) : undefined}
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full",
                    ok ? "bg-green-soft text-green" : "bg-sand-2 text-ink-4",
                    live && "animate-pop",
                  )}
                  style={live ? { animationDelay: `${200 + i * 110}ms` } : undefined}
                >
                  {ok ? <Check className="size-2.5" strokeWidth={3} /> : <X className="size-2.5" strokeWidth={3} />}
                </span>
                {live ? (
                  <span key={what} className="animate-rise">
                    {what}
                  </span>
                ) : (
                  what
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-card md:col-span-2">
          <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-ink-3 uppercase">
            <StatusDot tone="green" pulse={live} /> {work ? `Right now · on ${l.machine}` : "In #launch"}
          </p>
          {work ? (
            <div key={live ? l.key : undefined} className={live ? "min-h-[104px]" : undefined}>
              <Doing steps={l.work} live={live && move.n > 0 && !reduced} />
            </div>
          ) : live ? (
            <div className="min-h-[92px]">
              <Message key={l.key} agent={l.agent} example={l.example} live fresh={move.n > 0 && !reduced} />
            </div>
          ) : (
            <Message agent={l.agent} example={l.example} live={false} fresh={false} />
          )}
        </div>
      </div>
    </div>
  );
}

function Def({ icon, term, value, live, delay = 0 }: { icon: ReactNode; term: string; value: string; live?: boolean; delay?: number }) {
  return (
    <div className="flex items-center gap-2 px-2.5 py-2">
      <span className="grid size-4 place-items-center text-ink-3">{icon}</span>
      <dt className="shrink-0 whitespace-nowrap text-ink-3">{term}</dt>
      <dd
        key={live ? value : undefined}
        className={cn("ml-auto min-w-0 truncate text-right font-medium text-ink", live && "animate-rise")}
        style={live ? { animationDelay: `${delay}ms` } : undefined}
      >
        {value}
      </dd>
    </div>
  );
}
