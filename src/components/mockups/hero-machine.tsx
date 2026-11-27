"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Check, GitPullRequest, Monitor, Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { Photo, PhotoDot, type PhotoName } from "@/components/ui/photo";
import { AgentAvatar, AgentBadge, HumanAvatar, StatusDot } from "@/components/ui/people";
import { LogoMark } from "@/components/site/logo";

/* ------------------------------------------------------------------ */
/* The live feed: one story at a time, told in cards                    */
/* ------------------------------------------------------------------ */
/*
 * A person asks in a channel, an agent splits the job across agents and
 * computers, one of them works where you can watch, the owner approves the
 * merge and it lands. Each card rises in from the bottom edge of the photo
 * and pushes the earlier ones up, where they dim and fade out, like a
 * channel scrolling by on top of the machine doing the work.
 */

type Worker = { agent: string; task: string; machine: string; pct: number };

type Beat = { ms: number } & (
  | { kind: "ask"; who: string; channel: string; to: string; text: string }
  | { kind: "plan"; agent: string; text: string; workers: Worker[] }
  | { kind: "live"; agent: string; text: string; meta: (n: number) => string; count: number }
  | { kind: "approve"; agent: string; text: string; pr: string; by: string }
  | { kind: "done"; text: string; meta: string; agents: string[] }
);

const beats: Beat[] = [
  {
    kind: "ask",
    ms: 1500,
    who: "Ana",
    channel: "#eng",
    to: "Apex",
    text: "checkout got slow after the last deploy. Can you take it?",
  },
  {
    kind: "plan",
    ms: 2200,
    agent: "Apex",
    text: "On it. Splitting it three ways.",
    workers: [
      { agent: "Nova", task: "Read the logs", machine: "Mac-mini-1", pct: 92 },
      { agent: "Rhys", task: "Reproduce it", machine: "Mac Ultra", pct: 74 },
      { agent: "Quinn", task: "Profile queries", machine: "NVIDIA DGX", pct: 58 },
    ],
  },
  {
    kind: "live",
    ms: 1900,
    agent: "Rhys",
    text: "Running the checkout tests",
    meta: (n) => `pnpm test · ${n} passed · 3.2s`,
    count: 214,
  },
  { kind: "approve", ms: 2000, agent: "Apex", text: "Fix is ready. Merge it?", pr: "#812 index on orders.user_id", by: "Ana" },
  { kind: "done", ms: 1700, text: "#812 merged · checkout back to 180 ms", meta: "3 agents · 3 computers · 18 min", agents: ["Nova", "Rhys", "Quinn"] },
  {
    kind: "ask",
    ms: 1500,
    who: "Theo",
    channel: "#launch",
    to: "Juno",
    text: "can you draft the launch post? Notes are in Notion.",
  },
  {
    kind: "plan",
    ms: 2200,
    agent: "Juno",
    text: "Gathering what I need first.",
    workers: [
      { agent: "Iris", task: "Pull the notes", machine: "Ana's MacBook", pct: 88 },
      { agent: "Echo", task: "Read the changelog", machine: "Mac-mini-1", pct: 70 },
      { agent: "Juno", task: "Write the draft", machine: "Mac-mini-2", pct: 46 },
    ],
  },
  {
    kind: "live",
    ms: 1900,
    agent: "Juno",
    text: "Drafting the launch post",
    meta: (n) => `draft 3 · ${n.toLocaleString("en-US")} words`,
    count: 1240,
  },
  { kind: "approve", ms: 2000, agent: "Juno", text: "Draft 3 is ready. Post it?", pr: "to #launch, as Juno", by: "Theo" },
  { kind: "done", ms: 1700, text: "Posted in #launch · 12 reactions", meta: "3 agents · 3 computers · 26 min", agents: ["Iris", "Echo", "Juno"] },
];

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const KEEP = 5;

type Entry = { id: number; beat: number };

/* the story already under way: the first two cards, drawn finished */
const START: Entry[] = [
  { id: 0, beat: 0 },
  { id: 1, beat: 1 },
];
/* with `empty`, how long the bare photo shows before the first card rises */
const FIRST_MS = 600;

/**
 * `empty` (v7) starts with no cards over the photo: the first one rises in
 * at the bottom and each new one pushes the stack higher, so the feed climbs
 * up the machine over the first few beats instead of covering it at once.
 */
