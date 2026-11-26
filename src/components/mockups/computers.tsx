"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Check, HardDrive, LoaderCircle, Lock, MemoryStick, Monitor, Server } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { Photo, type PhotoName } from "@/components/ui/photo";
import { AgentAvatar, HumanAvatar, StatusDot } from "@/components/ui/people";
import { BrandIcon } from "@/components/ui/brand";

/* ------------------------------------------------------------------ */
/* Four real setups, each with the workspace playing on top             */
/* ------------------------------------------------------------------ */

/*
 * One beat clock drives every card while the row is on screen, so the four
 * stories (a permission request, agents taking turns, a local model
 * answering, memory moving around) tick along together and stop when
 * scrolled away. Under reduced motion the clock is parked on a beat where
 * everything shows.
 */
const BEAT = 1300;
const STILL = 4;

type Overlay = (props: { t: number }) => ReactNode;

/** A photo with a floating overlay, or (`art`) a card that composes its own picture. */
type Slide = { title: string; body: string } & (
  | { photo: PhotoName; position?: string; overlay: Overlay }
  | { art: Overlay }
);

const slides: Slide[] = [
  {
    photo: "macbook",
    position: "40% 50%",
    title: "Personal computers.",
    body: "Connect your own laptop in a minute. Your agents work where your files, repos and logins already are.",
    overlay: PersonalOverlay,
  },
  {
    title: "Dedicated machines.",
    body: "Always-on computers the whole team shares. Agents keep working after every laptop closes.",
    art: DedicatedArt,
  },
  {
    photo: "rig",
    position: "60% 50%",
    title: "GPUs and local models.",
    body: "Run open models on your own hardware for heavy work, or for work that should never leave the building.",
    overlay: GpuOverlay,
  },
  {
    photo: "rack",
    position: "50% 50%",
    title: "Capacity you can see.",
    body: "Memory, disk and load on every computer, so new work lands where there is room for it.",
    overlay: CapacityOverlay,
  },
];

function useBeat(run: boolean) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((n) => n + 1), BEAT);
    return () => clearInterval(id);
  }, [run]);
  return t;
}

/**
 * Four across on desktop, two by two on tablets, so nothing scrolls sideways.
 * Phones keep a swipeable row, the one place a sideways scroll is expected.
 */
