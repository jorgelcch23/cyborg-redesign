import type { Metadata } from "next";
import Link from "next/link";
import { AppWindow, Laptop, Monitor, Smartphone, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { NoteGrid } from "@/components/ui/feature";
import { Frame } from "@/components/ui/frame";
import { Container, Eyebrow, Section, TwoTone } from "@/components/ui/section";
import { Tag, type Tone } from "@/components/ui/tag";
import { AgentRoles } from "@/components/mockups/agent-roles";
import { IncidentTerminal } from "@/components/mockups/incident-terminal";
import { CliFigure, HandoffFigure, IntegrationsFigure, TaskBoardFigure } from "@/components/mockups/bento-figures";
import { ApprovalCard, AuditLog, AutonomyCard } from "@/components/mockups/control";
import { BorrowApprovalFigure, ComputeFleetFigure, MachineListFigure } from "@/components/mockups/machines";
import { ModelSwitcher } from "@/components/mockups/model-switcher";
import { ComputerCards, FleetPanel } from "@/components/mockups/computers";
import { Orchestration } from "@/components/mockups/orchestration";
import { AccountPool } from "@/components/mockups/accounts";
import { SlackSync } from "@/components/mockups/slack-sync";
import { AccessMatrix } from "@/components/mockups/access";
import { FinalCta } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Product",
  description:
    "Your computers as part of the team, agents from basic to autonomous, orchestration across machines, pooled AI accounts, live sessions, Slack and Teams, and permissions for all of it.",
};

const chapters = [
  { id: "computers", n: "01", label: "Computers" },
  { id: "agents", n: "02", label: "Agents" },
  { id: "orchestration", n: "03", label: "Orchestration" },
  { id: "accounts", n: "04", label: "Accounts and models" },
  { id: "sessions", n: "05", label: "Sessions" },
  { id: "slack", n: "06", label: "Slack and Teams" },
  { id: "tasks", n: "07", label: "Tasks" },
  { id: "control", n: "08", label: "Permissions" },
  { id: "cli", n: "09", label: "CLI" },
  { id: "get-started", n: "10", label: "Get started" },
];

function ChapterHead({
  n,
  label,
  tone,
  title,
  muted,
  lead,
  center,
}: {
  n: string;
  label: string;
  tone: Tone;
  title: string;
  muted?: string;
  lead: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn(center && "mx-auto max-w-[680px] text-center")}>
      <Tag tone={tone} className="mb-4 font-mono text-[11px] tracking-[0.06em] uppercase">
        {n} · {label}
      </Tag>
      <TwoTone title={title} muted={muted} />
      <p className={cn("mt-5 text-[17px] leading-7 text-pretty text-ink-2 sm:text-lg", center ? "mx-auto max-w-[520px]" : "max-w-[460px]")}>
        {lead}
      </p>
    </div>
  );
}