function useFeed(run: boolean, empty: boolean) {
  const [log, setLog] = useState<Entry[]>(empty ? [] : START);
  const last = log.at(-1);

  useEffect(() => {
    if (!run) return;
    const t = setTimeout(
      () =>
        setLog((l) => [
          ...l.slice(-(KEEP - 1)),
          last ? { id: last.id + 1, beat: (last.beat + 1) % beats.length } : { id: 0, beat: 0 },
        ]),
      last ? beats[last.beat].ms : FIRST_MS,
    );
    return () => clearTimeout(t);
  }, [run, last]);

  return { log, initial: empty ? 0 : START.length };
}

/**
 * FLIP: after each new card lands at the bottom, every card that moved is
 * played back from where it was, so the stack glides up instead of jumping.
 */
function useRiseIn(log: Entry[]) {
  const nodes = useRef(new Map<number, HTMLElement>());
  const tops = useRef(new Map<number, number>());
  const mounted = useRef(false);

  useLayoutEffect(() => {
    const next = new Map<number, number>();
    // cards there on the first paint stay put; any card after that rises in, even the first one on an empty feed
    const first = !mounted.current;
    mounted.current = true;
    nodes.current.forEach((el, id) => {
      const top = el.offsetTop;
      next.set(id, top);
      if (first) return;
      const prev = tops.current.get(id);
      if (prev === undefined) {
        el.animate(
          [
            { transform: "translateY(56px) scale(0.94)", opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 560, easing: EASE },
        );
      } else if (prev !== top) {
        el.animate([{ transform: `translateY(${prev - top}px)` }, { transform: "none" }], { duration: 560, easing: EASE });
      }
    });
    tops.current = next;
  }, [log]);

  return (id: number) => (el: HTMLElement | null) => {
    if (!el) return;
    nodes.current.set(id, el);
    return () => {
      nodes.current.delete(id);
    };
  };
}

/* cards -------------------------------------------------------------- */

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl bg-white/93 p-2.5 shadow-float ring-1 ring-white/70 backdrop-blur-md ring-inset sm:p-3", className)}>
      {children}
    </div>
  );
}

function Who({ agent, note }: { agent: string; note?: string }) {
  return (
    <p className="flex items-center gap-1.5 text-[12.5px] leading-4">
      <span className="font-semibold text-ink">{agent}</span>
      <AgentBadge />
      {note ? <span className="truncate text-ink-3">{note}</span> : null}
    </p>
  );
}

