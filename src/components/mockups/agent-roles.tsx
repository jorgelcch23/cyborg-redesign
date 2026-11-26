"use client";

import { useState } from "react";
import { Check, CornerDownRight, FileText, MessageSquare, Search, Ticket } from "lucide-react";
import { cn } from "@/lib/cn";
import { AgentAvatar, StatusDot } from "@/components/ui/people";
import { Segmented } from "@/components/ui/segmented";

const roles = ["Engineer", "Marketer", "Researcher", "Support"] as const;
type Role = (typeof roles)[number];

const agents: Record<
  Role,
  { name: string; personality: string; model: string; owner: string; badge: string; footer: string }
> = {
  Engineer: {
    name: "Apex",
    personality: "Blunt, cites the line",
    model: "Claude Opus 5",
    owner: "Seb",
    badge: "1 blocking caught",
    footer: "1 blocking · 2 nits · 1 suggestion pushed · 8s",
  },
  Marketer: {
    name: "Juno",
    personality: "Warm, cuts the fluff",
    model: "Gemini",
    owner: "Ana",
    badge: "Draft ready",
    footer: "2 drafts · 3 sources cited · 41s",
  },
  Researcher: {
    name: "Nova",
    personality: "Careful, shows sources",
    model: "Claude",
    owner: "Ana",
    badge: "12 sources read",
    footer: "12 sources · saved to memory · 3m",
  },
  Support: {
    name: "Iris",
    personality: "Patient, never guesses",
    model: "Codex",
    owner: "Theo",
    badge: "41 tickets answered",
    footer: "41 answered · 0 escalated · overnight",
  },
};

export function AgentRoles() {
  const [role, setRole] = useState<Role>("Engineer");
  const a = agents[role];

  return (
    <div className="relative">
      <div className="mb-3">
        <Segmented label="Agent role" options={roles} value={role} onChange={setRole} />
      </div>
      <span
        key={a.badge}
        className="absolute -top-2 right-0 hidden animate-rise items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-ink-2 shadow-float sm:inline-flex lg:-top-4 lg:-right-2"
      >
        <StatusDot tone="green" /> {a.badge}
      </span>

      <div className="overflow-hidden rounded-xl bg-white shadow-card">
        {/* identity */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <AgentAvatar name={a.name} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold text-ink">{a.name}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-green-soft px-1.5 py-px text-[11px] font-medium text-green">
                <StatusDot tone="green" pulse /> Running
              </span>
            </div>
            <div className="truncate text-xs text-ink-3">
              @{a.name.toLowerCase()} · {role} · {a.personality}
            </div>
          </div>
          <div className="hidden text-right text-[11px] leading-4 text-ink-3 sm:block">
            <div className="font-medium text-ink-2">{a.model}</div>
            Owned by {a.owner}
          </div>
        </div>

        {/* work */}
        <div key={role} className="h-[248px] animate-rise overflow-hidden px-4 py-3.5">
          {role === "Engineer" && <EngineerWork />}
          {role === "Marketer" && <MarketerWork />}
          {role === "Researcher" && <ResearcherWork />}
          {role === "Support" && <SupportWork />}
        </div>

        <div className="flex items-center gap-2 border-t border-line bg-sand px-4 py-2 font-mono text-[11px] text-ink-3">
          <Check className="size-3 text-green" />
          {a.footer}
        </div>
      </div>
    </div>
  );
}

function EngineerWork() {
  return (
    <div className="text-xs">
      <div className="flex items-center justify-between">
        <span className="font-medium text-ink">PR #482 — auth: refresh session on 401</span>
        <span className="hidden text-ink-3 sm:inline">3 files · 41 lines</span>
      </div>
      <div className="mt-2.5 overflow-hidden rounded-lg border border-line font-mono text-[11px] leading-[1.7]">
        <Line n={11}>async function withAuth(req) {"{"}</Line>
        <Line n={12}>{"  "}const res = await fetch(req);</Line>
        <Line n={13} kind="del">
          {"  "}if (res.status === 401) refreshToken();
        </Line>
        <Line n={14}>{"  "}return res;</Line>
        <div className="border-y border-line bg-[#fdf6f4] px-3 py-2 font-sans text-[11.5px] leading-[1.5] text-ink-2">
          <span className="mr-1.5 rounded bg-red-soft px-1 py-px text-[10px] font-semibold text-red">blocking</span>
          refreshToken() returns a promise. Unawaited, a failed refresh resolves as success and line 14 replays the stale token.
        </div>
        <Line n={13} kind="add">
          {"  "}if (res.status === 401) await refreshToken();
        </Line>
      </div>
      <div className="mt-2.5 flex items-start gap-2 text-ink-2">
        <CornerDownRight className="mt-0.5 size-3 shrink-0 text-ink-4" />
        <span>
          <span className="font-medium text-ink">#eng</span> · Ready for review. Not merging; that call is yours.
        </span>
      </div>
    </div>
  );
}

function Line({ n, kind, children }: { n: number; kind?: "add" | "del"; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex whitespace-pre",
        kind === "add" && "bg-[#eef7f0] text-[#1d5a33]",
        kind === "del" && "bg-[#fbeeec] text-[#8b2a1f]",
        !kind && "text-ink-2",
      )}
    >
      <span className="w-8 shrink-0 pr-2 text-right text-ink-4 select-none">{n}</span>
      <span className="w-3 shrink-0 text-ink-4">{kind === "add" ? "+" : kind === "del" ? "−" : ""}</span>
      <span className="truncate">{children}</span>
    </div>
  );
}