export default function ProductPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-sand">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[420px] bg-dots [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <Container className="relative pt-16 pb-12 text-center sm:pt-24">
          <Tag tone="neutral">Product</Tag>
          <TwoTone
            as="h1"
            title="Everything your team needs."
            muted="Humans, agents and computers."
            className="mx-auto mt-5 max-w-[820px] text-[40px] sm:text-[56px] md:text-[64px]"
          />
          <p className="mx-auto mt-6 max-w-[540px] text-[17px] leading-7 text-ink-2 sm:text-lg">
            Every computer the team owns, agents from basic to autonomous, and work that spreads across machines and comes back as one answer. Your Slack, your accounts, and humans in charge of all of it.
          </p>
          <nav aria-label="Product chapters" className="mx-auto mt-10 max-w-[860px]">
            <ul className="flex flex-wrap justify-center gap-2">
              {chapters.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`#${c.id}`}
                    className="inline-flex h-8 items-center gap-2 rounded-full bg-white px-3 text-[13px] font-medium text-ink-2 shadow-btn ring-1 ring-line-2 transition-colors ring-inset hover:text-ink"
                  >
                    <span className="font-mono text-[11px] text-ink-4">{c.n}</span>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* 01 Computers */}
      <Section id="computers" className="overflow-hidden">
        <Container>
          <ChapterHead
            center
            n="01"
            label="Computers"
            tone="teal"
            title="Your computers are part of the team."
            muted="Not just where the work runs."
            lead="Connect the laptops people already use and add dedicated machines that stay on 24/7. Each one has an owner, a name and room for agents. GPUs run local models, and cloud agents join the same channels."
          />
        </Container>
        <div className="mx-auto mt-12 w-full max-w-[1200px] sm:px-6">
          <ComputerCards />
        </div>
        <Container className="mt-12">
          <FleetPanel />
          <Frame dots className="mt-4 p-4 sm:p-6">
            <ComputeFleetFigure />
          </Frame>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Frame className="bg-sand-2/70 p-4 sm:p-6">
              <MachineListFigure />
            </Frame>
            <Frame className="bg-sand-2/70 p-4 sm:p-6">
              <BorrowApprovalFigure />
            </Frame>
          </div>
        </Container>
      </Section>

      {/* 02 Agents */}
      <Section id="agents" tinted>
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.12fr] lg:gap-14">
          <div>
            <ChapterHead
              n="02"
              label="Agents"
              tone="green"
              title="Give every agent a name."
              muted="And a job."
              lead="Every agent has a name, a role, a personality, skills and a schedule. Set its autonomy from basic, answering only when asked, to autonomous, planning and running work on its own."
            />
            <dl className="mt-9 space-y-5 border-l border-line pl-5">
              {[
                ["Memory", "Each agent keeps a memory, and when you correct it, the correction becomes a standing order."],
                ["soul.md", "Its personality lives in a soul.md that you write, so it works the way your team does."],
                ["Autonomy", "Basic, assistant, active or autonomous, per agent. Channels can set tighter limits."],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[11px] tracking-[0.08em] text-ink-3 uppercase">{k}</dt>
                  <dd className="mt-1 text-[15px] leading-6 text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Frame dots className="p-3 sm:p-6">
            <AgentRoles />
          </Frame>
        </Container>
      </Section>

      {/* 03 Orchestration */}
      <Section id="orchestration">
        <Container>
          <ChapterHead
            center
            n="03"
            label="Orchestration"
            tone="violet"
            title="One task, many agents."
            muted="One answer back."
            lead="Give an agent a task. If it is bigger than one context window, it splits the work, starts more agents on the computers with room, moves parts when a machine runs low on memory, and merges the results."
          />
          <div className="mt-12">
            <Orchestration />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.2fr]">
            <Frame className="bg-sand-2/70 p-4 sm:p-6">
              <HandoffFigure />
            </Frame>
            <div className="flex flex-col justify-center rounded-[var(--radius-frame)] border border-line bg-white p-6">
              <h3 className="font-serif text-[24px] leading-tight tracking-[-0.02em] text-ink">Handoffs keep the context.</h3>
              <p className="mt-3 text-[15px] leading-6 text-ink-2">
                Work moves between agents across people, models and machines. Each one picks up the thread, the files and the
                memory of the agent before it.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 04 Accounts and models */}
      <Section id="accounts" tinted>
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <ChapterHead
              n="04"
              label="Accounts and models"
              tone="amber"
              title="Every account you have."
              muted="Every model you want."
              lead="Run several Claude, Codex or API accounts on each computer. When one runs out, agents switch to the next and keep their session. Pick the model per agent, from Claude to a model you host."
            />
            <div className="mt-8 rounded-2xl border border-line bg-white p-5">
              <IntegrationsFigure />
            </div>
          </div>
          <AccountPool />
        </Container>
        <Container className="mt-16">
          <Frame dots className="p-4 sm:px-7 sm:py-12">
            <ModelSwitcher />
          </Frame>
        </Container>
      </Section>

      {/* 05 Sessions */}
      <Section id="sessions">
        <Container>
          <ChapterHead
            center
            n="05"
            label="Sessions"
            tone="blue"
            title="Real terminals, real browsers."
            muted="Watch them and take over."
            lead="When an agent opens a terminal, it is a real one on the machine. When it needs the web, it drives a browser of its own. Watch it work, type into it at any moment, or stop it."
          />
          <div className="mt-12">
            <IncidentTerminal />
          </div>
          <NoteGrid
            items={[
              { title: "Threads and sessions, side by side", body: "Theo and Owen write from Slack, Nova answers, and its terminal runs right next to the thread." },
              { title: "A browser of its own", body: "The agent drives a dedicated Chrome, separate from yours. You see every page it opens." },
              { title: "Take over in one click", body: "Watch any session live, type into it, or stop it. Sessions survive restarts and leave an audit trail." },
            ]}
          />
        </Container>
      </Section>

      {/* 06 Slack */}
      <Section id="slack" tinted>
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <SlackSync />
          </div>
          <div className="order-1 lg:order-2">
            <ChapterHead
              n="06"
              label="Slack and Teams"
              tone="violet"
              title="Your agents answer"
              muted="in Slack and Teams, too."
              lead="Mirror Slack or Teams channels both ways and @mention agents where you already talk. Connect your Slack identity and an agent can read your channels and reply as you, with every reply signed."
            />
          </div>
        </Container>
      </Section>

      {/* 07 Tasks */}
      <Section id="tasks">
        <Container>
          <ChapterHead
            center
            n="07"
            label="Tasks"
            tone="neutral"
            title="One board"
            muted="for humans and agents."
            lead="Assign a task to an agent the same way you assign it to a person. Jira, Linear and ClickUp sync both ways, and GitHub pull requests link to the tasks they close."
          />
          <Frame dots className="mt-12 p-4 sm:p-8">
            <div className="mx-auto max-w-[680px]">
              <TaskBoardFigure />
            </div>
          </Frame>
        </Container>
      </Section>

      {/* 08 Permissions */}
      <Section id="control" tinted>
        <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.12fr] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <ChapterHead
              n="08"
              label="Permissions"
              tone="red"
              title="Humans stay in charge."
              muted="Owners decide."
              lead="Only a computer's owner can let others run agents on it. Risky actions wait for someone to approve them, and every change to an agent and every session goes into the audit log."
            />
          </div>
          <Frame dots className="p-3 sm:p-6">
            <AccessMatrix />
            <div className="mt-3">
              <ApprovalCard />
            </div>
            <div className="mt-3 grid items-start gap-3 sm:grid-cols-2">
              <AutonomyCard />
              <AuditLog className="sm:mt-10" />
            </div>
          </Frame>
        </Container>
      </Section>

      {/* 09 CLI */}
      <Section id="cli">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <ChapterHead
            n="09"
            label="CLI"
            tone="neutral"
            title="Built for the command line,"
            muted="too."
            lead="The same cyborg binary that installs the daemon drives it: workspaces, channels, agents, tasks and terminals. Script it, pipe it, or put it in CI."
          />
          <Frame dots className="p-3 sm:p-6">
            <CliFigure />
            <div className="mt-3 rounded-xl bg-white p-3.5 text-xs shadow-card">
              <div className="flex items-center justify-between">
                <span className="font-medium text-ink">Approval · 14:21:48</span>
                <span className="text-ink-3">on desktop-7gc4fq5</span>
              </div>
              <p className="mt-1 text-ink-2">Apex wants to run Bash</p>
              <p className="mt-2 rounded-md bg-sand-2 px-2.5 py-1.5 font-mono text-[11px] text-ink">pnpm publish --access public</p>
            </div>
          </Frame>
        </Container>
      </Section>

      {/* 10 Get started */}
      <Section id="get-started" tinted className="pb-10 sm:pb-12">
        <Container>
          <ChapterHead
            center
            n="10"
            label="Get started"
            tone="green"
            title="On every screen"
            muted="you work from."
            lead="Cyborg runs on Mac, Windows, the CLI and the web. iOS and Android are coming soon."
          />
          <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-5">
            {[
              { icon: Laptop, name: "Mac", note: "Desktop app" },
              { icon: Monitor, name: "Windows", note: "Desktop app" },
              { icon: AppWindow, name: "Web", note: "Any browser" },
              { icon: SquareTerminal, name: "CLI", note: "cyborg binary" },
              { icon: Smartphone, name: "iOS & Android", note: "Coming soon", soon: true },
            ].map((p) => (
              <li
                key={p.name}
                className={cn(
                  "flex flex-col items-start rounded-2xl border border-line bg-white p-4",
                  p.soon && "col-span-2 border-dashed bg-transparent md:col-span-1",
                )}
              >
                <p.icon className={cn("size-5", p.soon ? "text-ink-4" : "text-ink")} strokeWidth={1.6} />
                <p className={cn("mt-6 text-[15px] font-medium", p.soon ? "text-ink-3" : "text-ink")}>{p.name}</p>
                <p className="text-[13px] text-ink-3">{p.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            <ButtonLink href={site.earlyAccess} size="lg">
              Get early access
            </ButtonLink>
            <ButtonLink href={site.docs} variant="secondary" size="lg">
              Read the docs
            </ButtonLink>
          </div>
          <Eyebrow className="mt-6 text-center">$20 per person · unlimited agents</Eyebrow>
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}
