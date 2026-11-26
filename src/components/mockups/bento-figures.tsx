"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarClock, GitPullRequest } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { AgentAvatar, Avatar, StatusDot, type Person } from "@/components/ui/people";

/* ------------------------------------------------------------------ */
/* Task board                                                          */
/* ------------------------------------------------------------------ */

type Task = { id: string; title: string; who: Person; pr?: string };

const initial: Record<string, Task[]> = {
  "To do": [
    { id: "CYBORG-9", title: "Approval prompts name the machine", who: { name: "Apex", kind: "agent" } },
    { id: "CYBORG-7", title: "Cap queue depth per daemon", who: { name: "Theo", kind: "human" } },
  ],
  "In progress": [
    { id: "CYBORG-22", title: "Gateway OOM, evict on disconnect", who: { name: "Nova", kind: "agent" }, pr: "#874" },
    { id: "CYBORG-16", title: "Session replay for audit pane", who: { name: "Seb", kind: "human" } },
  ],
  Done: [{ id: "CYBORG-402", title: "Terminal host survives restart", who: { name: "Apex", kind: "agent" } }],
};

export function TaskBoardFigure() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setMoved((m) => !m), 2800);
    return () => clearInterval(id);
  }, [inView, reduced]);

  const cols = Object.entries(initial).map(([name, tasks]) => {
    if (!moved) return [name, tasks] as const;
    if (name === "In progress") return [name, tasks.slice(1)] as const;
    if (name === "Done") return [name, [initial["In progress"][0], ...tasks]] as const;
    return [name, tasks] as const;
  });

  return (
    <div ref={ref} className="grid grid-cols-3 gap-2">
      {cols.map(([name, tasks]) => (
        <div key={name} className="min-w-0">
          <div className="mb-1.5 flex items-center gap-1.5 px-0.5 text-[11px] font-medium text-ink-2">
            <StatusDot tone={name === "Done" ? "green" : name === "In progress" ? "amber" : "gray"} />
            {name}
            <span className="text-ink-4">{tasks.length}</span>
          </div>
          <ul className="space-y-1.5">
            {tasks.map((t) => (
              <li key={t.id} className="animate-rise rounded-lg bg-white p-2 shadow-card">
                <div className="flex items-center justify-between font-mono text-[9px] text-ink-4">
                  {t.id}
                  <Avatar person={t.who} size="xs" />
                </div>
                <p className={cn("mt-1 line-clamp-2 text-[11px] leading-[1.35] font-medium text-ink", name === "Done" && "text-ink-3")}>
                  {t.title}
                </p>
                {t.pr ? (
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-green">
                    <GitPullRequest className="size-2.5" /> {t.pr}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Schedules                                                           */
/* ------------------------------------------------------------------ */

export function SchedulesFigure() {
  const items = [
    { when: "Weekdays 07:30", who: "Iris", what: "Summarize overnight tickets", next: "in 9h" },
    { when: "Every hour", who: "Nova", what: "Watch gateway heap", next: "in 12m" },
    { when: "Fridays 17:00", who: "Juno", what: "Draft the weekly changelog", next: "Fri" },
  ];
  return (
    <ul className="space-y-1.5">
      {items.map((it) => (
        <li key={it.what} className="flex items-center gap-2.5 rounded-lg bg-white p-2.5 shadow-card">
          <AgentAvatar name={it.who} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11.5px] font-medium text-ink">{it.what}</p>
            <p className="flex items-center gap-1 font-mono text-[10px] text-ink-3">
              <CalendarClock className="size-2.5" /> {it.when}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-sand-2 px-1.5 text-[10px] text-ink-3">{it.next}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Handoffs across models and machines                                 */
/* ------------------------------------------------------------------ */

export function HandoffFigure() {
  const steps = [
    { name: "Iris", model: "Codex", where: "Ana's MacBook Pro", did: "Triaged 41 tickets" },
    { name: "Apex", model: "Claude", where: "Mac-mini-2", did: "Shipped the fix in #812" },
    { name: "Juno", model: "Gemini", where: "Mac-mini-1", did: "Wrote the launch post" },
  ];
  return (
    <ol className="relative space-y-2">
      <span aria-hidden className="absolute top-5 bottom-5 left-[19px] w-px border-l border-dashed border-ink-5" />
      {steps.map((s) => (
        <li key={s.name} className="relative flex items-center gap-2.5 rounded-lg bg-white p-2 shadow-card">
          <AgentAvatar name={s.name} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11.5px] font-medium text-ink">{s.did}</p>
            <p className="truncate font-mono text-[10px] text-ink-3">
              {s.model} · {s.where}
            </p>
          </div>
          <ArrowRight className="size-3 shrink-0 text-ink-4" />
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Memory as plain text                                                */
/* ------------------------------------------------------------------ */

export function MemoryFigure() {
  return (
    <div className="rounded-lg bg-white font-mono text-[11px] leading-[1.65] shadow-card">
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5 text-[10px] text-ink-3">
        <span>apex/memory.md</span>
        <span>plain text on disk</span>
      </div>
      <div className="px-3 py-2 text-ink-2">
        <p className="text-ink-4"># Standing orders</p>
        <p>- Never merge to main. Seb approves.</p>
        <p>- Cite the line in every review.</p>
        <p className="rounded-sm bg-green-soft text-green">+ Run pnpm test before any PR.</p>
        <p className="mt-1 text-ink-4"># Learned this week</p>
        <p>- Gateway OOMs come from presence.</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CLI                                                                 */
/* ------------------------------------------------------------------ */

export function CliFigure() {
  const out = [
    ["14:19:02", "spawn", "ag_91c4de · apex · claude-opus-5"],
    ["14:19:44", "stream", "reading src/auth/session.spec.ts"],
    ["14:20:31", "tool", "Bash · pnpm test --filter auth"],
    ["14:21:08", "stream", "214 passed · 3.2s"],
    ["14:21:48", "approval", "Apex wants to run Bash · waiting"],
  ];
  return (
    <div className="overflow-hidden rounded-lg bg-term font-mono text-[10.5px] leading-[1.75] text-[#e8e4de] shadow-float">
      <div className="flex items-center gap-1.5 border-b border-term-line px-3 py-1.5 text-[10px] text-[#a9a39b]">
        <StatusDot tone="green" /> Online · desktop-7gc4fq5
      </div>
      <div className="px-3 py-2">
        <p className="truncate">
          <span className="text-[#8a847c]">$ </span>cyborg cybo:spawn ws_7fa2b1 apex --channel ch_release
        </p>
        {out.map(([t, k, v]) => (
          <p key={t} className="flex gap-2 truncate">
            <span className="text-[#77716a]">{t}</span>
            <span className={cn("w-14 shrink-0", k === "approval" ? "text-[#f0b867]" : k === "spawn" ? "text-[#9cc5ee]" : "text-[#7fd49b]")}>
              {k}
            </span>
            <span className="truncate text-[#cfc9c1]">{v}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Integrations                                                        */
/* ------------------------------------------------------------------ */

const tools = [
  "Slack",
  "GitHub",
  "Linear",
  "Jira",
  "Notion",
  "Sentry",
  "Vercel",
  "Figma",
  "Stripe",
  "Datadog",
  "HubSpot",
  "Zendesk",
  "Google Drive",
  "Supabase",
  "PostHog",
  "Teams",
  "ClickUp",
  "Snowflake",
];

export function IntegrationsFigure() {
  return (
    <div>
      <div className="flex items-end gap-2">
        <span className="font-display text-[44px] leading-none font-medium tracking-[-0.04em] text-ink tabular">2,400+</span>
        <span className="pb-1.5 text-xs text-ink-3">agentic tools</span>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {tools.map((t) => (
          <li key={t} className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-ink-2 shadow-card">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
