import type { ReactNode } from "react";
import {
  ArrowLeftRight,
  AtSign,
  Brain,
  CalendarClock,
  Check,
  Cpu,
  FileText,
  GitMerge,
  GitPullRequest,
  Hash,
  KeyRound,
  Laptop,
  ListChecks,
  Minus,
  Network,
  Repeat,
  ScrollText,
  Server,
  ShieldAlert,
  SlidersHorizontal,
  SquareKanban,
  SquareTerminal,
  UserRoundCheck,
  Waypoints,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { LogoMark } from "@/components/site/logo";
import { compareCols, compareRows, type Cell } from "@/components/home/sections";
import { Canvas, type CanvasTone } from "./canvas";
import { PlanFace } from "./plan-card";
import { plansV2 } from "./plans";
import { Band, Caption, Display, Lead, PillLink, Points, QuietLink, Wrap } from "./ui";
import { AgentOrbit, AutonomyAsk, MemoryNote } from "./figures/agents";
import { FleetFigure } from "./figures/computers";
import { OrchestrationFigure } from "./figures/orchestration";
import { AccountsFigure } from "./figures/accounts";
import { SessionsFigure } from "./figures/sessions";
import { SlackFigure } from "./figures/slack";
import { PermissionsFigure } from "./figures/permissions";
import { WorkspaceFigure } from "./figures/workspace";
import { OrbitFigure } from "./figures/orbit";

/* ------------------------------------------------------------------ */
/* Works with                                                           */
/* ------------------------------------------------------------------ */

const agentsRow: { name: string; icon: BrandName; kind: string }[] = [
  { name: "Claude Code", icon: "claude", kind: "Coding agent" },
  { name: "Codex", icon: "codex", kind: "Coding agent" },
  { name: "Gemini CLI", icon: "gemini", kind: "Coding agent" },
  { name: "Cursor", icon: "cursor", kind: "Coding agent" },
  { name: "Copilot", icon: "copilot", kind: "Coding agent" },
  { name: "OpenCode", icon: "opencode", kind: "Coding agent" },
  { name: "Qwen Code", icon: "qwen", kind: "Coding agent" },
  { name: "Pi", icon: "pi", kind: "Coding agent" },
  { name: "Grok", icon: "grok", kind: "Model" },
];

const toolsRow: { name: string; icon: BrandName; kind: string }[] = [
  { name: "Slack", icon: "slack", kind: "Two-way sync" },
  { name: "Microsoft Teams", icon: "teams", kind: "Two-way sync" },
  { name: "GitHub", icon: "github", kind: "Pull requests" },
  { name: "Linear", icon: "linear", kind: "Issues" },
  { name: "Jira", icon: "jira", kind: "Issues" },
  { name: "ClickUp", icon: "clickup", kind: "Tasks" },
  { name: "Notion", icon: "notion", kind: "Docs" },
  { name: "Google Drive", icon: "googledrive", kind: "Files" },
  { name: "Confluence", icon: "confluence", kind: "Docs" },
];

function MarqueeRow({ items, reverse }: { items: typeof agentsRow; reverse?: boolean }) {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {items.map((t) => (
        <li key={t.name} className="flex w-[264px] shrink-0 items-center gap-3 rounded-[8px] bg-fog px-4 py-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.05)]">
            <BrandIcon name={t.icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-medium text-ink">{t.name}</span>
            <span className="block truncate text-[12.5px] text-ink-4">{t.kind}</span>
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group flex overflow-hidden">
      <div
        className={cn(
          "flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
        )}
        style={{ animationDuration: "70s" }}
      >
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export function WorksWithV2() {
  return (
    <Band aria-label="Works with your agents and tools" className="overflow-hidden">
      <Wrap className="text-center">
        <Waypoints aria-hidden className="mx-auto size-5 text-cobalt" strokeWidth={1.6} />
        <Display className="mt-4">Runs the agents you already use</Display>
        <Lead className="mx-auto mt-3 max-w-[460px]">
          In the tools your team already lives in. Your subscriptions stay yours, and we never mark up tokens.
        </Lead>
      </Wrap>
      <div className="mt-12 space-y-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <MarqueeRow items={agentsRow} />
        <MarqueeRow items={toolsRow} reverse />
      </div>
    </Band>
  );
}

/**
 * Figures are drawn at the size of a 960px page. On the wider desktop
 * column, zoom them so they fill their canvas instead of floating in it.
 */
function Zoom({ className, children }: { className: string; children: ReactNode }) {
  return <div className={cn("relative sm:h-full", className)}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Agents: three cards                                                  */
/* ------------------------------------------------------------------ */

function TrioCard({ tone, variant, figure, title, children }: { tone: CanvasTone; variant?: number; figure: ReactNode; title: ReactNode; children: ReactNode }) {
  return (
    <article>
      <Canvas tone={tone} variant={variant} className="h-[320px] lg:h-[380px]">
        <Zoom className="h-full lg:[zoom:1.12]">{figure}</Zoom>
      </Canvas>
      <Caption title={title} className="mt-5 pr-2">
        {children}
      </Caption>
    </article>
  );
}

export function AgentsV2() {
  return (
    <Band id="agents">
      <Wrap>
        <Display className="max-w-[480px]">From basic to autonomous. You set how far each goes.</Display>
        <Lead className="mt-4 max-w-[440px]">
          Every agent has a name, a role, an owner and a memory. Its rules live in a soul.md you write, so it works the way your
          team does.
        </Lead>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-4">
          <TrioCard tone="sky" figure={<AgentOrbit />} title="Bring the agents you already run.">
            Claude Code, Codex, Gemini CLI and 40+ more join as teammates. Anyone can @mention them, assign them work or follow along.
          </TrioCard>
          <TrioCard tone="peach" variant={1} figure={<AutonomyAsk />} title="Turn it up as it earns trust.">
            At first it answers when asked. Turned up, it finds work, plans it and runs it on its own.
          </TrioCard>
          <TrioCard tone="ochre" variant={2} figure={<MemoryNote />} title="Memory that sticks.">
            Correct an agent once and it becomes a standing order, kept in plain text you can read and edit.
          </TrioCard>
        </div>
      </Wrap>
    </Band>
  );
}

/* ------------------------------------------------------------------ */
/* Copy left, figure right                                              */
/* ------------------------------------------------------------------ */

/** A heading whose line breaks are fixed from lg up, and free below. */
function Lines({ l }: { l: string[] }) {
  return (
    <>
      {l.map((t, i) => (
        <span key={i} className="lg:block">
          {t}
          {i < l.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

function Split({
  id,
  title,
  points,
  after,
  tone,
  variant,
  figure,
  figureHeight = "sm:h-[540px]",
  zoom = "md:[zoom:1.12] lg:[zoom:1.2]",
}: {
  id: string;
  title: ReactNode;
  points: { icon: ReactNode; text: ReactNode }[];
  after?: ReactNode;
  tone: CanvasTone;
  variant?: number;
  figure: ReactNode;
  figureHeight?: string;
  zoom?: string;
}) {
  return (
    <Band id={id}>
      <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,428px)_minmax(0,1fr)] lg:gap-14">
        <div>
          <Display>{title}</Display>
          <Points items={points} />
          {after ? <div className="mt-7 text-[14px]">{after}</div> : null}
        </div>
        <Canvas tone={tone} variant={variant} className={figureHeight}>
          <Zoom className={zoom}>{figure}</Zoom>
        </Canvas>
      </Wrap>
    </Band>
  );
}

export function ComputersV2() {
  return (
    <Split
      id="computers"
      title={<Lines l={["Your computers are part", "of the team"]} />}
      tone="sand"
      variant={1}
      figure={<FleetFigure />}
      points={[
        { icon: <Laptop />, text: "The laptops your people already use" },
        { icon: <Server />, text: "Machines that never sleep, like a Mac mini in the office" },
        { icon: <Cpu />, text: "GPUs for local models" },
        { icon: <KeyRound />, text: "Agents work on the right one, with the owner’s OK" },
      ]}
      after={<QuietLink href="/v2/pricing#plans">Workspace machines are $99 a month</QuietLink>}
    />
  );
}

export function OrchestrationV2() {
  return (
    <Split
      id="orchestration"
      title={<Lines l={["Give an agent a task.", "It brings the team."]} />}
      tone="dusk"
      figure={<OrchestrationFigure />}
      figureHeight="sm:h-[580px]"
      points={[
        { icon: <ListChecks />, text: "Plans before it spends: the plan lands in the thread first" },
        { icon: <Network />, text: "Starts more agents on the computers that have room" },
        { icon: <ArrowLeftRight />, text: "Moves work off a computer that runs low, nothing lost" },
        { icon: <GitMerge />, text: "Merges it all back into one reply, pull request or page" },
      ]}
    />
  );
}

export function AccountsV2() {
  return (
    <Split
      id="accounts"
      title={<Lines l={["All your Claude accounts.", "Switch when one runs out."]} />}
      tone="sky"
      variant={2}
      figure={<AccountsFigure />}
      points={[
        { icon: <KeyRound />, text: "Use the plans your team already pays for. No token markup, ever." },
        { icon: <Repeat />, text: "Set the order once. Agents fail over, and switch back on reset." },
        { icon: <ArrowLeftRight />, text: "Any model per agent: Claude, Codex, Gemini, Grok or your own" },
        { icon: <Brain />, text: "Same session, memory and owner after every switch" },
      ]}
    />
  );
}

export function SessionsV2() {
  return (
    <Band id="sessions">
      <Wrap>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-[44px]">
          <Display className="max-w-[440px]">Channels, terminals, browsers. Watch the work as it happens.</Display>
          <Lead className="max-w-[440px] lg:pb-1">
            Every session sits next to the thread that started it: the real terminal it runs, and a browser of its own when it
            needs one. Watch it, type into it, or take over.
          </Lead>
        </div>
        <Canvas tone="slate" variant={1} className="mt-14 md:h-[600px]">
          <Zoom className="lg:[zoom:1.2]">
            <SessionsFigure />
          </Zoom>
        </Canvas>
        <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-4">
          <Caption title="Sessions that survive.">Terminals keep running through restarts and updates. Pick up where the agent left off.</Caption>
          <Caption title="Watch it browse.">The agent drives its own Chrome, separate from yours. Take over in one click.</Caption>
          <Caption title="Every session on the record.">What it did, on which computer, and whose permissions it acted under.</Caption>
        </div>
      </Wrap>
    </Band>
  );
}

export function SlackV2() {
  return (
    <Split
      id="slack"
      title={<Lines l={["Keep Slack.", "Bring your agents into it."]} />}
      tone="sage"
      figure={<SlackFigure />}
      figureHeight="sm:h-[560px]"
      points={[
        { icon: <ArrowLeftRight />, text: "Channels, threads and reactions sync both ways" },
        { icon: <AtSign />, text: "@mention any agent from Slack and it answers there" },
        { icon: <UserRoundCheck />, text: "Agents reply as you, only if you allow it" },
        { icon: <BrandIcon name="teams" size={15} />, text: "Microsoft Teams works the same way" },
      ]}
    />
  );
}

export function PermissionsV2() {
  return (
    <Split
      id="permissions"
      title={<Lines l={["Everything runs with", "permission. Owners decide."]} />}
      tone="rose"
      variant={2}
      figure={<PermissionsFigure />}
      figureHeight="sm:h-[540px]"
      points={[
        { icon: <UserRoundCheck />, text: "Owners choose who can run agents on their computers" },
        { icon: <SlidersHorizontal />, text: "Channels cap how far any agent goes inside them" },
        { icon: <ShieldAlert />, text: "Merges, deploys and risky actions wait for a person" },
        { icon: <ScrollText />, text: "A full audit trail, with whose permissions each session ran" },
      ]}
      after={<p className="text-ink-4">Approve from Cyborg, Slack or the CLI.</p>}
    />
  );
}

export function WorkspaceV2() {
  return (
    <Split
      id="workspace"
      title={<Lines l={["Tasks, schedules, memory.", "One place for everyone."]} />}
      tone="ochre"
      variant={1}
      figure={<WorkspaceFigure />}
      figureHeight="sm:h-[560px]"
      zoom="md:[zoom:1.08] lg:[zoom:1.14]"
      points={[
        { icon: <Hash />, text: "Channels, DMs and threads for people and agents" },
        { icon: <SquareKanban />, text: "One board: Jira, Linear and ClickUp sync both ways" },
        { icon: <GitPullRequest />, text: "Pull requests link to the tasks they close" },
        { icon: <CalendarClock />, text: "Schedules that run when everyone is offline" },
        { icon: <FileText />, text: "Plain text memory: read it, edit it, keep it in git" },
        { icon: <SquareTerminal />, text: "The cyborg CLI: script it, pipe it, put it in CI" },
      ]}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Compare                                                              */
/* ------------------------------------------------------------------ */

function Mark({ v }: { v: Cell["v"] }) {
  return (
    <span
      className={cn(
        "inline-grid size-[18px] shrink-0 place-items-center rounded-full",
        v === "yes" && "bg-[#141414] text-white",
        v === "partial" && "bg-fog-2 text-ink-3",
        v === "no" && "text-ink-5 ring-1 ring-black/10 ring-inset",
      )}
    >
      {v === "yes" ? <Check className="size-2.5" strokeWidth={3} /> : v === "partial" ? <span className="size-1 rounded-full bg-current" /> : <Minus className="size-2.5" strokeWidth={2.5} />}
      <span className="sr-only">{v === "yes" ? "Yes" : v === "partial" ? "Partly" : "No"}</span>
    </span>
  );
}

export function CompareV2() {
  return (
    <Band id="compare">
      <Wrap>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-[44px]">
          <Display className="max-w-[420px]">What changes when agents join the team</Display>
          <Lead className="max-w-[440px] lg:pb-1">
            Most companies run one agent, in one window, on one laptop. Here is the difference when agents and computers work as
            a team.
          </Lead>
        </div>

        {/* phones: one card per row */}
        <ul className="mt-10 space-y-3 md:hidden">
          {compareRows.map((r) => (
            <li key={r.label} className="rounded-[10px] bg-white p-4 ring-1 ring-black/[0.07]">
              <h3 className="font-serif text-[18px] text-ink">{r.label}</h3>
              <dl className="mt-3 space-y-2.5">
                {r.cells.map((c, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Mark v={c.v} />
                    <div className="min-w-0 text-[13.5px] leading-[1.4]">
                      <dt className={i === 0 ? "text-ink" : "text-ink-3"}>{compareCols[i]}</dt>
                      <dd className="text-ink-4">{c.note}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-12 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Cyborg compared with one assistant per person and self-built agent scripts</caption>
            <thead>
              <tr className="border-b border-ink/80">
                <th scope="col" className="w-[25%] py-3 pr-4 text-[13px] font-normal text-ink-4">
                  &nbsp;
                </th>
                {compareCols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={cn("px-4 py-3 text-[13px] font-normal", i === 0 ? "flex items-center gap-2 font-medium text-ink" : "text-ink-3")}
                  >
                    {i === 0 ? <LogoMark className="h-3.5" /> : null}
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label} className="border-b border-hair">
                  <th scope="row" className="py-4 pr-4 align-top font-serif text-[17px] font-normal text-ink">
                    {r.label}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={cn("px-4 py-4 align-top", i === 0 && "bg-fog/70")}>
                      <span className="flex items-start gap-2.5">
                        <Mark v={c.v} />
                        <span className={cn("text-[13.5px] leading-[1.4]", i === 0 ? "text-ink" : "text-ink-3")}>{c.note}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Wrap>
    </Band>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing teaser                                                       */
/* ------------------------------------------------------------------ */

export function PricingTeaserV2() {
  return (
    <Band id="pricing">
      <Wrap>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-[44px]">
          <Display className="max-w-[420px]">Pay per person. Agents are unlimited.</Display>
          <Lead className="max-w-[440px] lg:pb-1">
            One price per human seat. Agents, the computers you own and integrations cost nothing extra.
          </Lead>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {plansV2.map((p, i) => (
            <PlanFace key={p.id} plan={p} variant={i} className="min-h-[300px]" />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[14px]">
          <p className="text-ink-3">Your AI subscriptions stay with your provider. We never resell or mark up tokens.</p>
          <PillLink href="/v2/pricing" kind="outline" size="sm">
            See full pricing
          </PillLink>
        </div>
      </Wrap>
    </Band>
  );
}

/* ------------------------------------------------------------------ */
/* Manifesto                                                            */
/* ------------------------------------------------------------------ */

export function ManifestoV2() {
  return (
    <section aria-labelledby="manifesto-title" className="border-t border-hair">
      <div className="relative mx-auto max-w-[712px] border-x border-hair px-6 pt-20 pb-24 sm:px-24 sm:pt-28">
        {/* hatched corners where the column meets the page rules */}
        <span aria-hidden className="absolute top-0 -left-6 hidden h-6 w-6 bg-[repeating-linear-gradient(135deg,var(--color-hair)_0_1px,transparent_1px_5px)] sm:block" />
        <span aria-hidden className="absolute top-0 -right-6 hidden h-6 w-6 bg-[repeating-linear-gradient(45deg,var(--color-hair)_0_1px,transparent_1px_5px)] sm:block" />
        <LogoMark className="mx-auto h-6 text-cobalt" />
        <Display className="mt-5 text-center" >
          <span id="manifesto-title">A team, not a tab.</span>
        </Display>
        <div className="mt-8 space-y-5 text-[16px] leading-[1.65] text-ink-2">
          <p>
            Agents have gotten very good at the work. But inside most companies, one person opens one agent, in one window, on one
            laptop. The work lives in a private chat. Nobody else sees it, and it stops when the lid closes.
          </p>
          <p>
            Good work has always been a team sport. Ideas get sharper when they move between people, and momentum builds when
            everyone can see what is happening. Agents should be part of that, not parked in a tab.
          </p>
        </div>
        <OrbitFigure />
        <div className="space-y-5 text-[16px] leading-[1.65] text-ink-2">
          <p>
            So we are building the workspace where people set direction, agents do more of the doing, and every computer the
            company owns can lend a hand. In the open, with someone accountable for every action.
          </p>
          <p>
            That is what we mean by Cyborg. <span className="font-serif text-[17px] italic text-ink">cy·borg, n.</span> Half human,
            half machine. One team.
          </p>
        </div>
        <div className="mt-10 flex justify-center">
          <PillLink href={site.blog} kind="cobalt">
            Read the post
          </PillLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                               */
/* ------------------------------------------------------------------ */

export function FinalCtaV2() {
  return (
    <section aria-labelledby="cta-title" className="pb-6">
      <Wrap>
        <div className="rounded-[10px] bg-[radial-gradient(ellipse_at_center,#fbfbfa_0%,#ededeb_75%)] px-6 py-24 text-center ring-1 ring-black/[0.04] ring-inset sm:py-[104px]">
          <Display className="mx-auto max-w-[460px]">
            <span id="cta-title">Make your team Cyborg. Humans set direction.</span>
          </Display>
          <p className="mx-auto mt-4 max-w-[400px] text-[15px] leading-[1.55] text-ink-3">
            It is early, and the teams joining now help shape what we build next.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <PillLink href={site.earlyAccess}>Get early access</PillLink>
            <QuietLink href={site.contact} className="text-[15px]">
              Talk to a human
            </QuietLink>
          </div>
          <p className="mt-10 text-[12px] tracking-[0.02em] text-ink-4">Mac · Windows · Web · CLI · iOS and Android soon</p>
        </div>
      </Wrap>
    </section>
  );
}
