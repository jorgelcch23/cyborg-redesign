"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ChartColumn,
  Check,
  FileText,
  Globe,
  Inbox,
  LayoutTemplate,
  LoaderCircle,
  Monitor,
  Plus,
  Sparkles,
  SquareTerminal,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { Photo } from "@/components/ui/photo";
import { AppCanvas, Face, Scaled } from "./app-ui";
import { AgentsIcon } from "./icons";

/*
 * v7's product shot: the app's All sessions view with six agents at work at
 * once, each on its own computer and each on a different kind of job, so the
 * first look at the product is work getting done rather than a chat: a
 * support inbox, a revenue chart, a landing page, a terminal, research and a
 * launch post. One clock ticks while it is on screen and every tile loops on
 * its own beat, offset so they never move in step. Reduced motion holds them
 * part way through, like a screenshot.
 */

const TICK = 1000;

function useClock(play: boolean) {
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!play || reduced) return;
    const id = setInterval(() => setT((n) => n + 1), TICK);
    return () => clearInterval(id);
  }, [play, reduced]);
  return reduced ? 4 : t;
}

/* bits ---------------------------------------------------------------- */

type State = "work" | "done" | "you";

function Status({ state }: { state: State }) {
  if (state === "done")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#3daa7c]/15 px-2 py-0.5 text-[12px] font-bold text-[#065f46]">
        <Check className="size-3" strokeWidth={3} /> Done
      </span>
    );
  if (state === "you")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ab5a]/20 px-2 py-0.5 text-[12px] font-bold text-[#92400e]">
        <span className="size-1.5 rounded-full bg-[#d97706]" /> Needs you
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3364dd]/15 px-2 py-0.5 text-[12px] font-bold text-[#111827]">
      <span className="size-1.5 animate-pulse rounded-full bg-[#3364dd]" /> Working
    </span>
  );
}

function Tile({
  agent,
  job,
  icon,
  computer,
  state,
  foot,
  children,
}: {
  agent: string;
  job: string;
  icon: ReactNode;
  computer: string;
  state: State;
  foot: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgb(16_24_40/0.04)]">
      <header className="flex h-[48px] shrink-0 items-center gap-2.5 border-b border-[#eeeff1] px-3.5">
        <Face name={agent} size={26} />
        <span className="min-w-0 leading-tight">
          <span className="block text-[14px] font-semibold">{agent}</span>
          <span className="flex items-center gap-1 text-[12px] text-[#6b7280] [&_svg]:size-3">
            {icon}
            {job}
          </span>
        </span>
        <span className="ml-auto shrink-0">
          <Status state={state} />
        </span>
      </header>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
      <footer className="flex h-[34px] shrink-0 items-center gap-1.5 border-t border-[#eeeff1] px-3.5 text-[12px] text-[#6b7280]">
        <Monitor className="size-3.5 shrink-0" strokeWidth={1.8} />
        <span className="shrink-0">{computer}</span>
        <span className="ml-auto min-w-0 truncate">{foot}</span>
      </footer>
    </article>
  );
}

/** Fades a piece in once the work reaches it. */
function Part({ on, className, children }: { on: boolean; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("transition-[opacity,translate] duration-500", on ? "opacity-100" : "translate-y-1 opacity-0", className)}>
      {children}
    </div>
  );
}

/* support: Echo works through the inbox -------------------------------- */

const tickets = [
  { from: "Orbit Labs", subject: "Export to CSV is greyed out" },
  { from: "Kestrel", subject: "Charged twice this month", escalate: true },
  { from: "Halcyon", subject: "SSO loops on Safari" },
  { from: "Pinewood", subject: "How do I add a seat?" },
  { from: "Tidewater", subject: "Invoice needs our VAT ID" },
];