function BeatCard({ beat, still }: { beat: Beat; still: boolean }) {
  switch (beat.kind) {
    case "ask":
      return (
        <Card>
          <div className="flex gap-2.5">
            <HumanAvatar name={beat.who} size="md" />
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline gap-1.5 text-[12.5px] leading-4">
                <span className="font-semibold text-ink">{beat.who}</span>
                <span className="text-ink-3">in {beat.channel}</span>
                <span className="ml-auto text-[10.5px] text-ink-4">now</span>
              </p>
              <p className="mt-1 text-[13px] leading-[1.4] text-pretty text-ink-2">
                <span className="rounded-[4px] bg-violet-soft px-1 font-medium text-violet">@{beat.to}</span> {beat.text}
              </p>
            </div>
          </div>
        </Card>
      );

    case "plan":
      return (
        <Card>
          <div className="flex items-center gap-2.5">
            <AgentAvatar name={beat.agent} size="md" />
            <div className="min-w-0 flex-1">
              <Who agent={beat.agent} note="· orchestrating" />
              <p className="mt-0.5 truncate text-[13px] text-ink-2">{beat.text}</p>
            </div>
          </div>
          <ul className="mt-2.5 space-y-1.5 border-t border-ink/6 pt-2.5">
            {beat.workers.map((w, i) => (
              <li
                key={w.agent + w.task}
                className="flex animate-fade-up items-center gap-2 text-[11.5px]"
                style={{ animationDelay: still ? undefined : `${150 + i * 150}ms` }}
              >
                <AgentAvatar name={w.agent} size="sm" />
                <span className="min-w-0 flex-1 truncate text-ink-2">
                  <span className="font-medium text-ink">{w.agent}</span> · {w.task}
                </span>
                <span className="hidden shrink-0 items-center gap-1 text-[10.5px] text-ink-3 min-[400px]:inline-flex">
                  <Monitor className="size-3" />
                  {w.machine}
                </span>
                <span className="h-1 w-10 shrink-0 overflow-hidden rounded-full bg-sand-3 sm:w-12">
                  <span
                    className="block h-full origin-left animate-bar rounded-full bg-blue-data"
                    style={{ width: `${w.pct}%`, animationDelay: still ? undefined : `${300 + i * 150}ms` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </Card>
      );

    case "live":
      return <LiveCard beat={beat} still={still} />;

    case "approve":
      return <ApproveCard beat={beat} still={still} />;

    case "done":
      return (
        <Card className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green-soft text-green">
            <Check className="size-3.5" strokeWidth={2.5} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] leading-[1.3] font-medium text-pretty text-ink">{beat.text}</p>
            <p className="mt-0.5 truncate text-[11px] text-ink-3">{beat.meta}</p>
          </div>
          <span className="flex shrink-0 -space-x-1">
            {beat.agents.map((a) => (
              <AgentAvatar key={a} name={a} size="sm" className="ring-2 ring-white" />
            ))}
          </span>
        </Card>
      );
  }
}

/** The card from the original hero: an agent at work, with its numbers ticking up. */
function LiveCard({ beat, still }: { beat: Extract<Beat, { kind: "live" }>; still: boolean }) {
  const [n, setN] = useState(still ? beat.count : 0);
  useEffect(() => {
    if (still) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setN(Math.round(beat.count * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [beat.count, still]);

  return (
    <Card className="flex items-center gap-3">
      <AgentAvatar name={beat.agent} size="lg" />
      <div className="min-w-0 flex-1">
        <Who agent={beat.agent} />
        <p className="mt-0.5 truncate text-[13px] leading-5 text-ink-2">{beat.text}</p>
        <p className="truncate font-mono text-[10.5px] text-ink-3 tabular">{beat.meta(n)}</p>
      </div>
      <span className="hidden h-8 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 text-xs font-medium text-white min-[420px]:inline-flex">
        <Play className="size-3 fill-current" /> Watch live
      </span>
    </Card>
  );
}

/** Risky step: the agent asks, the owner taps Approve, the button settles into a receipt. */
function ApproveCard({ beat, still }: { beat: Extract<Beat, { kind: "approve" }>; still: boolean }) {
  const [ok, setOk] = useState(still);
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setOk(true), 1000);
    return () => clearTimeout(t);
  }, [still]);

  return (
    <Card className="flex items-center gap-2.5">
      <AgentAvatar name={beat.agent} size="md" />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] leading-[1.3] font-medium text-pretty text-ink">{beat.text}</p>
        <p className="mt-0.5 flex min-w-0 items-center gap-1 text-[11px] text-ink-3">
          <GitPullRequest className="size-3 shrink-0" /> <span className="truncate">{beat.pr}</span>
        </p>
      </div>
      <span className="relative grid h-8 shrink-0 place-items-center">
        <span
          className={cn(
            "col-start-1 row-start-1 inline-flex h-8 items-center rounded-full bg-ink px-3.5 text-xs font-medium text-white transition-all duration-300",
            ok ? "scale-90 opacity-0" : "opacity-100",
            !ok && !still && "animate-[press_0.25s_0.75s_ease-in-out]",
          )}
        >
          Approve
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 inline-flex h-8 items-center gap-1.5 rounded-full bg-green-soft pr-3 pl-1 text-xs font-medium whitespace-nowrap text-green transition-all duration-300",
            ok ? "opacity-100" : "scale-90 opacity-0",
          )}
        >
          <HumanAvatar name={beat.by} size="sm" />
          <Check className="size-3" strokeWidth={2.5} /> {beat.by}
        </span>
      </span>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Hero visual                                                           */
/* ------------------------------------------------------------------ */

const fleet: { photo: PhotoName; name: string; detail: string; kind: string }[] = [
  { photo: "macbook", name: "Ana's MacBook Pro", detail: "Iris works here", kind: "Personal" },
  { photo: "rack", name: "NVIDIA DGX", detail: "Quinn and Lena · local Qwen", kind: "GPU" },
  { photo: "studio", name: "Mac Ultra", detail: "Max, Saul and Iris", kind: "Workspace" },
];

/*
 * The other computers sit under the Mac mini like a deck of cards. Every
 * card is 70px tall and tucks 24px under the one above it, so laid out flat
 * each shows a 46px row; that flat layout is the open (fanned) state and
 * reserves its own height, so opening never shifts the page.
 *
 * Closed, the back cards slide up so less of each one shows (46 → 14 → 10px)
 * and their rows fade out. Hover (mouse), or tap / Enter on the toggle,
 * fans them back out with a few px between them.
 */
/*
 * v7 swaps the deck for a strip: the team's computers in one row under the
 * photo, always visible. Mac-mini-2 (the photo) is ringed in ink. While a job
 * is split across agents, each machine that picked up a part rings blue and
 * shows that agent's face, so the strip follows the cards above it.
 */
/* `short` is the label on phones, where five full names do not fit */
const stripMachines: { photo: PhotoName; name: string; short: string; position?: string; zoom?: string }[] = [
  { photo: "deskMacs", name: "Mac-mini-2", short: "Mini-2", zoom: "scale-[2.2] origin-[34%_46%]" },
  { photo: "dedicated", name: "Mac-mini-1", short: "Mini-1", zoom: "scale-[1.7] origin-[50%_30%]" },
  { photo: "studio", name: "Mac Ultra", short: "Ultra" },
  { photo: "rack", name: "NVIDIA DGX", short: "DGX" },
  { photo: "macbook", name: "Ana's MacBook", short: "MacBook" },
];

/** Who is working on which machine while the current beat is part of a split job. */
function workersAt(beat: number): Map<string, string> {
  const b = beats[beat];
  if (b.kind !== "plan" && b.kind !== "live") return new Map();
  for (let i = beat; i >= 0; i--) {
    const p = beats[i];
    if (p.kind === "plan") return new Map(p.workers.map((w) => [w.machine, w.agent]));
  }
  return new Map();
}

function MachineStrip({ beat }: { beat: number }) {
  const working = workersAt(beat);
  return (
    <a
      href="#computers"
      aria-label="Five computers on the team, all online. See them all"
      className="relative z-20 mx-2.5 -mt-6 block rounded-[20px] bg-white px-1.5 pt-[34px] pb-3 shadow-[0_10px_22px_-12px_rgb(26_24_21/0.3)] ring-1 ring-ink/6 outline-offset-2 transition-shadow ring-inset hover:shadow-[0_14px_28px_-12px_rgb(26_24_21/0.38)] focus-visible:outline-2 focus-visible:outline-ink sm:mx-3 sm:px-2.5"
    >
      <ul aria-hidden className="grid grid-cols-5 gap-1">
        {stripMachines.map((m, i) => {
          const agent = working.get(m.name);
          return (
            <li key={m.name} className="flex min-w-0 flex-col items-center">
              <span className="relative">
                <span
                  className={cn(
                    "block rounded-full p-[2px] ring-2 transition-shadow duration-500",
                    agent ? "ring-blue-data" : i === 0 ? "ring-ink" : "ring-transparent",
                  )}
                >
                  <span className="relative block size-9 overflow-hidden rounded-full bg-sand-3 sm:size-10">
                    <Photo name={m.photo} sizes="48px" alt="" position={m.position} className={m.zoom} />
                  </span>
                </span>
                <span className="absolute bottom-[1px] left-[1px] size-2.5 rounded-full border-2 border-white bg-[#2f9a58]" />
                {agent ? (
                  <AgentAvatar
                    key={agent}
                    name={agent}
                    size="sm"
                    className="absolute -right-1.5 -bottom-1 animate-pop ring-2 ring-white"
                  />
                ) : null}
              </span>
              <span className="mt-1.5 max-w-full truncate text-[11px] leading-4 font-medium text-ink">
                <span className="sm:hidden">{m.short}</span>
                <span className="hidden sm:inline">{m.name}</span>
              </span>
              <span
                className={cn(
                  "max-w-full truncate text-[10.5px] leading-[14px] transition-colors",
                  agent ? "font-medium text-blue-data" : "text-ink-3",
                )}
              >
                {agent ? (
                  <>
                    {agent}
                    <span className="hidden sm:inline"> working</span>
                  </>
                ) : i === 0 ? (
                  "This one"
                ) : (
                  "Online"
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </a>
  );
}

const deck = [
  { card: "z-20 mx-2.5 bg-white sm:mx-3", row: "" },
  {
    card: "z-10 mx-5 bg-sand sm:mx-6 -translate-y-8 group-hover:translate-y-1 group-data-open:translate-y-1",
    row: "opacity-0 group-hover:opacity-100 group-data-open:opacity-100",
  },
  {
    card: "z-0 mx-7.5 bg-sand-2 sm:mx-9 -translate-y-17 group-hover:translate-y-2 group-data-open:translate-y-2",
    row: "opacity-0 group-hover:opacity-100 group-data-open:opacity-100",
  },
];

/**
 * Hero visual: a real machine, with the team's work playing over it. The
 * computer is the backdrop; people and agents are the cards on top.
 *
 * `inSection` is for when it sits further down the page (LiveSection on
 * /v4): the photo loads lazily and the section's scroll reveal brings it in.
 *
 * `fit` (v7) drops the fade at the top: the cards only climb a little past
 * the middle of the photo, all at full strength, and a card that no longer
 * fits leaves whole (it fades out as it slides up) instead of being cut off.
 *
 * `photo` (v7) swaps the machine behind the cards.
 *
 * `rise` (v7) drops the strip and lets the feed hang below the photo: each
 * new card comes up from under the frame's bottom edge, straddling it, and
 * pushes the earlier ones up over the machine. Use it with `fit`.
 */
type Framing = {
  position: string;
  className?: string;
  /**
   * Where "Online 24/7" points: a dot on the machine, as % of the frame, tied
   * to the badge by a line. `origin` is the same point in the photo's own box
   * (lifted by `className`), so the slow push-in is centred on the dot and the
   * machine never slides out from under it.
   */
  spot?: { x: number; y: number; origin: string };
};

const heroFraming: Partial<Record<PhotoName, Framing>> = {
  macMini: { position: "38% 50%" },
  // lifted a little so both machines stay clear of the feed once its cards stack up; the dot sits on the top edge of
  // the back machine, the one nearest the badge, so the line stays short
  deskMacs: { position: "50% 50%", className: "-top-[15%]", spot: { x: 70, y: 15.8, origin: "origin-[70%_26.8%]" } },
};

/* where the line leaves the badge, as % of the frame: always under the badge, from a phone to the widest frame */
const BADGE = { x: 84, y: 6 };

export function HeroMachine({
  inSection = false,
  fit = false,
  strip = false,
  rise = false,
  photo = "macMini",
}: {
  inSection?: boolean;
  fit?: boolean;
  strip?: boolean;
  rise?: boolean;
  photo?: PhotoName;
}) {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const feed = useFeed(visible && !reduced, fit);
  // reduced motion never runs the feed, so an empty one would stay bare: show the story under way instead
  const log = reduced && !feed.log.length ? START : feed.log;
  const initial = reduced && !feed.log.length ? START.length : feed.initial;
  const bind = useRiseIn(log);
  const framing = heroFraming[photo];
  const spot = framing?.spot;
  const [open, setOpen] = useState(false);
  const stack = useRef<HTMLOListElement>(null);

  // with `fit`, mark the cards pushed past the top of the stack so they leave whole
  useLayoutEffect(() => {
    if (!fit || !stack.current) return;
    for (const el of stack.current.children) {
      (el as HTMLElement).toggleAttribute("data-gone", (el as HTMLElement).offsetTop < 0);
    }
  }, [fit, log]);

  /* the team's work, rising up over the machine */
  const feedStack = (
    <div
      aria-hidden
      className={cn(
        "absolute inset-x-0 px-3 sm:px-3.5",
        rise
          ? // from 44% down the photo to past its bottom edge; clipped top and bottom only, so card shadows show at the sides
            "top-[44%] -bottom-12 z-40 overflow-y-clip pb-3"
          : "bottom-0 overflow-hidden pb-3 sm:pb-3.5",
        rise ? null : fit ? "h-[56%]" : "h-[58%] [mask-image:linear-gradient(to_bottom,transparent,black_38%)]",
      )}
    >
      <ol ref={stack} className="relative flex h-full flex-col justify-end gap-2">
        {log.map((e, i) => {
          const depth = log.length - 1 - i;
          return (
            <li
              key={e.id}
              ref={bind(e.id)}
              className={cn(
                "shrink-0 origin-bottom transition-[opacity,scale] duration-700 ease-out",
                fit && "data-gone:opacity-0 data-gone:duration-300",
              )}
              style={
                fit
                  ? { scale: depth === 0 ? "1" : "0.97" }
                  : { opacity: depth === 0 ? 1 : depth === 1 ? 0.9 : 0.6, scale: depth === 0 ? "1" : depth === 1 ? "0.97" : "0.94" }
              }
            >
              <BeatCard beat={beats[e.beat]} still={reduced || e.id < initial} />
            </li>
          );
        })}
      </ol>
    </div>
  );

  return (
    <div
      ref={ref}
      className={cn("isolate w-full", !inSection && "animate-fade-up [animation-delay:120ms] [animation-duration:0.8s]")}
    >
      {/* with `rise` the feed sits outside the photo's clipped frame, so it can hang below it */}
      <div className={cn("relative", rise && "mb-12")}>
        <div className="relative z-30 aspect-[5/5.1] overflow-hidden rounded-[22px] bg-ink shadow-frame sm:aspect-[5/5]">
          <Photo
            name={photo}
            eager={!inSection}
            sizes="(min-width: 1024px) 520px, 100vw"
            position={framing?.position}
            className={cn(spot ? ["animate-push", spot.origin] : "animate-drift", framing?.className)}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/0 via-45% to-black/55" />

          {/* "Online 24/7" points at the machine: a line from under the badge to a live dot on it */}
          {spot ? (
            <>
              <svg aria-hidden className="pointer-events-none absolute inset-0 z-[5] size-full">
                <line
                  x1={`${BADGE.x}%`}
                  y1={`${BADGE.y}%`}
                  x2={`${spot.x}%`}
                  y2={`${spot.y}%`}
                  stroke="white"
                  strokeOpacity={0.75}
                  strokeWidth={1}
                  className="drop-shadow-[0_0_1px_rgb(0_0_0/0.6)]"
                />
              </svg>
              <span
                aria-hidden
                className="absolute z-[6] grid size-3.5 -translate-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_4px_rgb(255_255_255/0.18)]"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <StatusDot tone="green" pulse className="size-2" />
              </span>
            </>
          ) : null}

          {/* machine identity */}
          <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 rounded-full bg-black/40 py-1 pr-3 pl-1 text-white ring-1 ring-white/15 backdrop-blur-md ring-inset">
            <span className="grid size-6 place-items-center rounded-full bg-white text-ink">
              <LogoMark className="h-3" />
            </span>
            <span className="text-[13px] font-medium">Mac-mini-2</span>
            <span className="hidden text-xs text-white/70 sm:inline">Workspace machine</span>
          </div>
          <span className="absolute top-3.5 right-3.5 z-10 inline-flex h-7 items-center gap-1.5 rounded-full bg-white/90 px-2.5 text-[11px] font-medium text-ink backdrop-blur">
            <StatusDot tone="green" pulse /> Online 24/7
          </span>

          {rise ? null : feedStack}
          {/* screen readers get the story once, as plain text */}
          <p className="sr-only">
            Ana asks Apex in #eng to fix a slow checkout. Apex splits the work between Nova, Rhys and Quinn on three
            computers, Ana approves the merge, and checkout is back to 180 ms.
          </p>
        </div>
        {rise ? feedStack : null}
      </div>

      {rise ? null : strip ? (
        <MachineStrip beat={log.at(-1)?.beat ?? 0} />
      ) : (
        /* the rest of the team's computers, stacked under this one */
        <div className="group relative -mt-6" data-open={open || undefined}>
          <ul aria-label="Other computers on the team">
            {fleet.map((m, idx) => (
              <li
                key={m.name}
                className={cn(
                  "relative -mt-6 rounded-[20px] pt-[30px] pr-3.5 pb-2 pl-2 ring-1 ring-ink/6 ring-inset first:mt-0",
                  "shadow-[0_10px_22px_-12px_rgb(26_24_21/0.3)]",
                  "transition-[translate] duration-300 ease-out motion-reduce:transition-none",
                  deck[idx].card,
                )}
              >
                <div
                  className={cn(
                    "flex items-center gap-2.5 transition-opacity duration-200 motion-reduce:transition-none",
                    deck[idx].row,
                  )}
                >
                  <PhotoDot name={m.photo} />
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="truncate text-[13px] font-medium text-ink">{m.name}</p>
                    <p className="truncate text-[11.5px] text-ink-3">{m.detail}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[11.5px] text-ink-3">
                    <StatusDot tone="green" />
                    <span className="hidden sm:inline">{m.kind}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
          {/* touch has no hover: tap (or Enter) fans the deck out and back */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Stack the other computers" : "Show all computers"}
            className="absolute inset-x-0 top-6 bottom-0 z-30 cursor-pointer rounded-[20px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
          />
        </div>
      )}
    </div>
  );
}
