"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Bot, Check, Hand, HeartPulse, Loader2, Lock, Package, Play, Sun, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { AgentAvatar, HumanAvatar, StatusDot } from "@/components/ui/people";

/*
 * The agent's own Chrome, with Nova at the wheel: its cursor opens each
 * account, types the renewal note, saves it and moves on, then the batch
 * starts over. "Take over" really hands the browser to you (Nova pauses where
 * it is) and "Hand back" lets it carry on. It only runs while on screen;
 * with reduced motion it holds still mid-batch, like a screenshot.
 */

type Status = "queued" | "editing" | "updated";

type Account = { name: string; slug: string; stage: string; note: string; mark: LucideIcon; tint: string };

const accounts: Account[] = [
  { name: "Acme Robotics", slug: "acme-robotics", stage: "Renewal", note: "Renews Mar 1 at 120 seats. Dana wants SSO before she signs.", mark: Bot, tint: "bg-[#e8590c]" },
  { name: "Helio Labs", slug: "helio-labs", stage: "Expansion", note: "Adding the data team, +35 seats. Quote went out Tuesday.", mark: Sun, tint: "bg-[#d9822b]" },
  { name: "Parcel & Co", slug: "parcel-co", stage: "Renewal", note: "Ana confirmed on the call. Moving them to annual billing.", mark: Package, tint: "bg-[#6741d9]" },
  { name: "Lumen Health", slug: "lumen-health", stage: "New", note: "Security review passed. Contract is out for signature.", mark: HeartPulse, tint: "bg-[#0c8599]" },
];

/** The company's mark in the CRM (v7), or the blank tile the other versions show. */
function AccountMark({ a, logos }: { a: Account; logos: boolean }) {
  if (!logos) return <span className="size-5 shrink-0 rounded-md bg-sand-2" />;
  const Mark = a.mark;
  return (
    <span className={cn("grid size-5 shrink-0 place-items-center rounded-md text-white shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]", a.tint)}>
      <Mark className="size-3" strokeWidth={2.2} />
    </span>
  );
}

type Phase = "intro" | "toRow" | "open" | "toNote" | "typing" | "toSave" | "saving" | "saved" | "done" | "reset";
type Scene = { status: Status[]; row: number; phase: Phase; typed: number; clicks: number };

const START: Scene = { status: ["updated", "updated", "queued", "queued"], row: 2, phase: "intro", typed: 0, clicks: 0 };
const STILL: Scene = { status: ["updated", "updated", "editing", "queued"], row: 2, phase: "intro", typed: 0, clicks: 0 };

const OPEN: Phase[] = ["open", "toNote", "typing", "toSave", "saving"];

/** How long each step holds before the next one (cursor moves take ~750ms). */
function hold({ phase, row, typed }: Scene) {
  if (phase === "typing") {
    const note = accounts[row]!.note;
    if (typed >= note.length) return 450;
    const c = note[typed]!;
    return c === " " ? 60 : ".,".includes(c) ? 180 : 24 + ((typed * 53) % 34);
  }
  return { intro: 700, toRow: 850, open: 650, toNote: 750, toSave: 750, saving: 650, saved: 900, done: 3400, reset: 900 }[phase];
}

function advance(s: Scene): Scene {
  const set = (i: number, v: Status) => s.status.map((x, j) => (j === i ? v : x));
  switch (s.phase) {
    case "intro":
    case "reset":
      return { ...s, phase: "toRow" };
    case "toRow":
      return { ...s, phase: "open", status: set(s.row, "editing"), clicks: s.clicks + 1 };
    case "open":
      return { ...s, phase: "toNote" };
    case "toNote":
      return { ...s, phase: "typing", clicks: s.clicks + 1 };
    case "typing":
      return s.typed < accounts[s.row]!.note.length ? { ...s, typed: s.typed + 1 } : { ...s, phase: "toSave" };
    case "toSave":
      return { ...s, phase: "saving", clicks: s.clicks + 1 };
    case "saving":
      return { ...s, phase: "saved", status: set(s.row, "updated") };
    case "saved": {
      const next = s.status.indexOf("queued");
      return next < 0 ? { ...s, phase: "done" } : { ...s, phase: "toRow", row: next, typed: 0 };
    }
    case "done":
      return { ...s, phase: "reset", status: s.status.map(() => "queued"), row: 0, typed: 0 };
  }
}

function target({ phase, row }: Scene) {
  if (phase === "toRow" || phase === "open") return `row-${row}`;
  if (phase === "toNote" || phase === "typing") return "note";
  if (phase === "toSave" || phase === "saving") return "save";
  if (phase === "saved") return `badge-${row}`;
  if (phase === "done") return "headline";
  return "idle";
}

