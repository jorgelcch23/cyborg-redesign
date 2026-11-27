"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { Face, Scaled } from "./app-ui";

/*
 * v7's workspace bento, drawn from the app as it ships (app.cyborg7.com,
 * light theme, Inter on a 15px root). Sizes and colors were read off the
 * live Tasks board (its "tasks-v4" look): 22px columns on a 2% tint (the app
 * lets them run 260 to 350px wide; these use 280 and 300 to fit a tile), 16px
 * cards on a 4% tint with a hairline, 14px/500 titles over a row of pills.
 * Each figure is laid out at the app's own size and zoomed to its tile.
 */

const INK = "text-[#111827]";
const MUTED = "text-[#9ca3af]"; // content-muted
const SECONDARY = "text-[#68696b]"; // tv4-secondary

/* icons, as the app draws them (lucide, 14px, stroke 2) ---------------------- */

function Svg({ children, size = 14, className }: { children: ReactNode; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      {children}
    </svg>
  );
}

const ModuleIcon = () => (
  <Svg>
    <path d="M21 8 12 3 3 8l9 5 9-5Z" />
    <path d="M3 8v8l9 5 9-5V8" />
    <path d="M12 13v8" />
  </Svg>
);

const CycleIcon = () => (
  <Svg>
    <path d="M21 12a9 9 0 1 1-3-6.7" />
    <path d="M21 4v5h-5" />
  </Svg>
);

const ClockIcon = ({ size = 14, className }: { size?: number; className?: string }) => (
  <Svg size={size} className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </Svg>
);

/* ------------------------------------------------------------------ */
/* Tasks board                                                          */
/* ------------------------------------------------------------------ */

type Priority = "urgent" | "high" | "medium" | "low" | "none";

/* the app's priority ring and dot colors */
const PRIORITY: Record<Priority, string> = {
  urgent: "oklch(0.5798 0.1766 26.99)",
  high: "oklch(0.6802 0.1633 50.67)",
  medium: "oklch(0.79 0.1466 82.04)",
  low: "oklch(0.579 0.1807 262.31)",
  none: "#9ca3af",
};

type Item = { title: string; priority: Priority; who?: string; module: string; cycle?: string; labels?: string[] };

const CYCLE = "Cycle 12 · Nov 17 – Nov 30";

const todo: Item[] = [
  { title: "Approval prompts name the machine they run on", priority: "high", who: "Apex", module: "Approvals", cycle: CYCLE, labels: ["ux", "agents"] },
  { title: "Cap queue depth per daemon", priority: "medium", who: "Theo", module: "Daemon", cycle: CYCLE },
  { title: "Retry webhook deliveries with backoff", priority: "low", module: "Integrations", labels: ["reliability"] },
];

const doing: Item[] = [
  { title: "Gateway OOM: evict sessions on disconnect", priority: "urgent", who: "Nova", module: "Gateway", cycle: CYCLE, labels: ["incident", "p0"] },
  { title: "Session replay for the audit pane", priority: "high", who: "Seb", module: "Audit", cycle: CYCLE },
];

const done: Item[] = [
  { title: "Terminal host survives a daemon restart", priority: "medium", who: "Rhys", module: "Terminals", cycle: CYCLE },
  { title: "Sign-in lists every account on the computer", priority: "low", who: "Ana", module: "Accounts" },
];

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex h-[18.75px] max-w-[150px] items-center gap-[5.625px] rounded-[4px] border border-[#eeeff1] px-[5.625px] text-[13px]">
      {icon}
      <span className="truncate">{children}</span>
    </span>
  );
}

