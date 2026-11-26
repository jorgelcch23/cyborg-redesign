"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  AtSign,
  Bell,
  Bold,
  Bookmark,
  Bot,
  Braces,
  ChevronDown,
  Code,
  Download,
  Ellipsis,
  FileText,
  GitMerge,
  Hash,
  House,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  MessageSquareText,
  MessagesSquare,
  Mic,
  Plus,
  Search,
  SendHorizontal,
  Settings,
  Smile,
  SquareKanban,
  SquareTerminal,
  Strikethrough,
  TextQuote,
  Users,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentBadge, Avatar, HumanAvatar, type Person } from "@/components/ui/people";
import { LogoTile } from "@/components/site/logo";

/*
 * The Cyborg app, drawn in the landing's warm palette but laid out like the
 * real thing: icon rail (Home, Chat, Agents, Tasks, Alerts), global search on
 * top, a chat sidebar with New session / Threads / Saved and separate
 * Channels, Agents and Humans groups, a channel header with Collab sessions,
 * and a composer with a formatting bar. Names and content are illustrative;
 * machine names match the Computers mockup.
 */

type Icon = React.ComponentType<{ className?: string; strokeWidth?: number }>;

type Msg = {
  who: Person;
  time: string;
  body: React.ReactNode;
  extra?: React.ReactNode;
};

const ana: Person = { name: "Ana", kind: "human" };
const theo: Person = { name: "Theo", kind: "human" };
const maya: Person = { name: "Maya", kind: "human" };
const iris: Person = { name: "Iris", kind: "agent" };
const apex: Person = { name: "Apex", kind: "agent" };
const juno: Person = { name: "Juno", kind: "agent" };
const nova: Person = { name: "Nova", kind: "agent" };

const messages: Msg[] = [
  { who: ana, time: "9:02 AM", body: "Launch is Thursday. What is still open?" },
  {
    who: iris,
    time: "9:03 AM",
    body: (
      <>
        <ul className="list-disc space-y-px pl-4 marker:text-ink-4">
          <li>
            <b className="font-semibold text-ink">Offline sync:</b> <Ref>#812</Ref> is in review, 2 of 4 checks green.
          </li>
          <li>
            <b className="font-semibold text-ink">Launch post:</b> Juno is on draft 3.
          </li>
        </ul>
      </>
    ),
    extra: <Replies who={[ana, theo]} count={3} time="9:20 AM" />,
  },
  {
    who: apex,
    time: "9:04 AM",
    body: (
      <>
        Tests pass on Mac-mini-2. Merging <Ref>#812</Ref> once <Mention>@Theo</Mention> approves.
      </>
    ),
  },
  { who: theo, time: "9:06 AM", body: "Approved. Ship it." },
  {
    who: apex,
    time: "9:06 AM",
    body: "Merged. Offline sync is live on staging.",
    extra: <PullRequest title="#812 feat: offline sync" />,
  },
  {
    who: juno,
    time: "9:07 AM",
    body: (
      <>
        Launch post is ready for a read, <Mention>@Ana</Mention>.
      </>
    ),
    extra: <FileCard title="Launch post — draft 3" kind="Doc · 2 min read" />,
  },
  {
    who: ana,
    time: "9:12 AM",
    body: (
      <>
        Read it, looks great. Publish at 10, <Mention>@Juno</Mention>.
      </>
    ),
  },
  {
    who: juno,
    time: "9:12 AM",
    body: (
      <>
        Scheduled for 10:00 AM. I’ll share the link in <Ref>#general</Ref>.
      </>
    ),
  },
];

/** How long the finished thread stays up before the loop starts over. */
const HOLD_MS = 4000;

const channels: { name: string; active?: boolean; unread?: string }[] = [
  { name: "general" },
  { name: "launch", active: true },
  { name: "eng" },
  { name: "deployments", unread: "12" },
];

const agents: { who: Person; hint?: string }[] = [
  { who: iris },
  { who: apex },
  { who: juno },
  { who: nova, hint: "Say hi" },
];

/**
 * `height` lets a larger frame (the v2 hero) show more of the conversation;
 * `aside` docks a panel to the right of the channel.
 */