function TicketChip({ st }: { st: "new" | "writing" | "sent" | "ana" }) {
  const base = "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-px text-[11.5px] font-semibold";
  if (st === "sent") return <span className={cn(base, "bg-[#3daa7c]/12 text-[#065f46]")}>Replied</span>;
  if (st === "ana") return <span className={cn(base, "bg-[#e8ab5a]/20 text-[#92400e]")}>To Ana</span>;
  if (st === "writing")
    return (
      <span className={cn(base, "bg-[#3364dd]/12 text-[#3364dd]")}>
        <LoaderCircle className="size-3 animate-spin" strokeWidth={2.4} /> Writing
      </span>
    );
  return <span className={cn(base, "bg-[#f0f1f3] text-[#6b7280]")}>New</span>;
}

function InboxTile({ t }: { t: number }) {
  const k = (t + 2) % (tickets.length + 3);
  const answered = Math.min(k, tickets.length);
  return (
    <Tile
      agent="Echo"
      job="Support inbox"
      icon={<Inbox />}
      computer="Mac-mini-3"
      state={answered === tickets.length ? "done" : "work"}
      foot={`${18 + answered} of 23 answered today`}
    >
      <ul className="divide-y divide-[#f1f2f4] px-3.5 pt-1">
        {tickets.map((x, i) => (
          <li key={x.from} className="flex h-[42px] items-center gap-2.5 text-[13px]">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#f0f1f3] text-[11px] font-bold text-[#6b7280]">
              {x.from[0]}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate font-medium">{x.subject}</span>
              <span className="block text-[11.5px] text-[#9ca3af]">{x.from}</span>
            </span>
            <TicketChip st={i < answered ? (x.escalate ? "ana" : "sent") : i === answered ? "writing" : "new"} />
          </li>
        ))}
      </ul>
    </Tile>
  );
}

/* data: Owen builds the weekly revenue report ------------------------- */

const REV = [31.4, 33.9, 33.1, 36.8, 39.2, 38.5, 42.7, 46.2];