export function ComputerCards() {
  const [ref, visible] = useVisible<HTMLUListElement>("0px 0px -10% 0px");
  const reduced = useReducedMotion();
  const beat = useBeat(visible && !reduced);
  const t = reduced ? STILL : beat;

  return (
    <ul
      ref={ref}
      className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scroll-padding-inline:1rem] sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-3.5"
    >
      {slides.map((s) => {
        const Art = "art" in s ? s.art : s.overlay;
        return (
          <li key={s.title} data-reveal className="w-[80vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <figure>
              <div className="relative aspect-[4/4.8] overflow-hidden rounded-[22px] bg-sand-3">
                {"art" in s ? (
                  <Art t={t} />
                ) : (
                  <>
                    <Photo name={s.photo} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 80vw" position={s.position} />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/10" />
                    <div className="absolute inset-0" aria-hidden>
                      <Art t={t} />
                    </div>
                  </>
                )}
              </div>
              <figcaption className="mt-4 pr-4 text-[15px] leading-6 text-pretty text-ink-3">
                <span className="font-medium text-ink">{s.title}</span> {s.body}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

/* overlays ----------------------------------------------------------- */
/*
 * Each photo gets its own small floating composition placed where that
 * photo has room, instead of the same panel docked at the bottom of every
 * card. Light glass sits on darker or busy photos, smoked glass on bright
 * ones, and short status lines go straight on the photo in white.
 */

/** Frosted light glass. */
function Glass({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white/85 text-ink shadow-[0_10px_30px_-10px_rgb(0_0_0/0.35)] ring-1 ring-white/60 backdrop-blur-xl ring-inset",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Smoked glass, for bright photos where white glass would disappear. */
function Smoke({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-[#1a1815]/55 text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.4)] ring-1 ring-white/15 backdrop-blur-xl ring-inset",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A status line written straight on the photo. */
function Caption({ icon, children, className }: { icon: ReactNode; children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-1.5 text-[11.5px] font-medium text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.55)]",
        className,
      )}
    >
      {icon}
      {children}
    </p>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={cn("relative inline-flex h-4 w-7 shrink-0 rounded-full transition-colors duration-300", on ? "bg-ink" : "bg-ink-5")}>
      <span className={cn("absolute top-0.5 size-3 rounded-full bg-white shadow-sm transition-all duration-300", on ? "left-3.5" : "left-0.5")} />
    </span>
  );
}

function Dots() {
  return (
    <span className="inline-flex items-center gap-1 px-0.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-typing rounded-full bg-ink-3" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </span>
  );
}

/*
 * Bright desk, top: a teammate's agent asks to run on Ana's laptop, she
 * allows it for an hour, then her own agent is seen at work. Bottom right:
 * whose machine it is and the switch that lets agents in.
 */
function PersonalOverlay({ t }: { t: number }) {
  const phase = Math.floor(t / 2) % 3;
  return (
    <>
      <div className="absolute inset-x-3.5 top-3.5">
        {phase < 2 ? (
          <Glass key="ask" className="flex animate-fade-up items-center gap-2 p-2 pr-2.5">
            <AgentAvatar name="Rick" size="md" />
            <p className="min-w-0 flex-1 text-[11.5px] leading-[1.3] text-ink-2">
              <span className="font-semibold text-ink">Rick</span>, Theo&apos;s agent, wants to run here
            </p>
            {phase === 0 ? (
              <span className="inline-flex h-6 shrink-0 items-center rounded-full bg-ink px-2.5 text-[11px] font-medium text-white">
                Allow
              </span>
            ) : (
              <span className="inline-flex h-6 shrink-0 animate-fade-up items-center gap-1 rounded-full bg-green-soft px-2 text-[11px] font-medium text-green">
                <Check className="size-3" strokeWidth={2.5} /> 1 h
              </span>
            )}
          </Glass>
        ) : (
          <Glass key="work" className="flex animate-fade-up items-center gap-2 p-2 pr-2.5">
            <AgentAvatar name="Iris" size="md" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[11.5px] font-semibold text-ink">Iris</p>
              <p className="truncate text-[11px] text-ink-2">Fixing the flaky login test</p>
            </div>
            <LoaderCircle className="size-3.5 shrink-0 text-ink-3 motion-safe:animate-spin" />
          </Glass>
        )}
      </div>

      <div className="absolute right-3.5 bottom-4 left-8 flex flex-col items-end gap-2">
        <Smoke className="inline-flex items-center gap-2 rounded-full py-1 pr-3 pl-1">
          <HumanAvatar name="Ana" size="md" />
          <span className="text-[12px] font-medium">Ana&apos;s MacBook Pro</span>
        </Smoke>
        <Glass className="inline-flex items-center gap-3 rounded-full py-1.5 pr-2 pl-3.5 text-[11.5px] font-medium text-ink-2">
          My agents can run here <Toggle on={t > 0} />
        </Glass>
        <Caption icon={<Lock className="size-3" />} className="pr-1">
          Teammates&apos; agents ask first
        </Caption>
      </div>
    </>
  );
}

const shift = [
  { agent: "Apex", what: "running tests" },
  { agent: "Nova", what: "watching memory" },
  { agent: "Juno", what: "drafting a post" },
  { agent: "Saul", what: "triaging issues" },
];

/**
 * The team's own shot: a Mac mini on a DGX Spark against a plain cream wall.
 * The photo is wider than the card, so it sits at the bottom, a little
 * oversized, and the card is painted in the wall's own tones above it
 * (sampled from the photo's top edge) with the seam faded out. The free wall
 * up top carries the type, set like the site's two-tone headings, and a
 * line that names whoever is working right now.
 */
function DedicatedArt({ t }: { t: number }) {
  const i = t % shift.length;
  const now = shift[i];
  return (
    <div className="absolute inset-0 bg-[linear-gradient(90deg,#e7e9de,#dcdfd0_50%,#ccd2c2)]">
      <div className="absolute bottom-0 -left-[21%] aspect-[1901/1267] w-[125%] [mask-image:linear-gradient(to_bottom,transparent,black_18%)]">
        <Photo name="dedicated" sizes="(min-width: 1024px) 365px, (min-width: 640px) 62vw, 100vw" />
      </div>
      <div className="absolute inset-x-5 top-5">
        <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-ink-3 uppercase">
          <StatusDot tone="green" pulse /> Always on
        </p>
        <p className="mt-2.5 font-serif text-[28px] leading-[1.02] tracking-[-0.02em] text-ink">
          Two machines.
          <span className="block text-ink-3">Fourteen agents.</span>
        </p>
        <div className="mt-3.5 flex items-center gap-2">
          <span className="flex shrink-0 -space-x-1.5">
            {shift.map((s, j) => (
              <AgentAvatar
                key={s.agent}
                name={s.agent}
                size="sm"
                className={cn("ring-2 ring-[#e2e5d8] transition-transform duration-300", j === i && "-translate-y-1")}
              />
            ))}
          </span>
          <span key={t} className="min-w-0 animate-fade-up truncate text-[11.5px] text-ink-3">
            <span className="font-medium text-ink-2">{now.agent}</span> is {now.what}
          </span>
        </div>
      </div>
    </div>
  );
}

/*
 * Busy desk: a request and the answer, as two offset bubbles in the upper
 * third. The model "types" for a beat, answers, and the exchange plays
 * again a few beats later.
 */
function GpuOverlay({ t }: { t: number }) {
  const loop = Math.floor(t / 6);
  const phase = t % 6;
  return (
    <div key={loop} className="absolute inset-x-3.5 top-[20%] flex flex-col gap-2">
      <Smoke className="ml-auto flex max-w-[88%] animate-fade-up items-center gap-2 rounded-2xl rounded-br-md py-2 pr-3 pl-2 text-[11.5px] leading-snug">
        <HumanAvatar name="Theo" size="sm" />
        Summarize the vendor contracts. Keep it local.
      </Smoke>
      {phase === 1 ? (
        <Glass className="mr-auto flex animate-fade-up items-center gap-2 rounded-2xl rounded-bl-md py-2 pr-3 pl-2">
          <span className="grid size-5 shrink-0 place-items-center rounded-md bg-white">
            <BrandIcon name="qwen" size={14} />
          </span>
          <Dots />
        </Glass>
      ) : phase >= 2 ? (
        <Glass className="mr-auto max-w-[92%] animate-fade-up rounded-2xl rounded-bl-md py-2 pr-3 pl-2 text-[11.5px] leading-snug text-ink-2">
          <span className="flex items-center gap-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-md bg-white">
              <BrandIcon name="qwen" size={14} />
            </span>
            <span>
              On it, with <span className="font-medium text-ink">qwen3.6-35b</span> on the DGX.
            </span>
          </span>
          <span className="mt-1 block pl-7 font-mono text-[10px] text-ink-3">48 tok/s · 0 bytes out</span>
        </Glass>
      ) : null}
      {/* this photo is bright behind the bubbles, so the status line gets its own smoked pill */}
      {phase >= 3 ? (
        <Smoke className="inline-flex animate-fade-up items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-[11px] font-medium">
          <Lock className="size-3" /> Nothing leaves this machine
        </Smoke>
      ) : null}
    </div>
  );
}

/*
 * Dark rack: no card at all, just the number in big white type with a bar
 * per computer. The bars grow in, then drift as agents start and finish,
 * and the total follows them.
 */
const capacity = [
  { name: "Mac-mini-1", used: [88, 84, 91, 86] },
  { name: "Mac-mini-2", used: [31, 44, 38, 29] },
  { name: "Mac-mini-3", used: [30, 26, 41, 35] },
  { name: "Mac Ultra", used: [27, 33, 24, 30] },
  { name: "NVIDIA DGX", used: [34, 52, 47, 39] },
  { name: "Windows Desktop", used: [0, 0, 0, 0], offline: true },
];
const free = [236, 221, 228, 239];

function CapacityOverlay({ t }: { t: number }) {
  const k = Math.floor(t / 2) % free.length;
  return (
    <div className="absolute inset-x-5 bottom-5 text-white">
      <Smoke className="mb-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium">
        <Server className="size-3" /> 5 of 6 computers online
      </Smoke>
      <p className="font-serif text-[44px] leading-none tracking-[-0.025em] tabular [text-shadow:0_2px_16px_rgb(0_0_0/0.5)]">
        <span key={k} className="inline-block animate-fade-up">
          {free[k]}
        </span>{" "}
        GB
      </p>
      <p className="mt-1.5 text-[12px] text-white/80 [text-shadow:0_1px_10px_rgb(0_0_0/0.55)]">memory free across the workspace</p>
      <div className="mt-3.5 flex gap-1">
        {capacity.map((c, i) => (
          <span key={c.name} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
            {c.offline ? null : (
              <span
                className="block h-full origin-left animate-bar rounded-full bg-white/85 transition-[width] duration-1000 ease-out"
                style={{ width: `${c.used[k]}%`, animationDelay: `${i * 90}ms` }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fleet panel: the workspace's computers at a glance                  */
/* ------------------------------------------------------------------ */

type Row = {
  name: string;
  kind: "Workspace" | "Personal";
  owner?: string;
  online: boolean;
  mem: [number, number];
  ssd: [number, number];
  agents: string[];
  access: "Owner" | "Granted" | "Ask";
};

const rows: Row[] = [
  { name: "Mac Ultra", kind: "Workspace", online: true, mem: [51, 192], ssd: [315, 1000], agents: ["Max", "Saul", "Iris"], access: "Granted" },
  { name: "NVIDIA DGX", kind: "Workspace", online: true, mem: [84, 128], ssd: [3500, 4000], agents: ["Quinn", "Lena"], access: "Granted" },
  { name: "Mac-mini-2", kind: "Workspace", online: true, mem: [43, 64], ssd: [244, 512], agents: ["Apex", "Rhys"], access: "Granted" },
  { name: "Mac-mini-1", kind: "Workspace", online: true, mem: [9, 64], ssd: [25, 512], agents: ["Nova"], access: "Granted" },
  { name: "Ana's MacBook Pro", kind: "Personal", owner: "Ana", online: true, mem: [18, 36], ssd: [410, 1000], agents: ["Iris"], access: "Ask" },
  { name: "Theo's ThinkPad", kind: "Personal", owner: "Theo", online: false, mem: [7, 32], ssd: [51, 512], agents: [], access: "Ask" },
];

function fmt(gb: number) {
  return gb >= 1000 ? `${(gb / 1000).toFixed(1)} TB` : `${gb} GB`;
}

function Meter({ value, total, online }: { value: number; total: number; online: boolean }) {
  const pct = Math.round((value / total) * 100);
  const low = pct < 15;
  return (
    <div className="w-full max-w-[150px]">
      <span className={cn("text-[13px] font-medium tabular", !online ? "text-ink-4" : low ? "text-red" : "text-ink")}>{fmt(value)}</span>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-sand-3">
        <div
          className={cn("h-full rounded-full", !online ? "bg-ink-5" : low ? "bg-[#d0533f]" : "bg-blue-data")}
          style={{ width: `${Math.max(pct, 4)}%` }}
        />
      </div>
    </div>
  );
}

export function FleetPanel() {
  const stats = [
    { icon: <Monitor className="size-3.5" />, label: "Computers", big: "5", small: "of 6 online", sub: "1 offline" },
    { icon: <MemoryStick className="size-3.5" />, label: "Memory free", big: "212", small: "GB of 516 GB", pct: 41 },
    { icon: <HardDrive className="size-3.5" />, label: "SSD free", big: "4.5", small: "TB of 7.5 TB", pct: 60 },
    { icon: <Server className="size-3.5" />, label: "Workspace", big: "38", small: "agents", sub: "36 live · 6 people" },
  ];

  return (
    <div className="overflow-hidden rounded-[var(--radius-frame)] border border-line bg-sand-2/70 p-2 sm:p-3">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-white p-3 shadow-card sm:p-4">
            <p className="flex items-center gap-2 text-[12px] text-ink-3">
              <span className="grid size-6 place-items-center rounded-md bg-sand-2 text-ink-2">{s.icon}</span>
              {s.label}
            </p>
            <p className="mt-2.5 flex items-baseline gap-1.5">
              <span className="font-display text-[26px] leading-none font-medium tracking-[-0.03em] text-ink tabular">{s.big}</span>
              <span className="text-[12px] text-ink-3">{s.small}</span>
            </p>
            {s.pct ? (
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-sand-3">
                <div className="h-full rounded-full bg-blue-data" style={{ width: `${s.pct}%` }} />
              </div>
            ) : (
              <p className="mt-1.5 text-[11.5px] text-ink-3">{s.sub}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-2 overflow-hidden rounded-xl bg-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <p className="text-[14px] font-semibold text-ink">Computers</p>
          <div className="flex rounded-full bg-sand-2 p-0.5 text-[12px]">
            {["All 6", "Workspace 4", "Personal 2"].map((t, i) => (
              <span key={t} className={cn("rounded-full px-2.5 py-1", i === 0 ? "bg-white font-medium text-ink shadow-btn" : "text-ink-3")}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[11.5px] text-ink-3">
              <th className="px-4 py-2 font-normal">Computer</th>
              <th className="px-2 py-2 font-normal">Memory free</th>
              <th className="hidden px-2 py-2 font-normal md:table-cell">SSD free</th>
              <th className="hidden px-2 py-2 font-normal sm:table-cell">Agents</th>
              <th className="hidden px-4 py-2 text-right font-normal lg:table-cell">Your access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-t border-line">
            {rows.map((r) => (
              <tr key={r.name} className={cn(!r.online && "bg-sand/60")}>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className={cn("size-1.5 shrink-0 rounded-full", r.online ? "bg-[#2f9a58]" : "border border-ink-4")} />
                    <div className="min-w-0 leading-tight">
                      <p className={cn("truncate text-[13px] font-medium", r.online ? "text-ink" : "text-ink-3")}>{r.name}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-3">
                        {r.owner ? <HumanAvatar name={r.owner} size="xs" /> : <Server className="size-3" />}
                        {r.kind}
                        {!r.online ? " · offline since Tue" : ""}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-2 py-2.5">
                  <Meter value={r.mem[0]} total={r.mem[1]} online={r.online} />
                </td>
                <td className="hidden px-2 py-2.5 md:table-cell">
                  <Meter value={r.ssd[0]} total={r.ssd[1]} online={r.online} />
                </td>
                <td className="hidden px-2 py-2.5 sm:table-cell">
                  {r.agents.length ? (
                    <span className="flex -space-x-1">
                      {r.agents.map((a) => (
                        <AgentAvatar key={a} name={a} size="sm" className="ring-2 ring-white" />
                      ))}
                    </span>
                  ) : (
                    <span className="text-[12px] text-ink-4">—</span>
                  )}
                </td>
                <td className="hidden px-4 py-2.5 text-right lg:table-cell">
                  <span
                    className={cn(
                      "inline-flex h-6 items-center rounded-full px-2 text-[11.5px] font-medium",
                      r.access === "Ask" ? "border border-line bg-white text-ink-2" : "bg-green-soft text-green",
                    )}
                  >
                    {r.access === "Ask" ? "Request access" : r.access}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