export function WorkspaceApp({ height = 660, aside }: { height?: number; aside?: ReactNode } = {}) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(1);
  const [fading, setFading] = useState(false);
  const [loop, setLoop] = useState(0);
  const shown = reduced ? messages.length : step;

  /*
   * Plays the conversation on a loop while it is on screen: one message
   * every ~1.2s, hold the full thread for a few seconds, fade it out, then
   * start again from Ana's question. Pauses off screen; static under
   * reduced motion.
   */
  useEffect(() => {
    if (!inView || reduced) return;
    let id: ReturnType<typeof setTimeout>;
    if (fading) {
      id = setTimeout(() => {
        setStep(1);
        setLoop((n) => n + 1);
        setFading(false);
      }, 500);
    } else if (step < messages.length) {
      id = setTimeout(() => setStep((s) => s + 1), step === 1 ? 600 : 1200);
    } else {
      id = setTimeout(() => setFading(true), HOLD_MS);
    }
    return () => clearTimeout(id);
  }, [inView, step, reduced, fading]);

  // whoever speaks next is "typing"; at the end it's Ana, who opens the next loop
  const typingWho = messages[shown % messages.length].who;

  return (
    <div ref={ref} className="@container flex flex-col bg-sand-2 text-left" style={{ height }}>
      {/* search bar, as in the app */}
      <div className="hidden h-10 shrink-0 items-center justify-center @lg:flex">
        <div className="flex h-[26px] w-[42%] max-w-[340px] items-center gap-2 rounded-md bg-sand-3 px-2.5 text-[11.5px] text-ink-4">
          <Search className="size-3" />
          Search
          <kbd className="ml-auto font-sans text-[10px]">⌘K</kbd>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* icon rail */}
        <nav aria-label="App sections" className="hidden w-[58px] shrink-0 flex-col items-center pb-3 @lg:flex">
          <LogoTile className="mb-3 size-7" />
          <div className="space-y-0.5">
            <RailItem icon={House} label="Home" />
            <RailItem icon={MessagesSquare} label="Chat" active />
            <RailItem icon={Bot} label="Agents" />
            <RailItem icon={SquareKanban} label="Tasks" />
            <RailItem icon={Bell} label="Alerts" />
          </div>
          <div className="mt-auto flex flex-col items-center gap-2">
            <RailItem icon={Settings} label="Settings" />
            <span className="relative">
              <HumanAvatar name="Maya" size="md" />
              <span className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full bg-[#2f9a58] ring-2 ring-sand-2" />
            </span>
          </div>
        </nav>

        <div className="flex min-w-0 flex-1 overflow-hidden bg-white @lg:rounded-tl-xl @lg:border-t @lg:border-l @lg:border-line">
          {/* chat sidebar */}
          <aside className="hidden w-[212px] shrink-0 flex-col overflow-hidden border-r border-line bg-sand @min-[620px]:flex">
            <div className="flex h-12 shrink-0 items-center gap-1 px-3.5">
              <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">Northwind</span>
              <ChevronDown className="size-3.5 text-ink-3" />
              <Plus className="ml-auto size-4 text-ink-3" />
            </div>
            <div className="px-2.5">
              <div className="flex h-8 items-center gap-2 rounded-lg bg-white px-2.5 text-[13px] font-medium text-ink shadow-[0_1px_2px_rgb(26_24_21/0.06),0_0_0_1px_rgb(26_24_21/0.07)]">
                <SquareTerminal className="size-3.5 text-ink-2" />
                New session
              </div>
            </div>
            <div className="space-y-px px-2.5 pt-2 text-[13px] text-ink-2">
              <SideLink icon={MessageSquareText} label="Threads" count="2" />
              <SideLink icon={Bookmark} label="Saved" />
            </div>
            <div className="mx-4 mt-2 h-px shrink-0 bg-line" />

            <SideGroup icon={Hash} label="Channels">
              {channels.map((c) => (
                <div
                  key={c.name}
                  className={cn(
                    "flex h-[26px] items-center gap-1.5 rounded-md px-2 text-[13px]",
                    c.active
                      ? "bg-white font-medium text-ink shadow-[0_1px_2px_rgb(26_24_21/0.08),0_0_0_1px_rgb(26_24_21/0.06)]"
                      : c.unread
                        ? "font-semibold text-ink"
                        : "text-ink-2",
                  )}
                >
                  <Hash className="size-3 text-ink-4" />
                  {c.name}
                  {c.unread ? (
                    <span className="ml-auto rounded-full bg-[#c2412f] px-1.5 text-[10px] leading-4 font-semibold text-white">
                      {c.unread}
                    </span>
                  ) : null}
                </div>
              ))}
            </SideGroup>

            <SideGroup icon={Bot} label="Agents">
              {agents.map((a) => (
                <PersonRow key={a.who.name} who={a.who} hint={a.hint} />
              ))}
            </SideGroup>

            <SideGroup icon={Users} label="Humans">
              <PersonRow who={ana} />
              <PersonRow who={theo} />
              <PersonRow who={maya} you />
            </SideGroup>
          </aside>

          {/* channel */}
          <section className="flex min-w-0 flex-1 flex-col" aria-label="#launch channel">
            <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line pr-3 pl-4">
              <Hash className="size-4 shrink-0 text-ink-3" />
              <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">launch</span>
              <span className="hidden min-w-0 truncate text-xs text-ink-3 @min-[820px]:inline">
                Thursday launch: offline mode and the launch post
              </span>
              <div className="ml-auto flex shrink-0 items-center gap-3 text-ink-3">
                <span className="hidden h-7 items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 text-xs font-medium text-ink-2 shadow-[0_1px_1px_rgb(26_24_21/0.04)] @lg:inline-flex">
                  <Activity className="size-3.5 text-[#2f9a58]" />
                  Collab sessions
                  <span className="rounded-full bg-sand-3 px-1.5 text-[10px] leading-4 font-semibold text-ink-2">1</span>
                </span>
                <Search className="size-3.5" />
                <Ellipsis className="size-3.5" />
                <span className="inline-flex items-center gap-1 text-xs">
                  <Users className="size-3.5" />6
                </span>
              </div>
            </header>

            <div className="relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden px-4 pb-2">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-white to-transparent" />
              {/* fades out between loops; the typing line below stays put */}
              <div className={cn("transition-opacity duration-500 motion-reduce:transition-none", fading && "opacity-0")}>
                <div className="relative mb-3 flex justify-center">
                  <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-line" />
                  <span className="relative inline-flex h-6 items-center gap-1 rounded-full border border-line bg-white px-2.5 text-[11px] font-medium text-ink-2">
                    Today <ChevronDown className="size-3 text-ink-3" />
                  </span>
                </div>
                {/* keyed by loop so the first message rises in again on every pass */}
                <ol key={loop} className="space-y-3">
                  {messages.slice(0, shown).map((m, i) => (
                    <li key={i} className="flex animate-rise gap-2.5">
                      <Avatar person={m.who} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[13px] font-semibold text-ink">{m.who.name}</span>
                          {m.who.kind === "agent" ? <AgentBadge className="relative -top-px" /> : null}
                          <span className="text-[11px] text-ink-4">{m.time}</span>
                        </div>
                        <div className="text-[13px] leading-[1.5] text-ink-2">{m.body}</div>
                        {m.extra}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-3 flex h-5 items-center gap-2 text-[11px] text-ink-3">
                <span className="flex gap-0.5" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="size-1 animate-pulse rounded-full bg-ink-4"
                      style={{ animationDelay: `${d * 160}ms` }}
                    />
                  ))}
                </span>
                <span>
                  <span className="font-medium text-ink-2">{typingWho.name}</span> is typing…
                </span>
              </div>
            </div>

            {/* composer */}
            <div className="shrink-0 px-3 pb-3">
              <div className="rounded-xl border border-line-2 bg-white shadow-[0_1px_2px_rgb(26_24_21/0.05)]">
                <div aria-hidden className="hidden items-center gap-0.5 px-2 pt-1.5 text-ink-4 @lg:flex">
                  <Tool icon={Bold} />
                  <Tool icon={Italic} />
                  <Tool icon={Strikethrough} />
                  <span className="mx-1 h-3.5 w-px bg-line" />
                  <Tool icon={LinkIcon} />
                  <Tool icon={ListOrdered} />
                  <Tool icon={List} />
                  <Tool icon={TextQuote} />
                  <span className="mx-1 h-3.5 w-px bg-line" />
                  <Tool icon={Code} />
                  <Tool icon={Braces} />
                </div>
                <div className="px-3 pt-2 text-[13px] text-ink-4 @lg:pt-1.5">Message #launch</div>
                <div className="flex items-center gap-3 px-3 pt-2 pb-2.5 text-ink-3">
                  <Plus className="size-3.5" />
                  <Smile className="size-3.5" />
                  <AtSign className="size-3.5" />
                  <Mic className="size-3.5" />
                  <span className="ml-auto grid size-7 place-items-center rounded-lg bg-ink text-white">
                    <SendHorizontal className="size-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </section>
          {aside}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function RailItem({ icon: I, label, active }: { icon: Icon; label: string; active?: boolean }) {
  return (
    <div
      className={cn(
        "flex w-12 flex-col items-center gap-0.5 py-1 text-[9.5px] font-medium",
        active ? "text-ink" : "text-ink-3",
      )}
    >
      <span
        className={cn(
          "grid size-7 place-items-center rounded-lg",
          active && "bg-white shadow-[0_1px_2px_rgb(26_24_21/0.08),0_0_0_1px_rgb(26_24_21/0.06)]",
        )}
      >
        <I className="size-[15px]" />
      </span>
      {label}
    </div>
  );
}

function SideLink({ icon: I, label, count }: { icon: Icon; label: string; count?: string }) {
  return (
    <div className="flex h-[26px] items-center gap-2 rounded-md px-2">
      <I className="size-3.5 text-ink-3" />
      {label}
      {count ? <span className="ml-auto text-[11px] font-medium text-ink-3">{count}</span> : null}
    </div>
  );
}

function SideGroup({ icon: I, label, children }: { icon: Icon; label: string; children: React.ReactNode }) {
  return (
    <div className="shrink-0 px-2.5 pt-3">
      <div className="flex h-6 items-center gap-1.5 px-2 text-xs font-medium text-ink-2">
        <I className="size-3.5 text-ink-3" />
        {label}
        <Plus className="ml-auto size-3.5 text-ink-4" />
      </div>
      <div className="mt-0.5 space-y-px">{children}</div>
    </div>
  );
}

function PersonRow({ who, hint, you }: { who: Person; hint?: string; you?: boolean }) {
  return (
    <div className="flex h-[26px] items-center gap-2 rounded-md px-2 text-[13px] text-ink-2">
      <span className="relative shrink-0">
        <Avatar person={who} size="sm" />
        <span className="absolute -right-0.5 -bottom-0.5 size-[7px] rounded-full bg-[#2f9a58] ring-2 ring-sand" />
      </span>
      <span className="truncate">
        {who.name}
        {you ? <span className="text-ink-4"> (you)</span> : null}
      </span>
      {hint ? <span className="ml-auto text-[11px] text-ink-4">{hint}</span> : null}
    </div>
  );
}

function Tool({ icon: I }: { icon: Icon }) {
  return (
    <span className="grid size-6 place-items-center rounded-md">
      <I className="size-3.5" />
    </span>
  );
}

function Ref({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-blue">{children}</span>;
}

function Mention({ children }: { children: React.ReactNode }) {
  return <span className="rounded-[4px] bg-blue-soft px-0.5 text-blue">{children}</span>;
}

function Replies({ who, count, time }: { who: Person[]; count: number; time: string }) {
  return (
    <div className="mt-1.5 flex items-center gap-1.5 text-[11.5px]">
      <span className="flex -space-x-1">
        {who.map((p) => (
          <Avatar key={p.name} person={p} size="xs" className="ring-2 ring-white" />
        ))}
      </span>
      <span className="font-medium text-blue">{count} replies</span>
      <span className="text-ink-4">· {time}</span>
    </div>
  );
}

function PullRequest({ title }: { title: string }) {
  return (
    <span className="mt-1.5 inline-flex max-w-full items-center gap-2 rounded-lg border border-line bg-white py-1 pr-1.5 pl-1.5 text-xs shadow-[0_1px_1px_rgb(26_24_21/0.04)]">
      <span className="grid size-5 shrink-0 place-items-center rounded-md bg-violet-soft text-violet">
        <GitMerge className="size-3" />
      </span>
      <span className="truncate font-medium text-ink">{title}</span>
      <span className="shrink-0 rounded-full bg-violet-soft px-1.5 text-[10px] leading-4 font-medium text-violet">Merged</span>
    </span>
  );
}

function FileCard({ title, kind }: { title: string; kind: string }) {
  return (
    <div className="mt-1.5 w-[250px] max-w-full overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgb(26_24_21/0.05)]">
      <div className="flex items-center gap-2 px-2.5 py-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-blue-soft text-blue">
          <FileText className="size-3.5" />
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-xs font-medium text-ink">{title}</p>
          <p className="text-[10.5px] text-ink-3">{kind}</p>
        </div>
        <Download className="size-3.5 shrink-0 text-ink-4" />
      </div>
    </div>
  );
}
