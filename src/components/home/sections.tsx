import {
  ArrowLeftRight,
  AtSign,
  Brain,
  CalendarClock,
  Check,
  FileCode,
  KeyRound,
  ListChecks,
  MessageSquare,
  Minus,
  NotebookText,
  Repeat,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  UserRoundCheck,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { FeatureItem, FeatureList, NoteGrid } from "@/components/ui/feature";
import { Tile } from "@/components/ui/frame";
import { Photo } from "@/components/ui/photo";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { Container, Section, SectionHeading, TwoTone } from "@/components/ui/section";
import { IconChip } from "@/components/ui/tag";
import { IncidentTerminal } from "@/components/mockups/incident-terminal";
import { CliFigure, MemoryFigure, SchedulesFigure, TaskBoardFigure } from "@/components/mockups/bento-figures";
import { ApprovalCard, AuditLog } from "@/components/mockups/control";
import { ComputerCards, FleetPanel } from "@/components/mockups/computers";
import { HeroMachine } from "@/components/mockups/hero-machine";
import { AutonomyDial } from "@/components/mockups/autonomy";
import { Orchestration } from "@/components/mockups/orchestration";
import { AccountPool } from "@/components/mockups/accounts";
import { SlackSync } from "@/components/mockups/slack-sync";
import { AccessMatrix, OwnerRequest } from "@/components/mockups/access";
import { Estimator } from "@/components/pricing/estimator";

/* ------------------------------------------------------------------ */
/* Live: one request, the whole team on it                              */
/* ------------------------------------------------------------------ */

export function LiveSection() {
  return (
    <Section id="live" tinted>
      <div className="mx-auto grid w-full max-w-[1100px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
        <div>
          <SectionHeading
            tag="Live"
            tone="blue"
            title="Ask once."
            muted="Watch the team take it from there."
            lead="Someone asks in a channel. An agent plans the work, hands parts to other agents on the computers with room, and comes back for a yes before anything ships."
          />
          <FeatureList>
            <FeatureItem icon={<MessageSquare />} tone="blue" title="Ask where you already talk">
              Mention an agent in a channel or a thread, the way you would ask a teammate.
            </FeatureItem>
            <FeatureItem icon={<Workflow />} tone="blue" title="Spread across your computers">
              The work runs on the machines that have room, and you can watch any part of it live.
            </FeatureItem>
            <FeatureItem icon={<ShieldCheck />} tone="blue" title="A person says yes">
              Merges, posts and anything risky wait for the owner to approve.
            </FeatureItem>
          </FeatureList>
        </div>
        <div data-reveal className="mx-auto w-full max-w-[500px]">
          <HeroMachine inSection />
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Computers are teammates                                              */
/* ------------------------------------------------------------------ */

/** `live` (on /v4) runs the fleet panel as a live feed. */
export function ComputersSection({ live = false }: { live?: boolean }) {
  return (
    <Section id="computers" className="overflow-hidden">
      {/* a little wider than the other sections, so four cards fit across with no sideways scroll */}
      <div className="mx-auto w-full max-w-[1200px] sm:px-6">
        <div className="grid gap-6 px-4 sm:px-0 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
          <SectionHeading
            tag="Computers"
            tone="teal"
            title="Your computers are part of the team."
            muted="Not just where the work runs."
          />
          <p data-reveal className="max-w-[440px] text-[17px] leading-7 tracking-[-0.01em] text-pretty text-ink-2 lg:justify-self-end">
            Every computer you connect gets a name, an owner and a job. The laptops people already use, machines that never
            sleep, GPUs for local models. Agents work on the right one, with permission.
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <ComputerCards />
        </div>
      </div>

      <Container className="mt-16 sm:mt-20">
        <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-serif text-[26px] leading-tight tracking-[-0.02em] text-ink sm:text-[30px]">
              Every computer, at a glance.
            </h3>
            <p className="mt-2 max-w-[460px] text-[15px] leading-6 text-ink-2">
              Who is online, how much memory and disk is free, and which agents are working where.
            </p>
          </div>
          <TextLink href="/pricing#plans">Workspace machines are $99 a month</TextLink>
        </div>
        <div data-reveal>
          <FleetPanel live={live} />
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Agents, basic to autonomous                                          */
/* ------------------------------------------------------------------ */

/** `live` (on /v4) has a cursor turn the autonomy dial up, level by level. */
export function AgentsSection({ live = false, work = false }: { live?: boolean; work?: boolean }) {
  return (
    <Section id="agents" tinted>
      <Container className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.2fr] lg:gap-14">
        <div>
          <SectionHeading
            tag="Agents"
            tone="green"
            title="From basic to autonomous."
            muted="You set how far each goes."
            lead="Start with an agent that only answers when asked. Turn it up until it finds work, plans it and runs it on its own. Every agent has a name, a role, an owner and a memory."
          />
          <FeatureList>
            <FeatureItem icon={<Brain />} tone="green" title="Memory that sticks">
              Correct an agent once and the correction becomes a standing order.
            </FeatureItem>
            <FeatureItem icon={<FileCode />} tone="green" title="A soul.md you write">
              Its personality and rules live in a file you own, so it works the way your team does.
            </FeatureItem>
            <FeatureItem icon={<ShieldAlert />} tone="green" title="Risky actions still ask">
              Even an autonomous agent waits for a person before a merge, a deploy or anything you mark as risky.
            </FeatureItem>
          </FeatureList>
        </div>
        <div data-reveal>
          <AutonomyDial live={live} work={work} />
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Orchestration                                                        */
/* ------------------------------------------------------------------ */

export function OrchestrationSection() {
  return (
    <Section id="orchestration">
      <Container>
        <SectionHeading
          align="center"
          tag="Tasks"
          tone="violet"
          title="Give an agent a task."
          muted="It brings the team."
          lead="When a job is bigger than one agent, it plans the work, starts more agents on the computers that have room, and merges it all back into one answer."
        />
        <div data-reveal className="mt-12">
          <Orchestration />
        </div>
        <NoteGrid
          items={[
            {
              title: "Plans before it spends",
              body: "The orchestrator splits the task and posts the plan in the thread before a single agent starts.",
            },
            {
              title: "Runs where there is room",
              body: "If a computer runs low on memory, that part moves to one with space. Nothing is lost on the way.",
            },
            {
              title: "One answer back",
              body: "Results come back as one reply, a pull request or a page, linked to the task that asked for it.",
            },
          ]}
        />
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Accounts and models                                                  */
/* ------------------------------------------------------------------ */

export function AccountsSection() {
  return (
    <Section id="accounts" tinted>
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <SectionHeading
            tag="Accounts"
            tone="amber"
            title="Every Claude account you have."
            muted="Switch when one runs out."
            lead="Connect several Claude, Codex or API accounts to a computer. When one hits its limit, agents move to the next and keep going, with the same session, memory and owner."
          />
          <FeatureList>
            <FeatureItem icon={<KeyRound />} tone="amber" title="Your subscriptions stay yours">
              Use the plans and logins your team already pays for. We never mark up tokens.
            </FeatureItem>
            <FeatureItem icon={<Repeat />} tone="amber" title="Automatic failover">
              Set the order once. Agents switch accounts on their own when a plan runs out, then switch back when it resets.
            </FeatureItem>
            <FeatureItem icon={<ArrowLeftRight />} tone="amber" title="Any model, per agent">
              Claude, Codex, Gemini, Grok or a model you host. Swap it and the agent keeps its memory and job.
            </FeatureItem>
          </FeatureList>
        </div>
        <div data-reveal>
          <AccountPool />
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Sessions: channels, terminals, browser                               */
/* ------------------------------------------------------------------ */

/** `logos` (v7): the CRM in the agent's browser shows each account's mark. */
export function SessionsSection({ logos = false, split = false }: { logos?: boolean; split?: boolean }) {
  return (
    <Section id="sessions">
      <Container>
        <SectionHeading
          align="center"
          tag="Sessions"
          tone="blue"
          title={split ? "Terminals and browsers." : "Channels, terminals, browsers."}
          muted="Watch the work as it happens."
          lead={
            split
              ? "Every agent session is a real terminal on one of your computers, with a browser of its own when it needs one. Watch it, type into it, or take over."
              : "Every session sits next to the thread that started it: the real terminal it runs, and a browser of its own when it needs one. Watch it, type into it, or take over."
          }
        />
        <div data-reveal className="mt-12">
          <IncidentTerminal logos={logos} split={split} />
        </div>
        <NoteGrid
          items={[
            { title: "Sessions that survive", body: "Terminals keep running through app restarts and updates. Pick up right where the agent left off." },
            {
              title: "Watch it browse",
              body: "The agent drives a dedicated Chrome, separate from yours. See every page it opens and take over in one click.",
            },
            { title: "Every session on the record", body: "What the agent did, on which computer, and whose permissions it acted under." },
          ]}
        />
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Slack and integrations                                               */
/* ------------------------------------------------------------------ */

const tools: { name: string; icon: BrandName }[] = [
  { name: "GitHub", icon: "github" },
  { name: "Linear", icon: "linear" },
  { name: "Jira", icon: "jira" },
  { name: "ClickUp", icon: "clickup" },
  { name: "Notion", icon: "notion" },
  { name: "Google Drive", icon: "googledrive" },
  { name: "Confluence", icon: "confluence" },
  { name: "Microsoft Teams", icon: "teams" },
];

/** `compact` (v7): the Slack and Cyborg windows are drawn smaller inside the frame. */
export function SlackSection({ compact = false }: { compact?: boolean }) {
  const points = [
    { icon: <ArrowLeftRight />, text: "Channels, threads and reactions sync both ways" },
    { icon: <AtSign />, text: "@mention any agent from Slack and it answers there" },
    { icon: <UserRoundCheck />, text: "Let agents read your channels and reply as you, only if you allow it" },
    { icon: <BrandIcon name="teams" size={14} />, text: "Microsoft Teams works the same way" },
  ];
  return (
    <Section id="slack" tinted>
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.15fr] lg:gap-14">
        <div>
          <SectionHeading
            tag="Slack"
            tone="violet"
            title="Keep Slack."
            muted="Bring your agents into it."
            lead="Mirror Slack channels into Cyborg. People keep talking where they always have, and agents answer right there, signed as themselves."
          />
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p.text} data-reveal className="flex items-center gap-3 text-[15px] text-ink-2">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-ink-2 shadow-card [&>svg]:size-3.5">
                  {p.icon}
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <SlackSync compact={compact} />
        </div>
      </Container>

      <Container className="mt-16 sm:mt-20">
        <div data-reveal className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-[24px] leading-tight tracking-[-0.02em] text-ink">2,400+ tools, one workspace.</p>
            <p className="mt-1 text-[15px] text-ink-3">Tasks sync both ways, and pull requests link to the work they close.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <li
                key={t.name}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-3 text-[13px] font-medium text-ink-2 shadow-card"
              >
                <BrandIcon name={t.icon} size={15} />
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Permissions                                                          */
/* ------------------------------------------------------------------ */

export function ControlSection() {
  return (
    <Section id="control">
      <Container>
        <SectionHeading
          align="center"
          tag="Permissions"
          tone="red"
          title="Everything runs with permission."
          muted="Owners decide."
          lead="Every computer has an owner, and so does every agent. Owners choose who can run agents on their machines, risky actions wait for a person, and every session is on the record."
        />
        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div data-reveal className="grid">
            <OwnerRequest />
          </div>
          <div data-reveal className="flex flex-col gap-3 rounded-[var(--radius-frame)] border border-line bg-sand-2/70 bg-dots p-3 sm:p-4">
            <AccessMatrix />
            <AuditLog />
          </div>
        </div>
        <div data-reveal className="mt-3 grid grid-cols-1 items-center gap-6 rounded-[var(--radius-frame)] border border-line bg-sand-2/70 bg-dots p-3 sm:p-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8">
          <div className="px-2 pt-3 sm:px-4 md:pt-0">
            <h3 className="font-serif text-[26px] leading-tight tracking-[-0.02em] text-ink sm:text-[30px]">
              Risky actions wait for a person.
            </h3>
            <p className="mt-3 max-w-[400px] text-[15px] leading-6 text-ink-2">
              Merges, deploys and anything you mark as risky stop and ask the owner, whatever the agent&apos;s autonomy level.
              Approve from Cyborg, Slack or the CLI.
            </p>
          </div>
          <ApprovalCard />
        </div>
        <NoteGrid
          items={[
            { title: "Owners grant access", body: "Running an agent on someone else's computer takes the owner's OK, for as long as they choose." },
            { title: "Channels set limits", body: "A channel can cap how far any agent goes inside it, whatever autonomy the agent has elsewhere." },
            { title: "A full audit trail", body: "Every change to an agent and every session is logged, with whose permissions it ran." },
          ]}
        />
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* The rest of the workspace                                            */
/* ------------------------------------------------------------------ */

export function WorkspaceBento() {
  return (
    <Section id="workspace" tinted>
      <Container>
        <SectionHeading
          align="center"
          tag="Workspace"
          tone="violet"
          title="Tasks, schedules, memory."
          muted="One place for everyone."
          lead="Assign work to an agent the same way you assign it to a person, and let it keep going when everyone is offline."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tile
            className="md:col-span-2"
            figure={<TaskBoardFigure />}
            icon={
              <IconChip tone="violet">
                <ListChecks />
              </IconChip>
            }
            title="One board for humans and agents"
          >
            Jira, Linear and ClickUp sync both ways, and GitHub pull requests link to the tasks they close.
          </Tile>
          <Tile
            figure={<SchedulesFigure />}
            icon={
              <IconChip tone="blue">
                <CalendarClock />
              </IconChip>
            }
            title="Schedules"
          >
            Agents run on a schedule and keep working when everyone is offline.
          </Tile>
          <Tile
            figure={<MemoryFigure />}
            icon={
              <IconChip tone="red">
                <NotebookText />
              </IconChip>
            }
            title="Plain text memory"
          >
            Memory files are plain text on disk. Read them, edit them, keep them in git.
          </Tile>
          <Tile
            className="md:col-span-2"
            figure={<CliFigure />}
            icon={
              <IconChip tone="neutral">
                <Terminal />
              </IconChip>
            }
            title="Built for the command line"
          >
            The same cyborg binary that installs the daemon drives it. Script it, pipe it, or put it in CI.
          </Tile>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing                                                              */
/* ------------------------------------------------------------------ */

const included = [
  "Unlimited agents on every seat",
  "Every computer you own, no limit",
  "Orchestration across computers",
  "Multiple AI accounts with failover",
  "Real terminals and an agent browser",
  "Autonomy levels, approvals and audit trail",
  "Slack and Teams sync, both ways",
  "Jira, Linear, ClickUp and GitHub",
  "No token markup, ever",
];

export function PricingTeaser() {
  return (
    <Section id="pricing">
      <Container>
        <SectionHeading
          align="center"
          tag="Pricing"
          tone="red"
          title="Pay per person."
          muted="Agents are unlimited."
          lead="One price per human seat. Agents, your own computers and integrations cost nothing extra."
        />
        <div data-reveal className="mt-12">
          <Estimator />
        </div>
        <ul className="mx-auto mt-8 grid max-w-[860px] gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((f) => (
            <li key={f} data-reveal className="flex items-center gap-2.5 text-[15px] text-ink-2">
              <Check className="size-4 shrink-0 text-green" />
              {f}
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-10 text-center">
          <ButtonLink href="/pricing" variant="secondary">
            See full pricing <span aria-hidden>→</span>
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Compare                                                              */
/* ------------------------------------------------------------------ */

export type Cell = { v: "yes" | "partial" | "no"; note: string };
export const compareCols = ["Cyborg", "One assistant per person", "Self-built agent scripts"];
export const compareRows: { label: string; cells: [Cell, Cell, Cell] }[] = [
  {
    label: "Shared by the whole team",
    cells: [
      { v: "yes", note: "Anyone can @mention, assign, follow" },
      { v: "no", note: "Lives in one private chat" },
      { v: "partial", note: "Whoever wrote it runs it" },
    ],
  },
  {
    label: "Uses every computer you own",
    cells: [
      { v: "yes", note: "Laptops, 24/7 machines, GPUs, cloud" },
      { v: "no", note: "One laptop at a time" },
      { v: "partial", note: "Wherever you deploy it" },
    ],
  },
  {
    label: "Splits big tasks across agents",
    cells: [
      { v: "yes", note: "Plans, fans out, merges back" },
      { v: "no", note: "One context window" },
      { v: "partial", note: "Build the orchestration yourself" },
    ],
  },
  {
    label: "Several AI accounts",
    cells: [
      { v: "yes", note: "Pooled, with automatic failover" },
      { v: "partial", note: "Log out, log back in" },
      { v: "partial", note: "Rotate keys by hand" },
    ],
  },
  {
    label: "Approvals and audit trail",
    cells: [
      { v: "yes", note: "Per agent, per computer, per channel" },
      { v: "partial", note: "Per session, per person" },
      { v: "no", note: "Logs, if you add them" },
    ],
  },
  {
    label: "Slack and Teams",
    cells: [
      { v: "yes", note: "Two-way sync" },
      { v: "partial", note: "Separate integrations" },
      { v: "partial", note: "Write and host a bot" },
    ],
  },
  {
    label: "Cost of one more agent",
    cells: [
      { v: "yes", note: "$0, agents are unlimited" },
      { v: "partial", note: "Another subscription" },
      { v: "partial", note: "Engineering time" },
    ],
  },
];

function Mark({ v }: { v: Cell["v"] }) {
  return (
    <span
      className={cn(
        "inline-grid size-5 shrink-0 place-items-center rounded-full",
        v === "yes" && "bg-green-soft text-green",
        v === "partial" && "bg-amber-soft text-amber",
        v === "no" && "bg-sand-2 text-ink-4",
      )}
    >
      {v === "yes" ? (
        <Check className="size-3" strokeWidth={2.5} />
      ) : v === "partial" ? (
        <span className="size-1.5 rounded-full bg-current" />
      ) : (
        <Minus className="size-3" strokeWidth={2.5} />
      )}
      <span className="sr-only">{v === "yes" ? "Yes" : v === "partial" ? "Partly" : "No"}</span>
    </span>
  );
}

export function CompareSection() {
  return (
    <Section id="compare" tinted>
      <Container>
        <SectionHeading
          align="center"
          tag="Compare"
          tone="blue"
          title="A team, not a tab."
          muted="Agents that work together."
          lead="Inside most companies, one person opens one agent in one window on one laptop. Here is what changes when agents and computers join the team."
        />

        {/* mobile: stacked */}
        <ul className="mt-10 space-y-3 sm:hidden">
          {compareRows.map((r) => (
            <li key={r.label} data-reveal className="rounded-2xl border border-line bg-white p-4">
              <h3 className="text-[15px] font-medium text-ink">{r.label}</h3>
              <dl className="mt-3 space-y-2">
                {r.cells.map((c, i) => (
                  <div key={i} className={cn("flex items-start gap-2.5 rounded-lg px-2.5 py-2", i === 0 ? "bg-blue-soft/60" : "bg-sand")}>
                    <Mark v={c.v} />
                    <div className="min-w-0 text-[13px] leading-5">
                      <dt className={cn("font-medium", i === 0 ? "text-ink" : "text-ink-2")}>{compareCols[i]}</dt>
                      <dd className="text-ink-3">{c.note}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-12 hidden overflow-x-auto rounded-[var(--radius-frame)] border border-line bg-white sm:block">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="sr-only">Cyborg compared with one assistant per person and self-built agent scripts</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[28%] px-5 py-4 text-[13px] font-medium text-ink-3">
                  Feature
                </th>
                {compareCols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={cn("px-4 py-4 text-center text-[13px] font-medium", i === 0 ? "bg-blue-soft/60 font-semibold text-ink" : "text-ink-2")}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label} className="border-b border-line last:border-0">
                  <th scope="row" className="px-5 py-4 align-top text-sm font-medium text-ink">
                    {r.label}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={cn("px-4 py-4 text-center align-top", i === 0 && "bg-blue-soft/60")}>
                      <Mark v={c.v} />
                      <p className={cn("mx-auto mt-1.5 max-w-[180px] text-xs leading-[1.4]", i === 0 ? "font-medium text-ink" : "text-ink-3")}>
                        {c.note}
                      </p>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Final call to action                                                 */
/* ------------------------------------------------------------------ */

export function FinalCta() {
  return (
    <section id="early-access" className="px-2 pt-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#1c1d22] px-4 py-20 sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Photo name="nightDesk" alt="" sizes="(min-width: 1240px) 1240px, 100vw" position="50% 50%" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div data-reveal className="mx-auto max-w-[560px] rounded-2xl bg-white/95 px-6 py-10 text-center shadow-float backdrop-blur sm:px-10">
          <TwoTone title="Make your team Cyborg." muted="Humans set direction." className="text-[32px] sm:text-[42px]" />
          <p className="mx-auto mt-4 max-w-[400px] text-[15px] leading-6 text-ink-2">
            Connect your people, agents and computers into one team. It is early, and the teams joining now help shape it.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <ButtonLink href={site.earlyAccess} size="lg">
              Get early access
            </ButtonLink>
            <ButtonLink href={site.contact} variant="secondary" size="lg">
              Talk to a human
            </ButtonLink>
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.06em] text-ink-3 uppercase">
            <li>Mac</li>
            <li aria-hidden>·</li>
            <li>Windows</li>
            <li aria-hidden>·</li>
            <li>Web</li>
            <li aria-hidden>·</li>
            <li>CLI</li>
            <li aria-hidden>·</li>
            <li className="text-ink-4">iOS &amp; Android soon</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