/** Layout position inside `root`, ignoring transforms, so a sliding panel's target is where it will land. */
function offsetIn(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return n === root ? { x, y } : null;
}

function point(root: HTMLElement, name: string) {
  if (name === "idle") return { x: root.clientWidth * 0.7, y: root.clientHeight * 0.55 };
  const el = root.querySelector<HTMLElement>(`[data-cursor="${name}"]`);
  const at = el && offsetIn(el, root);
  if (!el || !at) return null;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  if (name.startsWith("row-")) return { x: at.x + Math.min(w * 0.5, 64), y: at.y + h * 0.6 };
  // rest by the field's corner so the label never covers the words being typed
  if (name === "note") return { x: at.x + w - 48, y: at.y + h - 14 };
  return { x: at.x + w * 0.5, y: at.y + h * 0.65 };
}

/** `logos` (v7) gives each account its company mark instead of a blank tile. */
export function AgentBrowser({ logos = false }: { logos?: boolean }) {
  const [rootRef, visible] = useVisible<HTMLDivElement>();
  const cursorRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [driving, setDriving] = useState(true);
  const [live, setLive] = useState(START);
  const s = reduced ? STILL : live;
  const run = driving && visible && !reduced;
  const aim = target(s);

  useEffect(() => {
    if (!run) return;
    const id = setTimeout(() => setLive(advance), hold(live));
    return () => clearTimeout(id);
  }, [live, run]);

  // glide the cursor to whatever Nova is about to touch; the first placement and resizes jump
  useLayoutEffect(() => {
    const root = rootRef.current;
    const cur = cursorRef.current;
    if (!root || !cur) return;
    const place = (instant: boolean) => {
      const p = point(root, aim);
      if (!p) return;
      if (instant) cur.style.transition = "none";
      cur.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      // near the right edge the name tag hangs to the left of the pointer instead
      if (p.x > root.clientWidth - 72) cur.dataset.flip = "";
      else delete cur.dataset.flip;
      if (instant) {
        void cur.offsetWidth;
        cur.style.transition = "";
      }
      cur.dataset.placed = "";
    };
    place(cur.dataset.placed === undefined);
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) first = false;
      else place(true);
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, [aim, rootRef]);

  const open = OPEN.includes(s.phase);
  const acct = accounts[s.row]!;
  const url = open ? `crm.northwind.io/accounts/${acct.slug}` : "crm.northwind.io/accounts";
  const updated = s.status.filter((x) => x === "updated").length;
  const focused = s.phase === "typing" || s.phase === "toSave" || s.phase === "saving";

  return (
    <div className="flex flex-1 animate-rise flex-col overflow-hidden rounded-xl bg-white shadow-float">
      {/* chrome */}
      <div className="relative flex h-9 items-center gap-2 border-b border-line px-3">
        <div className="flex gap-1" aria-hidden>
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
          <span className="size-2 rounded-full bg-line-2" />
        </div>
        <span className="mx-auto inline-flex max-w-[78%] items-center gap-1 rounded-md bg-sand-2 px-2.5 py-0.5 text-[11px] text-ink-3">
          <Lock className="size-2.5 shrink-0" aria-hidden />
          <span className="truncate">{url}</span>
        </span>
        {reduced ? null : <span key={url} aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left animate-load bg-blue-data" />}
      </div>

      <div ref={rootRef} className="relative flex h-[300px] flex-col p-3.5 text-xs">
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-ink">Accounts</span>
          {s.phase === "done" ? (
            <span data-cursor="headline" className="inline-flex animate-rise items-center gap-1 font-medium text-green">
              <Check className="size-3" /> All 4 notes updated
            </span>
          ) : (
            <span data-cursor="headline" className="truncate text-ink-3">
              Updating renewal notes · <span className="text-ink-2 tabular-nums">{updated}/4</span>
            </span>
          )}
        </div>

        <div className="relative mt-3 flex-1 overflow-hidden">
          <ul className="divide-y divide-line rounded-lg border border-line">
            {accounts.map((a, i) => {
              const st = s.status[i]!;
              return (
                <li
                  key={a.name}
                  className={cn("flex items-center gap-2.5 px-3 py-2.5 transition-colors duration-300", st === "editing" && "bg-blue-soft/60")}
                >
                  <AccountMark a={a} logos={logos} />
                  <span data-cursor={`row-${i}`} className="min-w-0 flex-1 truncate font-medium text-ink">
                    {a.name}
                  </span>
                  <span className="hidden text-ink-3 sm:inline">{a.stage}</span>
                  <span
                    key={st}
                    data-cursor={`badge-${i}`}
                    className={cn(
                      "rounded-full px-1.5 text-[10px] font-medium",
                      st !== "queued" && "animate-rise",
                      st === "updated" ? "bg-green-soft text-green" : st === "editing" ? "bg-blue-soft text-blue" : "bg-sand-2 text-ink-3",
                    )}
                  >
                    {st === "updated" ? "Updated" : st === "editing" ? "Editing…" : "Queued"}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* the account's note, slid over the list */}
          <div
            aria-hidden={!open}
            className={cn(
              "absolute inset-y-0 right-0 flex w-[84%] flex-col rounded-lg border border-line bg-white p-3 shadow-[-10px_0_24px_-14px_rgb(26_24_21/0.22)] sm:w-[62%]",
              "transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              open ? "translate-x-0 opacity-100" : "translate-x-[calc(100%+12px)] opacity-0",
            )}
          >
            <div className="flex items-center gap-2">
              <AccountMark a={acct} logos={logos} />
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{acct.name}</p>
                <p className="text-[10.5px] text-ink-3">{acct.stage} · owner Seb</p>
              </div>
            </div>
            <span className="mt-3 text-[10.5px] font-medium text-ink-3">Renewal note</span>
            <div
              data-cursor="note"
              className={cn(
                "mt-1 flex-1 rounded-md border bg-sand px-2.5 py-2 text-[11.5px] leading-[1.5] text-ink transition-[border-color,box-shadow] duration-200",
                focused ? "border-blue-data shadow-[0_0_0_3px_rgb(47_111_167/0.14)]" : "border-line",
              )}
            >
              {acct.note.slice(0, s.typed)}
              {s.phase === "typing" ? <span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-blink bg-ink" /> : null}
            </div>
            <div className="mt-2.5 flex justify-end gap-1.5">
              <span className="rounded-md px-2 py-1 text-ink-3">Cancel</span>
              <span
                data-cursor="save"
                className={cn(
                  "inline-flex items-center gap-1 rounded-md bg-ink px-2.5 py-1 font-medium text-cream",
                  s.phase === "saving" && "animate-[press_0.25s_ease-in-out]",
                )}
              >
                {s.phase === "saving" ? <Loader2 className={cn("size-3", driving && "animate-spin")} /> : null}
                {s.phase === "saving" ? "Saving" : "Save"}
              </span>
            </div>
          </div>
        </div>

        {driving ? (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-[11px] text-cream">
            <StatusDot tone="green" pulse />
            <span className="flex-1">Nova is driving, signed in as Seb, in a Chrome of its own</span>
            <button
              type="button"
              onClick={() => setDriving(false)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-0.5 font-medium text-ink transition-colors hover:bg-sand-3"
            >
              <Hand className="size-3" /> Take over
            </button>
          </div>
        ) : (
          <div className="mt-3 flex animate-rise items-center gap-2 rounded-lg border border-line bg-sand-2 px-3 py-2 text-[11px] text-ink-2">
            <HumanAvatar name="Seb" size="xs" />
            <span className="flex-1">You&apos;re driving now. Nova picks up where it left off.</span>
            <button
              type="button"
              onClick={() => setDriving(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-ink px-2 py-0.5 font-medium text-cream transition-colors hover:bg-ink-2"
            >
              <Play className="size-2.5 fill-current" /> Hand back
            </button>
          </div>
        )}

        {/* Nova's cursor */}
        {reduced ? null : (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-0 left-0 z-10 transition-opacity duration-300",
              driving ? "opacity-100" : "opacity-0",
            )}
          >
            <span
              ref={cursorRef}
              className="group absolute top-0 left-0 block opacity-0 transition-[transform,opacity] duration-[750ms] ease-[cubic-bezier(0.5,0,0.2,1)] data-placed:opacity-100"
            >
              {s.clicks > 0 ? <span key={s.clicks} className="absolute -top-3.5 -left-3.5 size-7 animate-click rounded-full bg-blue-data/40" /> : null}
              <svg
                key={`p${s.clicks}`}
                width="15"
                height="18"
                viewBox="0 0 15 18"
                className={cn("relative origin-top-left drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.25)]", s.clicks > 0 && "animate-[press_0.25s_ease-in-out]")}
              >
                <path d="M1.2 1.2v13.6l3.6-3.3 2.5 5.4 2.6-1.2-2.5-5.3h5z" fill="var(--color-blue-data)" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
              <span className="absolute top-[16px] left-[10px] inline-flex group-data-flip:right-[6px] group-data-flip:left-auto items-center gap-1 rounded-full bg-blue-data py-0.5 pr-2 pl-0.5 text-[10px] font-medium whitespace-nowrap text-white shadow-btn">
                <AgentAvatar name="Nova" size="xs" className="rounded-full" />
                Nova
              </span>
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
