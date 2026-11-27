"use client";

import { useEffect, useState } from "react";
import { Globe, Hand, Square, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentBadge, Avatar, SourceBadge, StatusDot, type Person } from "@/components/ui/people";
import { Segmented } from "@/components/ui/segmented";
import { AgentBrowser } from "./agent-browser";

type Line = { t: string; k?: "cmd" | "ok" | "warn" | "dim" | "arrow" };

const lines: Line[] = [
  { t: "kubectl get pods -l app=gw", k: "cmd" },
  { t: "NAME     READY  RESTARTS  AGE", k: "dim" },
  { t: "gw-7f9   1/1    9         6h" },
  { t: "gw-2c1   1/1    4         6h" },
  { t: "cy heap --pid gw-7f9 --watch", k: "cmd" },
  { t: "heap 1.42 GB ↑ 40 MB/min", k: "warn" },
  { t: "retained: PresenceRegistry 88%" },
  { t: "git switch -c fix/gw-oom", k: "cmd" },
  { t: "cy patch registry.ts --evict", k: "cmd" },
  { t: "+ ttl 90s on disconnect", k: "ok" },
  { t: "pnpm test", k: "cmd" },
  { t: "✓ 214 passed · 3.2s", k: "ok" },
  { t: 'gh pr create -t "fix: gw OOM"', k: "cmd" },
  { t: "→ #874 waiting on review", k: "arrow" },
];

const seb: Person = { name: "Seb", kind: "human" };
const theo: Person = { name: "Theo", kind: "human" };
const owen: Person = { name: "Owen", kind: "human" };
const nova: Person = { name: "Nova", kind: "agent" };

const thread: { who: Person; time: string; text: React.ReactNode; via?: "Slack" }[] = [
  { who: seb, time: "1:11 PM", text: "gateway pods are flapping again — presence keeps dropping on mobile" },
  { who: theo, time: "1:13 PM", text: "not just you — mine dropped twice while I was typing that", via: "Slack" },
  {
    who: owen,
    time: "1:14 PM",
    text: (
      <>
        <span className="rounded bg-blue-soft px-1 text-blue">@Nova</span> take a look? I am mid-release and cannot stop to page anyone
      </>
    ),
    via: "Slack",
  },
  {
    who: nova,
    time: "1:15 PM",
    text: "Six hours of pod events read: 9 OOMKills across 3 gateway pods, heap climbing 40 MB/min. Fix is up as #874, 214 tests green, waiting on review.",
  },
  { who: seb, time: "1:19 PM", text: "reviewing now. Can you watch it for an hour after it lands?" },
];

/** One live session, labelled with what it is and where it runs. */
function SessionPane({ icon, label, where, children }: { icon: React.ReactNode; label: string; where: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col rounded-[var(--radius-frame)] border border-line bg-sand p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-ink [&_svg]:size-3.5">
          {icon}
          {label}
          <span className="truncate font-normal text-ink-3">· {where}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-green">
          <StatusDot tone="green" pulse /> live
        </span>
      </div>
      {children}
    </div>
  );
}

/**
 * `split` (v7): no thread, just the work. The terminal and the browser sit
 * side by side as two live sessions, so the section shows what agents do on
 * a computer rather than another conversation.
 */
