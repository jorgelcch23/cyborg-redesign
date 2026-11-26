"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUp,
  AtSign,
  CalendarClock,
  Check,
  FileText,
  GitPullRequest,
  Loader2,
  Paperclip,
  Plus,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { AgentAvatar, AgentBadge, HumanAvatar, StatusDot } from "@/components/ui/people";

/*
 * The v5 hero's floating window: #launch in the Cyborg app, live. Ana types
 * a question into the composer and sends it; Nova splits the work, Apex and
 * Juno report back from their computers, Nova asks a person before merging,
 * Theo says yes, and it ships. Newest messages land on top with a ring, the
 * older ones slide down and fade into the painting, then the story starts
 * over. Two earlier messages sit underneath so the window is never empty.
 *
 * The whole story is a list of timed steps over one state, so it can be
 * paused when scrolled away and, under reduced motion, shown already played.
 */

type Status = "working" | "done" | "ask" | "approved";

type Item = {
  id: string;
  who: string;
  agent?: boolean;
  time: string;
  text: ReactNode;
  meta?: { icon: ReactNode; text: string };
  status?: Status;
  typing?: boolean;
  /** An approval: the buttons, then who said yes. */
  approval?: "open" | "pressed" | "done";
};

type State = { typed: number; sending: boolean; items: Item[]; fading: boolean };

const ASK = "@Nova what's still open for Thursday's launch?";

const mention = (text: string) => (
  <>
    <span className="rounded bg-blue-soft px-0.5 text-blue">@Nova</span>
    {text}
  </>
);

const history: Item[] = [
  { id: "h2", who: "Maya", time: "1:58 PM", text: "Launch prep starts at 2. Agents, you're up first." },
  {
    id: "h1",
    who: "Iris",
    agent: true,
    time: "9:02 AM",
    text: "Morning summary: 3 PRs merged overnight, 1 flaky test fixed.",
    status: "done",
  },
];

const START: State = { typed: 0, sending: false, items: history, fading: false };

const msg: Record<string, Item> = {
  a1: { id: "a1", who: "Ana", time: "2:41 PM", text: mention(" what's still open for Thursday's launch?") },
  n1: {
    id: "n1",
    who: "Nova",
    agent: true,
    time: "2:41 PM",
    text: "Two things: offline sync #812 and the launch post. Apex and Juno are on them.",
    meta: { icon: <Workflow />, text: "2 tasks on 2 computers" },
    status: "working",
  },
  p1: {
    id: "p1",
    who: "Apex",
    agent: true,
    time: "2:44 PM",
    text: "Offline sync is green, 4 of 4 checks. Ready to merge.",
    meta: { icon: <GitPullRequest />, text: "#812 · on Mac Ultra" },
    status: "done",
  },
  j1: {
    id: "j1",
    who: "Juno",
    agent: true,
    time: "2:45 PM",
    text: "Launch post draft 3 is up for a look.",
    meta: { icon: <FileText />, text: "launch-post.md · on Mac-mini-2" },
    status: "done",
  },
  n2: { id: "n2", who: "Nova", agent: true, time: "2:46 PM", text: "Merging #812 into main needs a yes from a person.", status: "ask", approval: "open" },
  t1: { id: "t1", who: "Theo", time: "2:47 PM", text: "Approved. Ship it 🚀" },
  n3: {
    id: "n3",
    who: "Nova",
    agent: true,
    time: "2:48 PM",
    text: "Merged #812. Juno scheduled the post for Thursday at 9.",
    meta: { icon: <CalendarClock />, text: "Thu 9:00 AM · #announcements" },
    status: "done",
  },
};

const add = (item: Item, typing = item.agent) => (s: State): State => ({ ...s, items: [{ ...item, typing }, ...s.items] });
const patch = (id: string, p: Partial<Item>) => (s: State): State => ({
  ...s,
  items: s.items.map((it) => (it.id === id ? { ...it, ...p } : it)),
});
const reveal = (id: string) => patch(id, { typing: false });