function TaskCard({ item }: { item: Item }) {
  const c = PRIORITY[item.priority];
  return (
    <div className="mb-2 rounded-[16px] border border-black/[0.06] bg-black/[0.04] p-[13px] shadow-[inset_0_1px_0_rgb(0_0_0/0.035)]">
      <h4 className={cn("line-clamp-2 text-[14px] leading-[19.32px] font-medium", INK)}>{item.title}</h4>
      <div className={cn("flex flex-wrap items-center gap-[6px] pt-[10px] whitespace-nowrap", MUTED)}>
        <span className="inline-flex h-5 w-6 items-center justify-center rounded-full border" style={{ borderColor: c }}>
          <span className="size-[6px] rounded-full" style={{ background: c }} />
        </span>
        {item.who ? (
          <span className="grid place-items-center overflow-hidden rounded-full border border-[#eeeff1]">
            <Face name={item.who} size={20} />
          </span>
        ) : null}
        <Chip icon={<ModuleIcon />}>{item.module}</Chip>
        {item.cycle ? <Chip icon={<CycleIcon />}>{item.cycle}</Chip> : null}
        {item.labels?.map((l) => (
          <span key={l} className={cn("inline-flex h-5 items-center rounded-full border border-black/[0.067] px-[9px] text-[11px]", SECONDARY)}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function Column({ name, ring, items, count }: { name: string; ring: string; items: Item[]; count: number }) {
  return (
    <section className="flex w-[280px] shrink-0 flex-col rounded-[22px] border border-black/5 bg-black/[0.02] p-[6px]">
      <header className={cn("flex items-center gap-2 px-2 pt-2 pb-1.5 text-[14px] font-medium", INK)}>
        <span className="size-[14px] shrink-0 rounded-full border-2" style={{ borderColor: ring }} />
        <span>{name}</span>
        <span className={cn("text-[13px] font-normal tabular-nums", SECONDARY)}>{count}</span>
      </header>
      <div className="px-[3.75px] pt-1">
        {items.map((it) => (
          <div key={it.title} className="animate-rise">
            <TaskCard item={it} />
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * The Work items board, as a crop of the app: its header bar and three of
 * the state columns. Every few seconds the gateway fix lands in Done, the
 * way the board updates when an agent closes a task.
 */
export function TaskBoardFigureV7() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setMoved((m) => !m), 3200);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const inProgress = moved ? doing.slice(1) : doing;
  const finished = moved ? [doing[0]!, ...done] : done;

  return (
    <div ref={ref}>
      <Scaled width={884} height={340} min={0.75}>
        <div className="size-full overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white text-left font-sans antialiased">
          {/* the Work items header */}
          <div className="flex h-[52px] items-center gap-2 border-b border-black/[0.043] bg-black/[0.01] pr-3 pl-4">
            <span className="grid size-5 place-items-center rounded-[6px] bg-[#a78bfa] text-[11px] font-bold text-white">C</span>
            <span className={cn("text-[14px]", SECONDARY)}>Cyborg</span>
            <span className={cn("text-[14px]", MUTED)}>/</span>
            <span className="text-[14px] font-semibold text-[#121315]">Work items</span>
            {/* the total doesn't change when a card moves column */}
            <span className="inline-flex h-[23px] items-center rounded-full bg-[#3364dd]/[0.18] px-2 text-[12px] font-semibold text-[#2c4bc0] tabular-nums">
              45
            </span>
            <span className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.067] bg-black/[0.035] px-2 text-[13px] text-[#68696b]">
              <Svg>
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
                <path d="M15 3v18" />
              </Svg>
              Board
              <Svg size={12}>
                <path d="m6 9 6 6 6-6" />
              </Svg>
            </span>
            <span className="inline-flex h-8 items-center rounded-full bg-[#18181b] px-[14px] text-[13px] font-medium text-white">+ Add work item</span>
          </div>
          <div className="flex gap-3 p-[10px]">
            <Column name="To Do" ring="rgb(63 118 255)" items={todo} count={12} />
            <Column name="In Progress" ring="rgb(245 158 11)" items={inProgress} count={inProgress.length + 2} />
            <Column name="Done" ring="rgb(22 163 74)" items={finished} count={finished.length + 27} />
          </div>
        </div>
      </Scaled>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Schedules                                                            */
/* ------------------------------------------------------------------ */

/*
 * The board's Scheduled column: each schedule is the app's ScheduleCard (an
 * accent-tinted card with the clock eyebrow, an on/off switch, the prompt,
 * the agent, and the cadence in the app's own wording, then the next run).
 */
const schedules = [
  { prompt: "Summarize overnight tickets and post them in #support", who: "Iris", cadence: "Daily at 09:00", next: "Nov 27, 9:00 AM" },
  { prompt: "Check the gateway heap and open an issue if it climbs", who: "Nova", cadence: "Every hour", next: "Nov 26, 8:00 PM" },
  { prompt: "Draft the weekly changelog from merged PRs", who: "Juno", cadence: "Weekly on Monday at 09:00", next: "Dec 1, 9:00 AM" },
];

function Switch({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-[17.25px] w-[30px] scale-90 items-center rounded-full border border-transparent shadow-xs",
        on ? "bg-[#3364dd]" : "bg-[#eeeff1]",
      )}
    >
      <span className={cn("block size-[15px] rounded-full bg-white", on && "translate-x-[13px]")} />
    </span>
  );
}

export function SchedulesFigureV7() {
  return (
    <Scaled width={300} height={420} min={0.75}>
      <section className="flex size-full flex-col rounded-[22px] border border-black/5 bg-black/[0.02] p-[6px] text-left font-sans antialiased">
        <header className={cn("flex items-center gap-2 px-2 pt-2 pb-1.5 text-[14px] font-medium", INK)}>
          <ClockIcon className="text-[#3364dd]" />
          <span>Scheduled</span>
          <span className={cn("text-[13px] font-normal", SECONDARY)}>{schedules.length}</span>
        </header>
        <div className="px-[3.75px] pt-1">
          {schedules.map((s) => (
            <div key={s.prompt} className="mb-2 flex flex-col gap-[5.625px] rounded-[7.5px] border border-[#3364dd]/30 bg-[#3364dd]/[0.04] p-[9.375px]">
              <div className="flex items-center gap-[5.625px]">
                <ClockIcon size={13} className="text-[#3364dd]" />
                <span className="text-[10px] font-semibold tracking-wide text-[#3364dd] uppercase">Scheduled</span>
                <span className="ml-auto">
                  <Switch on />
                </span>
              </div>
              <p className={cn("line-clamp-2 text-[13px] font-medium", INK)}>{s.prompt}</p>
              <div className={cn("flex items-center gap-2 text-[11px]", MUTED)}>
                <Face name={s.who} size={16} />
                <span className="truncate">{s.who}</span>
              </div>
              <div className={cn("flex flex-wrap items-center gap-x-2 text-[10px]", MUTED)}>
                <span className="font-mono">{s.cadence}</span>
                <span aria-hidden>·</span>
                <span>{s.next}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Scaled>
  );
}

/* ------------------------------------------------------------------ */
/* Memory                                                               */
/* ------------------------------------------------------------------ */

/*
 * A memory file as the app opens it (Memory → an agent → a file): the title
 * and its venue badge, the type, size and slug line, the history line, and
 * the file's text as it sits on disk, markdown marks and [[links]] included.
 * Every few seconds the agent writes a new fact into it.
 */
const memoryFile = {
  title: "Merge rule",
  slug: "merge-rule",
  body: [
    "Never merge to main. Seb merges every release himself.",
    "**Why:** main deploys on push, so a bad merge ships to everyone.",
    "**How to apply:** approve the PR, then post the link in #release. Related: [[release-checklist]].",
  ],
  learned: "Run pnpm test before asking him to merge. CI skips the auth suite.",
};

export function MemoryFigureV7() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [learned, setLearned] = useState(false);
  const on = reduced || learned;

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(() => setLearned((l) => !l), learned ? 5200 : 2600);
    return () => clearTimeout(id);
  }, [inView, reduced, learned]);

  const paragraphs = on ? [memoryFile.learned, ...memoryFile.body] : memoryFile.body;

  return (
    <div ref={ref}>
      <Scaled width={330} height={330} min={0.75}>
        <div className="size-full overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white text-left font-sans antialiased">
          <div className="flex items-center gap-[7.5px] border-b border-[#eeeff1] px-[18.75px] py-[11.25px]">
            <span className="p-1 text-[#6b7280]">
              <Svg size={18}>
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </Svg>
            </span>
            <span className={cn("text-[13px] font-semibold", INK)}>{memoryFile.title}</span>
            <span className="rounded-full bg-[#fbfbfb] px-[7.5px] py-[1.875px] text-[10px] font-medium text-[#6b7280]">Workspace</span>
          </div>
          <div className="space-y-[15px] p-[18.75px]">
            <p className={cn("text-[11px] leading-4", MUTED)}>
              Feedback · {on ? "917 B" : "804 B"} · changed {on ? "just now" : "2d ago"} ·{" "}
              <span className="font-mono">{memoryFile.slug}</span>
            </p>
            <p className={cn("text-[11px] leading-4", MUTED)}>History: {on ? "v3 by the agent, just now" : "v2 by the agent, 2d ago"}</p>
            <div className="rounded-[11.25px] border border-black/[0.06] bg-white px-[18.75px] py-[15px]">
              {paragraphs.map((p, i) => (
                <p
                  key={p}
                  className={cn(
                    "text-[13px] leading-[21.125px] whitespace-pre-wrap",
                    INK,
                    i > 0 && "mt-[21.125px]",
                    p === memoryFile.learned && !reduced && "animate-rise",
                  )}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Scaled>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CLI                                                                  */
/* ------------------------------------------------------------------ */

/*
 * The cyborg CLI, printing what it really prints: tables with no borders,
 * columns two spaces apart and padded to their widest cell (or the column's
 * minimum), a bold header row, and color only on the values that carry a
 * state. agent:prompt streams the agent's reply as plain text, then its
 * result table. Agent and user ids are bare UUIDs.
 */
type Tone = "bold" | "green" | "dim";
type Seg = { t: string; tone?: Tone };
type Line = Seg[];

function table(
  head: string[],
  rows: string[][],
  opts: { min?: number[]; color?: (row: string[], col: number) => Tone | undefined } = {},
): Line[] {
  const w = head.map((h, i) => Math.max(h.length, opts.min?.[i] ?? 0, ...rows.map((r) => r[i]!.length)));
  return [
    [{ t: head.map((h, i) => h.padEnd(w[i]!)).join("  "), tone: "bold" }],
    ...rows.map((r) =>
      r.flatMap((c, i): Seg[] => (i ? [{ t: "  " }, { t: c.padEnd(w[i]!), tone: opts.color?.(r, i) }] : [{ t: c.padEnd(w[i]!) }])),
    ),
  ];
}

const APEX_ID = "1b4e28ba-2fa1-4d2c-9f3e-8c7a1d0e5b42";

const RUNS: { cmd: string; wait: number; reply?: string; out: Line[] }[] = [
  {
    cmd: "cyborg status",
    wait: 420,
    out: table(
      ["KEY", "VALUE"],
      [
        ["Logged in", "yes"],
        ["Email", "seb@northwind.io"],
        ["User ID", "5f1c9e2a-8b7d-5c3e-a4f1-0d2b6e9c7a18"],
        ["Relay", "https://relay.cyborg7.com"],
        ["Config", "/Users/seb/.cyborg/auth.json"],
        ["Daemon", "reachable (localhost:6767)"],
      ],
      { color: (r, i) => (i === 1 && (r[0] === "Logged in" || r[0] === "Daemon") ? "green" : undefined) },
    ),
  },
  { cmd: "cyborg agents $WS -q | wc -l", wait: 520, out: [[{ t: "       6" }]] },
  {
    cmd: 'cyborg agent:prompt $WS $APEX "Run the auth tests and post the result"',
    wait: 1500,
    reply: "214 passed in 3.2s. Posted the summary in #release.",
    out: table(["STATUS", "AGENT ID"], [["completed", APEX_ID]], { min: [10, 24] }),
  },
];

const PROMPT: Seg = { t: "$ ", tone: "dim" };
const ROWS = 6;

/** Every frame of the loop: the screen's lines and how long it holds. The cursor sits at the end of the last line. */
const FRAMES = (() => {
  const frames: { lines: Line[]; ms: number }[] = [{ lines: [[PROMPT]], ms: 900 }];
  let screen: Line[] = [];
  for (const r of RUNS) {
    for (let i = 2; i < r.cmd.length; i += 2) frames.push({ lines: [...screen, [PROMPT, { t: r.cmd.slice(0, i) }]], ms: 38 });
    screen = [...screen, [PROMPT, { t: r.cmd }]];
    frames.push({ lines: [...screen, []], ms: r.wait });
    if (r.reply) {
      const words = r.reply.split(" ");
      for (let i = 1; i < words.length; i++) frames.push({ lines: [...screen, [{ t: words.slice(0, i).join(" ") + " " }]], ms: 70 });
      screen = [...screen, [{ t: r.reply }]];
    }
    screen = [...screen, ...r.out];
    frames.push({ lines: [...screen, [PROMPT]], ms: 1500 });
  }
  frames[frames.length - 1]!.ms = 4200;
  return frames;
})();

const TONE: Record<Tone, string> = { bold: "font-bold text-white", green: "text-[#4ade80]", dim: "text-white/40" };

export function CliFigureV7() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const f = reduced ? FRAMES.length - 1 : frame;

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(() => setFrame((n) => (n + 1) % FRAMES.length), FRAMES[frame]!.ms);
    return () => clearTimeout(id);
  }, [inView, reduced, frame]);

  const lines = FRAMES[f]!.lines.slice(-ROWS);

  return (
    <div ref={ref}>
      <Scaled width={600} height={160} min={0.72}>
        <div className="size-full overflow-hidden rounded-[10px] bg-[#141517] text-left shadow-[0_20px_40px_-24px_rgb(0_0_0/0.5)] ring-1 ring-black/10">
          <div className="relative flex h-7 items-center gap-1.5 border-b border-white/[0.06] px-3">
            <span className="size-[9px] rounded-full bg-[#ff5f57]" />
            <span className="size-[9px] rounded-full bg-[#febc2e]" />
            <span className="size-[9px] rounded-full bg-[#28c840]" />
            <span className="absolute inset-x-0 text-center font-sans text-[11px] text-white/40">seb — zsh</span>
          </div>
          <div className="px-4 py-2.5 font-mono text-[12px] leading-[18px] text-white/85">
            {lines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                {line.map((s, j) => (
                  <span key={j} className={s.tone ? TONE[s.tone] : undefined}>
                    {s.t}
                  </span>
                ))}
                {i === lines.length - 1 ? (
                  <span className="inline-block h-[14px] w-[7px] translate-y-[2px] animate-blink bg-white/70" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Scaled>
    </div>
  );
}