export function IncidentTerminal({ logos = false, split = false }: { logos?: boolean; split?: boolean }) {
  const [tab, setTab] = useState<"Terminal" | "Browser">("Terminal");

  if (split)
    return (
      <div className="grid gap-3 md:grid-cols-2">
        <SessionPane icon={<SquareTerminal />} label="Terminal" where="fixing the gateway on build-server">
          <Terminal />
        </SessionPane>
        <SessionPane icon={<Globe />} label="Browser" where="updating renewals in the CRM">
          <AgentBrowser logos={logos} />
        </SessionPane>
      </div>
    );

  return (
    <div className="grid overflow-hidden rounded-[var(--radius-frame)] border border-line bg-white md:grid-cols-[1fr_1.12fr]">
      {/* thread */}
      <div className="flex flex-col border-b border-line md:border-r md:border-b-0">
        <div className="flex h-12 items-center gap-2 border-b border-line px-4 text-sm">
          <span className="text-ink-3">#</span>
          <span className="font-semibold text-ink">incident</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-sand-2 px-2 py-0.5 text-[11px] font-medium text-ink-2">
            <SquareTerminal className="size-3" /> 1 terminal
          </span>
        </div>
        <ol className="flex-1 space-y-3.5 p-4">
          {thread.map((m, i) => (
            <li key={i} className="flex gap-2.5">
              <Avatar person={m.who} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-semibold text-ink">{m.who.name}</span>
                  {m.who.kind === "agent" ? <AgentBadge /> : null}
                  {m.via ? <SourceBadge source={m.via} /> : null}
                  <span className="text-[11px] text-ink-4">{m.time}</span>
                </div>
                <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-2">{m.text}</p>
                {m.who.kind === "agent" ? (
                  <div className="mt-1.5 flex gap-1 text-[11px]">
                    <span className="rounded-full border border-line bg-sand px-1.5">👍 4</span>
                    <span className="rounded-full border border-line bg-sand px-1.5">🔥 2</span>
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* session */}
      <div className="flex flex-col bg-sand p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between">
          <Segmented
            label="Agent session"
            value={tab}
            onChange={setTab}
            options={[
              { value: "Terminal", label: <span className="inline-flex items-center gap-1.5"><SquareTerminal className="size-3.5" />Terminal</span> },
              { value: "Browser", label: <span className="inline-flex items-center gap-1.5"><Globe className="size-3.5" />Browser</span> },
            ]}
          />
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green">
            <StatusDot tone="green" pulse /> live
          </span>
        </div>
        {tab === "Terminal" ? <Terminal /> : <AgentBrowser logos={logos} />}
      </div>
    </div>
  );
}

function Terminal() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const n = reduced ? lines.length : step;

  useEffect(() => {
    if (!inView || reduced || step >= lines.length) return;
    const next = lines[step];
    const id = setTimeout(() => setStep((x) => x + 1), next?.k === "cmd" ? 700 : 260);
    return () => clearTimeout(id);
  }, [inView, step, reduced]);

  return (
    <div ref={ref} className="flex flex-1 flex-col overflow-hidden rounded-xl bg-term text-[#e8e4de] shadow-float">
      <div className="flex h-9 items-center gap-2 border-b border-term-line px-3 text-[11px] text-[#a9a39b]">
        <SquareTerminal className="size-3.5" />
        <span className="font-medium text-[#e8e4de]">Nova</span> — build-server
        <span className="ml-auto hidden truncate font-mono sm:inline">nova@build-server ~/gateway</span>
      </div>
      <div className="relative h-[300px] overflow-hidden px-3.5 py-3 font-mono text-[11.5px] leading-[1.7]">
        <div className="absolute inset-x-3.5 bottom-3">
          {lines.slice(0, n).map((l, i) => (
            <div
              key={i}
              className={cn(
                "truncate whitespace-pre",
                l.k === "dim" && "text-[#8a847c]",
                l.k === "ok" && "text-[#7fd49b]",
                l.k === "warn" && "text-[#f0b867]",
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
      </div>
      <div className="flex items-center gap-2 border-t border-term-line px-3 py-2 text-[11px] text-[#a9a39b]">
        <span className="font-mono">audit · as seb</span>
        <span className="ml-auto inline-flex h-6 items-center gap-1 rounded-md bg-[#e8e4de] px-2 font-medium text-term">
          <Hand className="size-3" /> Take over
        </span>
        <span className="inline-flex h-6 items-center gap-1 rounded-md border border-term-line px-2 font-medium text-[#e8e4de]">
          <Square className="size-2.5 fill-current" /> Stop
        </span>
      </div>
    </div>
  );
}