type Step = { wait: number; run: (s: State) => State };

const steps: Step[] = [
  { wait: 1200, run: (s) => s },
  ...Array.from(ASK, () => ({ wait: 36, run: (s: State) => ({ ...s, typed: s.typed + 1 }) })),
  { wait: 500, run: (s) => ({ ...s, sending: true }) },
  { wait: 260, run: (s) => add(msg.a1!)({ ...s, sending: false, typed: 0 }) },
  { wait: 800, run: add(msg.n1!) },
  { wait: 1300, run: reveal("n1") },
  { wait: 1500, run: add(msg.p1!) },
  { wait: 1200, run: reveal("p1") },
  { wait: 1200, run: add(msg.j1!) },
  { wait: 1100, run: reveal("j1") },
  { wait: 1300, run: add(msg.n2!) },
  { wait: 1000, run: reveal("n2") },
  { wait: 1700, run: patch("n2", { approval: "pressed" }) },
  { wait: 300, run: (s) => add(msg.t1!)(patch("n1", { status: "done" })(patch("n2", { approval: "done", status: "approved" })(s))) },
  { wait: 1400, run: add(msg.n3!) },
  { wait: 1200, run: reveal("n3") },
  { wait: 4200, run: (s) => ({ ...s, fading: true }) },
  { wait: 550, run: () => START },
];

/** The story already played, for reduced motion. */
const FINAL = steps.slice(0, -2).reduce((s, st) => st.run(s), START);

function StatusTag({ status }: { status: Status }) {
  const map = {
    working: { icon: <Loader2 className="size-3 animate-spin" />, text: "Working", tone: "text-blue" },
    done: { icon: <Check className="size-3" strokeWidth={2.5} />, text: "Done", tone: "text-green" },
    ask: { icon: <span className="size-1.5 animate-pulse-dot rounded-full bg-[#d08a1c]" />, text: "Needs a yes", tone: "text-amber" },
    approved: { icon: <ShieldCheck className="size-3" />, text: "Approved", tone: "text-green" },
  }[status];
  return (
    <span key={status} className={cn("inline-flex shrink-0 animate-rise items-center gap-1 text-[12px] font-medium", map.tone)}>
      {map.icon}
      {map.text}
    </span>
  );
}