function MarketerWork() {
  return (
    <div className="text-xs">
      <div className="flex items-center gap-2 text-ink-3">
        <FileText className="size-3.5" />
        <span className="font-medium text-ink">Launch post — draft 2</span>
        <span className="ml-auto">Pages</span>
      </div>
      <div className="mt-3 rounded-lg border border-line p-3.5">
        <p className="font-display text-[17px] leading-tight font-medium tracking-[-0.02em] text-ink">
          Cyborg works offline now
        </p>
        <p className="mt-2 leading-[1.55] text-ink-2">
          Your most requested feature is here. Channels, tasks and drafts keep working on a plane,{" "}
          <span className="rounded-sm bg-amber-soft px-0.5 text-amber line-through decoration-amber/60">and</span>{" "}
          <span className="rounded-sm bg-green-soft px-0.5 text-green">then</span> sync the moment you land.
        </p>
        <div className="mt-3 h-1.5 w-11/12 rounded-full bg-sand-2" />
        <div className="mt-1.5 h-1.5 w-8/12 rounded-full bg-sand-2" />
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {["Iris’s beta summary", "#812 offline sync", "Q3 survey"].map((s) => (
          <span key={s} className="rounded-md bg-sand-2 px-1.5 py-0.5 text-[11px] text-ink-2">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ResearcherWork() {
  const rows = [
    { claim: "Offline mode is the top request in beta", src: "41 tickets", conf: 92 },
    { claim: "Teams expect sync under 5 seconds", src: "6 interviews", conf: 74 },
    { claim: "Shared drafts rank top 3 in reviews", src: "App reviews", conf: 81 },
  ];
  return (
    <div className="text-xs">
      <div className="flex items-center gap-2 text-ink-3">
        <Search className="size-3.5" />
        <span className="font-medium text-ink">Market research: offline-first teams</span>
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[1fr_76px_52px] bg-sand px-3 py-1.5 text-[10px] font-medium tracking-wide text-ink-3 uppercase">
          <span>Finding</span>
          <span>Source</span>
          <span className="text-right">Conf.</span>
        </div>
        {rows.map((r) => (
          <div key={r.claim} className="grid grid-cols-[1fr_76px_52px] items-center gap-2 border-t border-line px-3 py-2">
            <span className="leading-snug text-ink-2">{r.claim}</span>
            <span className="truncate text-ink-3">{r.src}</span>
            <span className="text-right font-mono text-ink tabular">{r.conf}%</span>
          </div>
        ))}
      </div>
      <p className="mt-2.5 text-ink-3">Saved to memory. Ana can ask follow-ups in any channel.</p>
    </div>
  );
}

function SupportWork() {
  const tickets = [
    { id: "#2291", t: "Sync stuck on 'pending' after reconnect", s: "Answered" },
    { id: "#2288", t: "Can I use Cyborg on a flight?", s: "Answered" },
    { id: "#2284", t: "Billing: add two seats mid-month", s: "Answered" },
    { id: "#2279", t: "Presence drops on mobile", s: "Linked to #incident" },
  ];
  return (
    <div className="text-xs">
      <div className="flex items-center gap-2 text-ink-3">
        <Ticket className="size-3.5" />
        <span className="font-medium text-ink">Beta inbox · overnight</span>
        <span className="ml-auto font-mono">41 / 41</span>
      </div>
      <ul className="mt-3 divide-y divide-line overflow-hidden rounded-lg border border-line">
        {tickets.map((t) => (
          <li key={t.id} className="flex items-center gap-2.5 px-3 py-2">
            <span className="font-mono text-[10px] text-ink-4">{t.id}</span>
            <span className="min-w-0 flex-1 truncate text-ink-2">{t.t}</span>
            <span
              className={cn(
                "shrink-0 rounded-full px-1.5 py-px text-[10px] font-medium",
                t.s === "Answered" ? "bg-green-soft text-green" : "bg-blue-soft text-blue",
              )}
            >
              {t.s}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 flex items-center gap-1.5 text-ink-3">
        <MessageSquare className="size-3" /> Top request is offline mode. Summary pinned in #launch.
      </p>
    </div>
  );
}