function ChartTile({ t }: { t: number }) {
  const k = (t + 5) % (REV.length + 4);
  const n = Math.min(k + 1, REV.length);
  const done = k >= REV.length;
  const last = REV[n - 1]!;
  const max = Math.max(...REV);
  return (
    <Tile
      agent="Owen"
      job="Data & reports"
      icon={<ChartColumn />}
      computer="NVIDIA DGX"
      state={done ? "done" : "work"}
      foot={done ? "Sent to #leadership" : "Querying Stripe and the warehouse"}
    >
      <div className="flex h-full flex-col px-4 pt-3 pb-2.5">
        <p className="text-[12px] text-[#6b7280]">Weekly revenue</p>
        <p className="mt-0.5 flex items-baseline gap-2">
          <span className="text-[26px] leading-8 font-semibold tracking-[-0.02em] tabular-nums">${last.toFixed(1)}k</span>
          <span className="text-[12px] font-semibold text-[#3daa7c]">+{Math.round((last / REV[0]! - 1) * 100)}% since Oct</span>
        </p>
        <div className="mt-auto flex h-[112px] items-end gap-2">
          {REV.map((v, i) => (
            <span
              key={i}
              className={cn(
                "flex-1 rounded-t-[4px] transition-[height] duration-500",
                i === n - 1 ? "bg-[#3364dd]" : "bg-[#3364dd]/25",
              )}
              style={{ height: i < n ? `${(v / max) * 100}%` : "0%" }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[10.5px] text-[#9ca3af]">
          <span>Oct 6</span>
          <span>Nov 24</span>
        </div>
      </div>
    </Tile>
  );
}

/* marketing: Lena puts a landing page together ------------------------ */

function PageTile({ t }: { t: number }) {
  const k = (t + 1) % 8;
  const built = Math.min(k, 4);
  const done = k >= 5;
  return (
    <Tile
      agent="Lena"
      job="Landing pages"
      icon={<LayoutTemplate />}
      computer="Mac-mini-1"
      state={done ? "done" : "work"}
      foot={built < 4 ? `Building section ${built + 1} of 4` : done ? "Preview deployed · 4 sections" : "Deploying preview"}
    >
      <div className="h-full bg-[#f6f6f4] p-3">
        <div className="h-full overflow-hidden rounded-lg border border-[#e5e7eb] bg-white">
          <Part on={built >= 1} className="flex h-6 items-center gap-2 border-b border-[#f1f2f4] px-3">
            <span className="size-2.5 rounded-[3px] bg-[#111827]" />
            <span className="h-1.5 w-8 rounded bg-[#e5e7eb]" />
            <span className="ml-auto h-1.5 w-6 rounded bg-[#e5e7eb]" />
            <span className="h-1.5 w-6 rounded bg-[#e5e7eb]" />
            <span className="h-3 w-10 rounded-full bg-[#111827]" />
          </Part>
          <Part on={built >= 2} className="px-4 pt-4 text-center">
            <p className="font-serif text-[21px] leading-tight tracking-[-0.01em]">Offline mode is here.</p>
            <span className="mx-auto mt-2 block h-1.5 w-44 rounded bg-[#e5e7eb]" />
            <span className="mx-auto mt-1 block h-1.5 w-28 rounded bg-[#e5e7eb]" />
            <span className="mx-auto mt-3 block h-5 w-24 rounded-full bg-[#ea580c]" />
          </Part>
          <Part on={built >= 3} className="mt-4 grid grid-cols-3 gap-2 px-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="flex h-12 flex-col gap-1 rounded-md bg-[#f6f6f4] p-2">
                <span className="size-2.5 rounded-sm bg-[#ea580c]/40" />
                <span className="h-1 w-4/5 rounded bg-[#e5e7eb]" />
                <span className="h-1 w-3/5 rounded bg-[#e5e7eb]" />
              </span>
            ))}
          </Part>
          <Part on={built >= 4} className="mx-3 mt-2 h-6 rounded-md bg-[#111827]" />
        </div>
      </div>
    </Tile>
  );
}

/* code: Apex fixes the slow checkout ---------------------------------- */

const term: { t: string; k?: "cmd" | "ok" | "arrow" }[] = [
  { t: "git switch -c fix/checkout-index", k: "cmd" },
  { t: "+ index on orders.user_id", k: "ok" },
  { t: "pnpm test", k: "cmd" },
  { t: "✓ 214 passed · 3.2s", k: "ok" },
  { t: "gh pr create --fill", k: "cmd" },
  { t: "→ #812 opened · 4/4 checks", k: "arrow" },
];

function TerminalTile({ t }: { t: number }) {
  const k = t % (term.length + 3);
  const n = Math.min(k + 1, term.length);
  const done = k >= term.length;
  return (
    <Tile
      agent="Apex"
      job="Code"
      icon={<SquareTerminal />}
      computer="Mac-mini-2"
      state={done ? "done" : "work"}
      foot={done ? "#812 waiting on review" : "~/northwind/api"}
    >
      <div className="flex h-full flex-col justify-end bg-term px-3.5 py-3 font-mono text-[12px] leading-[1.8] text-[#e8e4de]">
        {term.slice(0, n).map((l, i) => (
          <div
            key={i}
            className={cn(
              "truncate whitespace-pre",
              l.k === "ok" && "text-[#7fd49b]",
              l.k === "arrow" && "text-[#9cc5ee]",
            )}
          >
            {l.k === "cmd" ? <span className="text-[#8a847c]">$ </span> : null}
            {l.t}
          </div>
        ))}
        <div>
          <span className="text-[#8a847c]">$ </span>
          <span className="inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-[#e8e4de]" />
        </div>
      </div>
    </Tile>
  );
}

/* research: Nova reads up on competitor pricing ----------------------- */

const sources = ["Kestrel · pricing page", "Halcyon · changelog", "G2 · 140 reviews", "Analyst note · Q3"];
const findings = [
  { at: 2, text: "Kestrel moved to per seat, $18 a month" },
  { at: 4, text: "Offline is the top ask in G2 reviews" },
];

function ResearchTile({ t }: { t: number }) {
  const k = (t + 4) % (sources.length + 4);
  const read = Math.min(k, sources.length);
  const done = read === sources.length;
  return (
    <Tile
      agent="Nova"
      job="Research"
      icon={<Globe />}
      computer="Mac Ultra"
      state={done ? "done" : "work"}
      foot={done ? "Brief sent to Ana · 2 pages" : `${8 + read} of 12 sources read`}
    >
      <div className="px-4 pt-3">
        <p className="text-[13px] font-semibold">Competitor pricing</p>
        <ul className="mt-1.5">
          {sources.map((s, i) => (
            <li key={s} className="flex h-[25px] items-center gap-2 text-[12.5px]">
              {i < read ? (
                <Check className="size-3.5 shrink-0 text-[#3daa7c]" strokeWidth={2.6} />
              ) : i === read ? (
                <LoaderCircle className="size-3.5 shrink-0 animate-spin text-[#3364dd]" strokeWidth={2.4} />
              ) : (
                <span className="mx-[3px] size-2 shrink-0 rounded-full bg-[#e5e7eb]" />
              )}
              <span className={cn("truncate", i <= read ? "text-[#111827]" : "text-[#9ca3af]")}>{s}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 rounded-lg bg-[#f6f6f4] px-3 py-2">
          <p className="text-[11px] font-semibold tracking-[0.04em] text-[#6b7280] uppercase">Findings</p>
          {findings.map((f) => (
            <Part key={f.at} on={read >= f.at} className="mt-1 flex gap-1.5 text-[12.5px] leading-snug">
              <span className="mt-[7px] size-1 shrink-0 rounded-full bg-[#111827]" />
              {f.text}
            </Part>
          ))}
        </div>
      </div>
    </Tile>
  );
}

/* writing: Juno drafts the launch post -------------------------------- */

const POST =
  "Starting today, Cyborg works offline. Agents keep running on your computers when the Wi-Fi drops, and everything syncs the moment you are back.";

function DocTile({ t }: { t: number }) {
  const k = (t + 3) % 10;
  const typed = Math.min(POST.length, Math.round((POST.length * k) / 6));
  const done = typed === POST.length;
  const text = POST.slice(0, typed);
  return (
    <Tile
      agent="Juno"
      job="Launch posts"
      icon={<FileText />}
      computer="Ana's MacBook Pro"
      state={done ? "you" : "work"}
      foot={`Draft 3 · ${text ? text.split(/\s+/).length : 0} words`}
    >
      <div className="flex h-full flex-col px-4 pt-3 pb-3">
        <p className="text-[11px] font-semibold tracking-[0.04em] text-[#9ca3af] uppercase">Blog post</p>
        <p className="mt-1 font-serif text-[19px] leading-tight tracking-[-0.01em]">Offline mode is here</p>
        <p className="mt-2 text-[13px] leading-[1.55] text-[#374151]">
          {text}
          {done ? null : <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-blink bg-[#111827]" />}
        </p>
        <Part on={done} className="mt-auto flex items-center gap-2 rounded-lg border border-[#e5e7eb] px-2.5 py-1.5 text-[12.5px]">
          <span className="min-w-0 flex-1 truncate text-[#6b7280]">Post it to the blog Thursday?</span>
          <span className="rounded-full bg-[#18181b] px-2.5 py-0.5 text-[12px] font-medium text-white">Approve</span>
        </Part>
      </div>
    </Tile>
  );
}

/* the scene ----------------------------------------------------------- */

function Count({ children }: { children: string }) {
  return <span className="rounded-full bg-[#e5e7eb] px-[5.6px] py-px text-[11px] leading-4 font-medium text-[#9ca3af]">{children}</span>;
}

/** `play` comes from the frame around it: an observer inside a zoomed box never hears about scrolling. */
export function WorkScene({ play }: { play: boolean }) {
  const t = useClock(play);
  return (
    <div className="size-full">
      <AppCanvas active="Agents">
        <section className="flex min-w-0 flex-1 flex-col" aria-label="All sessions">
          {/* the Agents page header, on its All sessions tab */}
          <div className="flex h-[46px] shrink-0 items-center border-b border-[#e5e7eb] px-[15px]">
            <span className="flex items-center gap-[7px] text-[15px] font-semibold">
              <AgentsIcon size={15} className="text-[#6b7280]" />
              Agents
            </span>
            <span className="ml-[9px] flex items-center gap-[5.6px] text-[11px] text-[#6b7280]">
              <span className="size-1.5 rounded-full bg-[#3daa7c]" />6 working on 6 computers
            </span>
            <span className="mx-[13px] h-4 w-px bg-[#e5e7eb]" />
            <span className="flex h-full items-center gap-[7px] px-[9.4px] text-[13px] font-medium text-[#6b7280]">
              <Sparkles className="size-[13px]" strokeWidth={2} />
              Agents
              <Count>24</Count>
            </span>
            <span className="relative flex h-full items-center gap-[7px] px-[9.4px] text-[13px] font-medium">
              <Users className="size-[13px]" strokeWidth={2} />
              All sessions
              <Count>6</Count>
              <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#3364dd]" />
            </span>
            <span className="flex h-full items-center gap-[7px] px-[9.4px] text-[13px] font-medium text-[#6b7280]">
              <FileText className="size-[13px]" strokeWidth={2} />
              Skills
            </span>
            <span className="ml-auto inline-flex h-[30px] items-center gap-[5.6px] rounded-[10px] border border-[#e5e7eb] bg-white px-[9.4px] text-[13px] font-medium">
              <Plus className="size-[14px]" strokeWidth={2} />
              New session
            </span>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-3 bg-[#fbfbfb] p-4">
            <InboxTile t={t} />
            <ChartTile t={t} />
            <PageTile t={t} />
            <TerminalTile t={t} />
            <ResearchTile t={t} />
            <DocTile t={t} />
          </div>
        </section>
      </AppCanvas>
    </div>
  );
}

/** The product on the warm desk photo, as on v1, with the app inside a glassy bezel. */
export function ProductShotV7() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px 0px -10% 0px" });
  return (
    <section aria-label="The Cyborg workspace" className="px-2 sm:px-3">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#2a2420]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Photo name="warmDesk" alt="" sizes="480px" className="scale-125 opacity-90 blur-2xl saturate-[1.15]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/35" />
        </div>

        <div className="px-3 pt-10 pb-0 sm:px-10 sm:pt-14 sm:pb-10 lg:px-16">
          <div data-reveal className="mx-auto max-w-[620px] text-center">
            <h2 className="font-serif text-[30px] leading-[1.06] tracking-[-0.02em] text-balance text-white sm:text-[40px]">
              One workspace. Every kind of work.
            </h2>
            <p className="mx-auto mt-4 max-w-[480px] text-[15px] leading-6 text-pretty text-white/75 sm:text-base">
              Support, reports, research, code and launches run side by side, each agent on its own computer. Everyone
              sees the work as it happens.
            </p>
          </div>
          {/*
           * Phones get the whole app: the frame keeps a wide width, sits in
           * from the left and runs off the right and bottom edges like a
           * cropped screenshot. The 430px box is shorter than the frame, so
           * the panel cuts it through the second row of sessions.
           */}
          <div
            ref={ref}
            data-reveal
            className="mt-9 ml-6 h-[430px] w-[600px] sm:mx-auto sm:mt-11 sm:h-auto sm:w-auto sm:max-w-[1040px]"
          >
            {/* the app on its own in a glassy bezel: no browser bar, no address */}
            <div className="rounded-[18px] bg-white/15 p-1.5 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/30 ring-inset backdrop-blur-sm">
              <div className="overflow-hidden rounded-xl ring-1 ring-black/5">
                <Scaled width={1240} height={740} min={0.55}>
                  <WorkScene play={inView} />
                </Scaled>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