function Message({ item, newest }: { item: Item; newest: boolean }) {
  return (
    <li className="grid animate-feed-in">
      <div className="min-h-0 overflow-hidden px-0.5 pt-0.5 pb-2">
        <div
          className={cn(
            "flex gap-3 rounded-xl bg-white px-3.5 py-3 transition-shadow duration-500 sm:px-4",
            newest
              ? "shadow-[0_0_0_2px_var(--color-cobalt),0_12px_28px_-12px_rgb(37_99_235/0.45)]"
              : "shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.04)]",
          )}
        >
          {item.agent ? <AgentAvatar name={item.who} size="lg" className="mt-0.5" /> : <HumanAvatar name={item.who} size="lg" className="mt-0.5" />}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] font-semibold text-ink">{item.who}</span>
              {item.agent ? <AgentBadge /> : null}
              <span className="text-[11.5px] text-ink-4">{item.time}</span>
              {item.status && !item.typing ? (
                <span className="ml-auto">
                  <StatusTag status={item.status} />
                </span>
              ) : null}
            </div>

            {item.typing ? (
              <span className="mt-1.5 inline-flex h-6 animate-rise items-center gap-1 rounded-full bg-sand-2 px-2.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-1.5 animate-typing rounded-full bg-ink-3" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </span>
            ) : (
              <div className="animate-rise">
                <p className="mt-0.5 text-[13.5px] leading-[1.45] text-pretty text-ink-2">{item.text}</p>
                {item.meta ? (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-ink-3 [&_svg]:size-3.5 [&_svg]:text-ink-4">
                    {item.meta.icon}
                    {item.meta.text}
                  </p>
                ) : null}
                {item.approval === "open" || item.approval === "pressed" ? (
                  <div className="mt-2 flex gap-1.5">
                    <span
                      className={cn(
                        "inline-flex h-7 items-center rounded-lg bg-ink px-3 text-[12px] font-medium text-white transition-transform duration-150",
                        item.approval === "pressed" && "scale-95 bg-ink-2",
                      )}
                    >
                      Approve
                    </span>
                    <span className="inline-flex h-7 items-center rounded-lg bg-sand-2 px-3 text-[12px] font-medium text-ink-2">Not now</span>
                  </div>
                ) : item.approval === "done" ? (
                  <p className="mt-1.5 inline-flex animate-rise items-center gap-1.5 text-[12px] text-ink-3">
                    <HumanAvatar name="Theo" size="xs" />
                    Theo approved · 2:47 PM
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function TeamChat() {
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const run = visible && !reduced;
  const [x, setX] = useState({ i: 0, s: START });

  useEffect(() => {
    if (!run) return;
    const id = setTimeout(
      () => setX((v) => ({ i: (v.i + 1) % steps.length, s: steps[v.i]!.run(v.s) })),
      steps[x.i]!.wait,
    );
    return () => clearTimeout(id);
  }, [run, x.i]);

  const s = reduced ? FINAL : x.s;
  const typed = ASK.slice(0, s.typed);

  return (
    <div ref={ref} aria-hidden className="relative">
      <div className="rounded-[22px] bg-white/55 p-2 shadow-[0_0_0_1px_rgb(0_0_0/0.04)] backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_60%,transparent_97%)]">
        {/* composer */}
        <div className="rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_0_0_1px_rgb(0_0_0/0.05)]">
          <p className="min-h-[40px] text-[15px] leading-6 text-ink">
            {s.typed ? (
              <>
                <span className="text-blue">{typed.slice(0, 5)}</span>
                {typed.slice(5)}
                <span className="ml-px inline-block h-[18px] w-[1.5px] translate-y-[3px] animate-blink bg-ink" />
              </>
            ) : (
              <span className="text-ink-4">Message #launch</span>
            )}
          </p>
          <div className="mt-2 flex items-center gap-1 text-ink-4">
            {[<Plus key="p" />, <AtSign key="a" />, <Paperclip key="c" />].map((icon, i) => (
              <span key={i} className="grid size-7 place-items-center rounded-lg [&_svg]:size-4">
                {icon}
              </span>
            ))}
            <span className="ml-1 hidden text-[12px] sm:inline">Nova, Apex and Juno can see this channel</span>
            <span
              className={cn(
                "ml-auto grid size-9 place-items-center rounded-xl text-white shadow-[0_6px_14px_-4px_rgb(37_99_235/0.6),inset_0_1px_0_rgb(255_255_255/0.25)] transition-[transform,background-color] duration-150",
                s.typed ? "bg-cobalt" : "bg-cobalt/70",
                s.sending && "scale-90 bg-cobalt-2",
              )}
            >
              <ArrowUp className="size-4" strokeWidth={2.5} />
            </span>
          </div>
        </div>

        {/* the channel */}
        <div className="flex items-center justify-between px-2.5 pt-3 pb-2 text-[11px] text-ink-4">
          <span className="inline-flex items-center gap-1.5 font-medium tracking-[0.06em] uppercase">
            <StatusDot tone="green" pulse /> Live in #launch
          </span>
          <span>3 people · 4 agents · 2 computers</span>
        </div>
        <div className="relative h-[250px] overflow-hidden px-0.5 sm:h-[260px]">
          <ol className={cn("transition-opacity duration-500", s.fading && "opacity-0")}>
            {s.items.map((item, i) => (
              <Message key={item.id} item={item} newest={i === 0} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
