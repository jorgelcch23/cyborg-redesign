"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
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

/**
 * v7's walking row brings back the fifth card. v1 dropped it so its grid
 * would not scroll sideways; this row moves on its own, so nobody has to.
 */
const rowSlides: Slide[] = [
  ...slides,
  {
    photo: "aisle",
    position: "50% 40%",
    title: "Cloud agents, too.",
    body: "Bring agents that live in the cloud into the same channels, next to the ones on your machines.",
    overlay: CloudOverlay,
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
      {slides.map((s) => (
        <li key={s.title} data-reveal className="w-[80vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
          <SlideFigure s={s} t={t} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 80vw" />
        </li>
      ))}
    </ul>
  );
}

function SlideFigure({ s, t, sizes }: { s: Slide; t: number; sizes: string }) {
  const Art = "art" in s ? s.art : s.overlay;
  return (
    <figure>
      <div className="relative aspect-[4/4.8] overflow-hidden rounded-[22px] bg-sand-3">
        {"art" in s ? (
          <Art t={t} />
        ) : (
          <>
            <Photo name={s.photo} sizes={sizes} position={s.position} />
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
  );
}

/* the five cards as a row that walks with the page (v7) --------------- */

/** Copies of the five cards in the track: enough to cover a wide screen with one set to spare. */
const COPIES = 3;
/** Resting speed, px per second, and how far the row moves per px the page scrolls. */
const WALK = 28;
const PUSH = 0.9;

/**
 * v7: the five cards as an endless row with no arrows and nothing to swipe.
 * It walks slowly on its own; scrolling the page pushes it along, and
 * scrolling back up turns it around, and it keeps walking that way. Hover
 * slows it to a stop, so a card can be read. One rAF loop writes the
 * transform straight to the track (no re-renders) and runs only while the
 * row is on screen. Reduced motion gets a plain row you can scroll.
 *
 * On a computer (lg+) the row is one set, tucked in at the left in line
 * with the heading and running off the right. When the section reaches the
 * screen it pins, heading and all, and the page holds still: scrolling only
 * slides the cards, the way you scroll, until the last card lines up with
 * the right edge of the column. Then the page carries on down. Scrolling up
 * plays it backwards. The wrapper is made as tall as the pinned block plus
 * the distance the row travels (times TRAVEL), so the sticky block inside it
 * gets exactly that much scroll.
 */
const TRAVEL = 1.25;

export function ComputerMarquee({ header }: { header?: ReactNode }) {
  const [ref, visible] = useVisible<HTMLDivElement>("0px 0px -10% 0px");
  const reduced = useReducedMotion();
  const beat = useBeat(visible && !reduced);
  const t = reduced ? STILL : beat;
  const pin = useRef<HTMLDivElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const hover = useRef(false);

  // lg+: line the row up with the 1200px column, size the wrapper, and center the pinned block
  useLayoutEffect(() => {
    const wrap = pin.current;
    const block = stick.current;
    const el = track.current;
    if (!wrap || !block || !el) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const size = () => {
      const on = wide.matches && !reduced;
      if (!on) {
        el.style.paddingInline = "";
        wrap.style.height = "";
        block.style.top = "";
        return;
      }
      const w = el.parentElement!.clientWidth;
      el.style.paddingInline = `${Math.max(24, (w - 1200) / 2 + 24)}px`;
      const room = Math.max(0, el.offsetWidth - w);
      const h = block.offsetHeight;
      const vh = window.innerHeight;
      wrap.style.height = `${h + room * TRAVEL}px`;
      // centered under the 64px header; on a short screen, high enough that the cards show whole
      block.style.top = `${Math.min(Math.max(64, (vh - h + 64) / 2), vh - h - 16)}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);
    ro.observe(block);
    wide.addEventListener("change", size);
    window.addEventListener("resize", size);
    return () => {
      ro.disconnect();
      wide.removeEventListener("change", size);
      window.removeEventListener("resize", size);
    };
  }, [reduced]);

  useEffect(() => {
    const el = track.current;
    const wrap = pin.current;
    const block = stick.current;
    if (!el || !wrap || !block || !visible || reduced) return;
    let raf = 0;
    let last = performance.now();
    let y = window.scrollY;
    let x = Number(el.dataset.x ?? 0);
    let dir = Number(el.dataset.dir ?? -1);
    let speed = 1;
    const wide = window.matchMedia("(min-width: 1024px)");
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dy = window.scrollY - y;
      y = window.scrollY;
      if (wide.matches) {
        const room = Math.max(0, el.offsetWidth - el.parentElement!.clientWidth);
        // how far the sticky block has been carried down its wrapper is how far the page has scrolled while pinned
        const held = block.getBoundingClientRect().top - wrap.getBoundingClientRect().top;
        const to = room ? -Math.min(1, Math.max(0, held / (room * TRAVEL))) * room : 0;
        x += (to - x) * Math.min(1, dt * 14);
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        el.dataset.x = String(x);
        raf = requestAnimationFrame(frame);
        return;
      }
      if (dy !== 0) dir = dy > 0 ? -1 : 1;
      speed += ((hover.current ? 0 : 1) - speed) * Math.min(1, dt * 4);
      // one set of cards (card 0 to its copy): the track repeats, so wrapping by it is seamless
      const set = (el.children[rowSlides.length] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
      x += dir * WALK * speed * dt - dy * PUSH;
      x = ((x % set) - set) % set;
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      el.dataset.x = String(x);
      el.dataset.dir = String(dir);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [visible, reduced]);

  return (
    <div ref={pin}>
      <div ref={stick} className="lg:sticky">
        {header}
        <div
          ref={ref}
          data-reveal
          className={cn("w-full", header && "mt-10 sm:mt-12", reduced ? "no-scrollbar overflow-x-auto" : "overflow-hidden")}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hover.current = true;
          }}
          onPointerLeave={() => {
            hover.current = false;
          }}
        >
          <ul ref={track} className="flex w-max gap-3.5 px-2 will-change-transform sm:gap-4">
            {Array.from({ length: reduced ? 1 : COPIES }, (_, copy) =>
              rowSlides.map((s) => (
                <li
                  key={`${copy}-${s.title}`}
                  aria-hidden={copy > 0 || undefined}
                  className={cn("w-[min(78vw,300px)] shrink-0 lg:w-[340px]", copy > 0 && "lg:hidden")}
                >
                  <SlideFigure s={s} t={t} sizes="340px" />
                </li>
              )),
            )}
          </ul>
        </div>
      </div>
    </div>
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

/**
 * Bright data-centre aisle: one join notification near the top. The live
 * status sits inside it, since white text would vanish on this photo.
 */
function CloudOverlay() {
  return (
    <div className="absolute inset-x-4 top-[18%]">
      <Glass className="p-2.5 pr-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f4ede6]">
            <BrandIcon name="claude" size={18} />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="flex items-baseline justify-between gap-2 text-[12.5px] font-semibold">
              Claude Code
              <span className="text-[10.5px] font-normal text-ink-3">9:41 AM</span>
            </p>
            <p className="mt-0.5 truncate text-[12px] text-ink-2">Cloud agent · joined #eng</p>
          </div>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 border-t border-ink/8 pt-2 text-[11px] text-ink-3">
          <LoaderCircle className="size-3 motion-safe:animate-spin" />
          Picking up CYBORG-88 from the board
        </p>
      </Glass>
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

export const rows: Row[] = [
  { name: "Mac Ultra", kind: "Workspace", online: true, mem: [51, 192], ssd: [315, 1000], agents: ["Max", "Saul", "Iris"], access: "Granted" },
  { name: "NVIDIA DGX", kind: "Workspace", online: true, mem: [84, 128], ssd: [3500, 4000], agents: ["Quinn", "Lena"], access: "Granted" },
  { name: "Mac-mini-2", kind: "Workspace", online: true, mem: [43, 64], ssd: [244, 512], agents: ["Apex", "Rhys"], access: "Granted" },
  { name: "Mac-mini-1", kind: "Workspace", online: true, mem: [9, 64], ssd: [25, 512], agents: ["Nova"], access: "Granted" },
  { name: "Ana's MacBook Pro", kind: "Personal", owner: "Ana", online: true, mem: [18, 36], ssd: [410, 1000], agents: ["Iris"], access: "Ask" },
  { name: "Theo's ThinkPad", kind: "Personal", owner: "Theo", online: false, mem: [7, 32], ssd: [51, 512], agents: [], access: "Ask" },
];

export const MEM_TOTAL = rows.reduce((sum, r) => sum + r.mem[1], 0);

/*
 * Live mode (/v4): the panel plays a short loop of what a fleet does on its
 * own. Mac-mini-1 runs low, Nova is moved to the DGX where there is room and
 * finishes there, Theo's laptop comes online and goes again, and Nova picks
 * up new work back on Mac-mini-1 until it runs low again. Each step patches
 * the one before it and the last leads back into the first, so the loop has
 * no seam. Under reduced motion it holds the first step.
 */
const DGX = 1;
const M1 = 3;
const THEO = 5;

export type Tone = "red" | "blue" | "green" | "gray";

type Step = {
  hold: number;
  event: string;
  tone: Tone;
  /** The row the event is about, tinted while it shows. */
  flag: number;
  mem?: Record<number, number>;
  agents?: Record<number, string[]>;
  online?: Record<number, boolean>;
  /** An agent flying from one computer's row to another's. */
  fly?: { name: string; from: number; to: number };
  /** `row/agent` that just arrived, or is on its way out. */
  pop?: string;
  out?: string;
};

const script: Step[] = [
  { hold: 2600, event: "Mac-mini-1 is low on memory", tone: "red", flag: M1 },
  { hold: 950, event: "Moving Nova to NVIDIA DGX", tone: "blue", flag: M1, fly: { name: "Nova", from: M1, to: DGX } },
  {
    hold: 2800,
    event: "Nova moved to NVIDIA DGX, where there is room",
    tone: "blue",
    flag: DGX,
    mem: { [M1]: 37, [DGX]: 61 },
    agents: { [M1]: [], [DGX]: ["Quinn", "Lena", "Nova"] },
  },
  { hold: 2600, event: "Theo's ThinkPad is back online", tone: "green", flag: THEO, online: { [THEO]: true }, mem: { [THEO]: 21, [DGX]: 59 } },
  { hold: 2400, event: "Nova finished and opened #874", tone: "green", flag: DGX, mem: { [DGX]: 84, [M1]: 38 }, out: `${DGX}/Nova` },
  { hold: 2000, event: "Theo closed his laptop", tone: "gray", flag: THEO, online: { [THEO]: false }, mem: { [THEO]: 7 }, agents: { [DGX]: ["Quinn", "Lena"] } },
  { hold: 2200, event: "Nova picked up a new task on Mac-mini-1", tone: "blue", flag: M1, mem: { [M1]: 24 }, agents: { [M1]: ["Nova"] }, pop: `${M1}/Nova` },
  { hold: 2000, event: "Nova picked up a new task on Mac-mini-1", tone: "blue", flag: M1, mem: { [M1]: 15 } },
];

/** Small moves on the machines the story is not about: Mac Ultra, Mac-mini-2, Ana's MacBook. */
const drift: [number, number, number][] = [
  [51, 43, 18],
  [49, 44, 18],
  [47, 41, 16],
  [50, 40, 17],
  [52, 42, 19],
  [48, 45, 17],
  [46, 43, 18],
  [49, 41, 16],
];

export type Frame = Step & { mem: number[]; agents: string[][]; online: boolean[] };

export const frames: Frame[] = (() => {
  let mem = rows.map((r) => r.mem[0]);
  let agents = rows.map((r) => r.agents);
  let online = rows.map((r) => r.online);
  return script.map((step, i) => {
    mem = mem.map((m, r) => step.mem?.[r] ?? m);
    [0, 2, 4].forEach((r, k) => (mem[r] = drift[i]?.[k] ?? mem[r]!));
    agents = agents.map((a, r) => step.agents?.[r] ?? a);
    online = online.map((o, r) => step.online?.[r] ?? o);
    return { ...step, mem, agents, online };
  });
})();

const tint: Record<Tone, string> = {
  red: "bg-red-soft",
  blue: "bg-blue-soft/60",
  green: "bg-green-soft/70",
  gray: "bg-sand-2",
};

const dot: Record<Tone, string> = {
  red: "bg-[#c2412f]",
  blue: "bg-blue-data",
  green: "bg-[#2f9a58]",
  gray: "bg-ink-4",
};

/** Eases a number to its new value, so counts tick over instead of jumping. */
export function useTween(target: number, ms = 800) {
  const [shown, setShown] = useState(target);
  const at = useRef(target);
  useEffect(() => {
    const from = at.current;
    if (from === target) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      const x = from + (target - from) * (1 - (1 - k) ** 3);
      at.current = x;
      setShown(x);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return shown;
}

function Count({ value }: { value: number }) {
  return Math.round(useTween(value));
}

export function fmt(gb: number) {
  return gb >= 1000 ? `${(gb / 1000).toFixed(1)} TB` : `${gb} GB`;
}

function Meter({ value, total, online }: { value: number; total: number; online: boolean }) {
  const v = useTween(value);
  const pct = Math.round((v / total) * 100);
  const low = pct < 15;
  return (
    <div className="w-full max-w-[150px]">
      <span className={cn("text-[13px] font-medium tabular", !online ? "text-ink-4" : low ? "text-red" : "text-ink")}>
        {fmt(Math.round(v))}
      </span>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-sand-3">
        <div
          className={cn("h-full rounded-full", !online ? "bg-ink-5" : low ? "bg-[#d0533f]" : "bg-blue-data")}
          style={{ width: `${Math.max(pct, 4)}%` }}
        />
      </div>
    </div>
  );
}

export function FleetPanel({ live = false }: { live?: boolean }) {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const run = live && visible && !reduced;
  const [step, setStep] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!run) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % frames.length), frames[step]!.hold);
    return () => clearTimeout(id);
  }, [run, step]);

  const f = live ? frames[step]! : null;
  const mem = f ? f.mem : rows.map((r) => r.mem[0]);
  const online = f ? f.online : rows.map((r) => r.online);
  const up = online.filter(Boolean).length;
  const memFree = mem.reduce((a, b) => a + b, 0);

  // Fly the moving agent's avatar from its old row to the end of its new one.
  useLayoutEffect(() => {
    const g = ghost.current;
    const box = wrap.current;
    if (!g || !box) return;
    const fly = f?.fly;
    const src = fly && box.querySelector<HTMLElement>(`[data-agent="${fly.from}/${fly.name}"]`);
    const dst = fly && box.querySelector<HTMLElement>(`[data-agents="${fly.to}"] > :last-child`);
    // the agents column is hidden on phones; nothing to fly there
    if (!src || !dst || !src.offsetWidth || !dst.offsetWidth) {
      g.style.visibility = "hidden";
      return;
    }
    const b = box.getBoundingClientRect();
    const s = src.getBoundingClientRect();
    const d = dst.getBoundingClientRect();
    g.style.transition = "none";
    g.style.transform = `translate(${s.left - b.left}px, ${s.top - b.top}px)`;
    g.style.visibility = "visible";
    void g.offsetWidth;
    g.style.transition = "";
    // -space-x-1: the next avatar tucks 4px under the last one
    g.style.transform = `translate(${d.right - b.left - 4}px, ${d.top - b.top}px)`;
  }, [f]);

  const stats = [
    {
      icon: <Monitor className="size-3.5" />,
      label: "Computers",
      big: <Count value={up} />,
      small: `of ${rows.length} online`,
      sub: up < rows.length ? `${rows.length - up} offline` : "All online",
    },
    {
      icon: <MemoryStick className="size-3.5" />,
      label: "Memory free",
      big: <Count value={memFree} />,
      small: `GB of ${MEM_TOTAL} GB`,
      pct: Math.round((memFree / MEM_TOTAL) * 100),
    },
    { icon: <HardDrive className="size-3.5" />, label: "SSD free", big: "4.5", small: "TB of 7.5 TB", pct: 60 },
    { icon: <Server className="size-3.5" />, label: "Workspace", big: "38", small: "agents", sub: "36 live · 6 people" },
  ];

  const title = <p className="text-[14px] font-semibold text-ink">Computers</p>;

  return (
    <div ref={ref} className="overflow-hidden rounded-[var(--radius-frame)] border border-line bg-sand-2/70 p-2 sm:p-3">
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
                <div
                  className={cn("h-full rounded-full bg-blue-data", live && "transition-[width] duration-700")}
                  style={{ width: `${s.pct}%` }}
                />
              </div>
            ) : (
              <p className="mt-1.5 text-[11.5px] text-ink-3">{s.sub}</p>
            )}
          </div>
        ))}
      </div>

      <div ref={wrap} className="relative mt-2 overflow-hidden rounded-xl bg-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          {f ? (
            <div className="flex min-w-0 items-center gap-3">
              {title}
              <span className="hidden min-w-0 items-center gap-1.5 text-[12px] text-ink-3 sm:inline-flex">
                <span className={cn("size-1.5 shrink-0 rounded-full transition-colors", dot[f.tone], run && "animate-pulse-dot")} />
                <span key={f.event} className="animate-rise truncate">
                  {f.event}
                </span>
              </span>
            </div>
          ) : (
            title
          )}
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
            {rows.map((r, i) => {
              const on = online[i]!;
              const agents = f ? f.agents[i]! : r.agents;
              return (
                <tr
                  key={r.name}
                  className={cn(live && "transition-colors duration-700", f?.flag === i ? tint[f.tone] : !on && "bg-sand/60")}
                >
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        key={live ? String(on) : undefined}
                        className={cn("size-1.5 shrink-0 rounded-full", on ? "bg-[#2f9a58]" : "border border-ink-4", live && "animate-pop")}
                      />
                      <div className="min-w-0 leading-tight">
                        <p className={cn("truncate text-[13px] font-medium", on ? "text-ink" : "text-ink-3")}>{r.name}</p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-3">
                          {r.owner ? <HumanAvatar name={r.owner} size="xs" /> : <Server className="size-3" />}
                          {r.kind}
                          {!on ? " · offline since Tue" : ""}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-2 py-2.5">
                    <Meter value={mem[i]!} total={r.mem[1]} online={on} />
                  </td>
                  <td className="hidden px-2 py-2.5 md:table-cell">
                    <Meter value={r.ssd[0]} total={r.ssd[1]} online={on} />
                  </td>
                  <td className="hidden px-2 py-2.5 sm:table-cell">
                    {agents.length ? (
                      <span data-agents={i} className="flex -space-x-1">
                        {agents.map((a) =>
                          live ? (
                            <span
                              key={a}
                              data-agent={`${i}/${a}`}
                              className={cn(
                                "flex",
                                f?.fly?.from === i && f.fly.name === a && "opacity-0",
                                f?.pop === `${i}/${a}` && "animate-pop",
                                f?.out === `${i}/${a}` && "animate-pop-out",
                              )}
                            >
                              <AgentAvatar name={a} size="sm" className="ring-2 ring-white" />
                            </span>
                          ) : (
                            <AgentAvatar key={a} name={a} size="sm" className="ring-2 ring-white" />
                          ),
                        )}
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
              );
            })}
          </tbody>
        </table>

        {live ? (
          <span
            ref={ghost}
            aria-hidden
            className="pointer-events-none invisible absolute top-0 left-0 z-10 transition-transform duration-[850ms] ease-[cubic-bezier(0.5,0,0.2,1)]"
          >
            <span key={step} className={cn("flex rounded-[5px] shadow-[0_8px_18px_-6px_rgb(0_0_0/0.35)]", f?.fly && "animate-hop")}>
              <AgentAvatar name={f?.fly?.name ?? "Nova"} size="sm" className="ring-2 ring-white" />
            </span>
          </span>
        ) : null}
      </div>
    </div>
  );
}
