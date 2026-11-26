import type { ReactNode } from "react";
import {
  CircleDollarSign,
  Cloud,
  Cpu,
  GitPullRequest,
  Infinity as InfinityIcon,
  Laptop,
  MessageSquareText,
  MessagesSquare,
  Monitor,
  Plus,
  RefreshCw,
  Server,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { LogoMark } from "@/components/site/logo";
import { Mesh } from "./mesh";
import { Reveal } from "./reveal";
import { Btn, Eyebrow, GlossPill, GlossTile, Panel, StatPill, Title, Wrap } from "./ui";
import { PlansWidget, RulesWidget, ScheduleWidget } from "./widgets";

/* ------------------------------------------------------------------ */
/* Agents strip                                                         */
/* ------------------------------------------------------------------ */

const agents: { icon: BrandName; name: string }[] = [
  { icon: "claude", name: "Claude Code" },
  { icon: "codex", name: "Codex" },
  { icon: "copilot", name: "Copilot" },
  { icon: "cursor", name: "Cursor" },
  { icon: "gemini", name: "Gemini CLI" },
  { icon: "grok", name: "Grok" },
  { icon: "opencode", name: "OpenCode" },
  { icon: "qwen", name: "Qwen Code" },
];

const fadeEdges = "[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]";

export function AgentsStripV3() {
  return (
    <section aria-labelledby="v3-agents-title" className="pt-24 pb-20 text-center sm:pt-28 sm:pb-24">
      <Wrap>
        <Title id="v3-agents-title" size="md">
          Runs the agents you already use
        </Title>
        <p className="mx-auto mt-3 max-w-[440px] text-[15px] leading-[1.6] text-ink-3">
          Claude Code, Codex, Copilot and 40+ more join as teammates, on the plans your team already pays for.
        </p>
      </Wrap>
      <div className={cn("mt-14 overflow-hidden", fadeEdges)}>
        <ul className="flex w-max animate-marquee items-center motion-reduce:animate-none" style={{ animationDuration: "60s" }}>
          {[0, 1].map((copy) =>
            agents.map((a) => (
              <li key={`${copy}-${a.name}`} aria-hidden={copy === 1} className="flex items-center gap-2.5 px-9">
                <BrandIcon name={a.icon} size={26} className="opacity-60 grayscale" />
                <span className="text-[21px] font-semibold tracking-[-0.03em] whitespace-nowrap text-[#a3a3a1]">{a.name}</span>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Agents as teammates                                                  */
/* ------------------------------------------------------------------ */

// every feature visual is this tall, so the three titles line up
const visualH = "h-[276px]";

function Feature({ title, children, body }: { title: string; children: ReactNode; body: string }) {
  return (
    <div>
      <Panel className={cn("flex flex-col justify-center p-5", visualH)}>{children}</Panel>
      <h3 className="mt-8 text-[22px] font-medium tracking-[-0.025em] text-ink">{title}</h3>
      <p className="mt-2 max-w-[360px] text-[16px] leading-[1.55] text-ink-3">{body}</p>
    </div>
  );
}

export function FeaturesV3() {
  return (
    <section id="product" aria-labelledby="v3-product-title" className="scroll-mt-20 pb-24 sm:pb-32">
      <Wrap>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Agents</Eyebrow>
            <Title id="v3-product-title" className="mt-5 max-w-[600px]">
              Agents that work like teammates
            </Title>
          </div>
          <p className="max-w-[330px] text-[15px] leading-[1.6] text-ink-3 lg:pb-2">
            Every agent has a name, a role, an owner and a memory. Its rules live in a soul.md you write, so it works the way
            your team does.
          </p>
        </div>

        <div className="mt-16 grid items-start gap-12 md:grid-cols-3 md:gap-6">
          <Reveal>
            <Feature
              title="Every plan you pay for"
              body="Pool your team's Claude, Codex and Gemini plans. Agents switch when one runs out, with no token markup."
            >
              <PlansWidget />
            </Feature>
          </Reveal>

          <Reveal delay={120}>
            <Mesh palette="soft" className="-mt-4 rounded-[6px] p-4 pb-7">
              <ScheduleWidget className={visualH} />
              <h3 className="mt-8 px-1 text-[22px] font-medium tracking-[-0.025em] text-ink">Agents that never clock out</h3>
              <p className="mt-2 px-1 text-[16px] leading-[1.55] text-ink-2">
                Schedules run on the machines that stay on, so work keeps moving while your team sleeps.
              </p>
            </Mesh>
          </Reveal>

          <Reveal delay={240}>
            <Feature
              title="Permissions owners set"
              body="Merges, deploys and risky actions wait for a person. Every session stays on the record."
            >
              <RulesWidget />
            </Feature>
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Four steps                                                           */
/* ------------------------------------------------------------------ */

// concentric arcs sweeping in from the top right corner
const fan = Array.from({ length: 30 }, (_, i) => 40 + i * 22);

function StepCreate() {
  return (
    <Panel className="relative h-[300px] overflow-hidden">
      <span
        aria-hidden
        className="absolute inset-0 [background-image:radial-gradient(#e2e2e1_1px,transparent_1.2px)] [background-size:14px_14px]"
      />
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
        {fan.map((r) => (
          <circle key={r} cx="430" cy="-60" r={r} fill="none" stroke="#d6d6d5" strokeWidth="0.8" />
        ))}
      </svg>
      <div className="absolute right-0 bottom-0 flex h-[52%] w-[70%] flex-col justify-end gap-3 rounded-tl-[14px] bg-white p-5 pr-6 shadow-[0_-10px_30px_-18px_rgb(0_0_0/0.2)]">
        <div>
          <p className="text-[11px] text-ink-4">Workspace name</p>
          <p className="mt-1.5 flex h-9 items-center rounded-[9px] bg-[#f4f4f3] px-3 text-[14px] text-ink">
            Northwind
            <span aria-hidden className="ml-px h-4 w-px animate-blink bg-ink" />
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="flex -space-x-1.5">
            {["Ana", "Theo", "Maya"].map((n) => (
              <HumanAvatar key={n} name={n} size="sm" className="ring-2 ring-white" />
            ))}
          </span>
          <span className="text-[12px] text-ink-3">3 people invited</span>
        </div>
      </div>
      <div className="absolute top-[30%] left-[16%]">
        <GlossPill>
          Create workspace <Plus />
        </GlossPill>
      </div>
    </Panel>
  );
}

const fleet = [
  { icon: <Laptop />, name: "Ana's MacBook Pro", value: "Online" },
  { icon: <Server />, name: "Office Mac mini", value: "24/7" },
  { icon: <Cpu />, name: "DGX Spark", value: "GPU" },
  { icon: <Cloud />, name: "Cloud agents", value: "On demand" },
];

function StepComputers() {
  return (
    <div className="rounded-[20px] border border-dashed border-black/15 bg-white/60 p-3">
      <Panel className="space-y-2 p-3">
        {fleet.map((m) => (
          <div key={m.name} className="flex items-center gap-3.5 rounded-[12px] bg-[#f4f4f3] px-3 py-2.5">
            <GlossTile>{m.icon}</GlossTile>
            <span className="text-[15px] text-ink">{m.name}</span>
            <span className="ml-auto text-[14px] text-ink-2">{m.value}</span>
          </div>
        ))}
      </Panel>
    </div>
  );
}

// horizontal waves that part around the middle, like a lens
function waves() {
  const lines: string[] = [];
  for (let i = 0; i < 24; i++) {
    const y0 = 8 + i * 12.5;
    let d = "";
    for (let x = 0; x <= 400; x += 8) {
      const dx = (x - 200) / 125;
      const dy = (y0 - 150) / 80;
      const push = Math.sign(y0 - 150 || 1) * 44 * Math.exp(-(dx * dx + dy * dy));
      const y = y0 + 3.5 * Math.sin(x / 34 + i * 0.6) + push;
      d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
    }
    lines.push(d);
  }
  return lines;
}
const waveLines = waves();

function StepAgents() {
  return (
    <Panel className="relative grid h-[300px] place-items-center overflow-hidden">
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        {waveLines.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#d9d9d8" strokeWidth="0.9" />
        ))}
      </svg>
      <span aria-hidden className="absolute h-[44%] w-[62%] rounded-[50%] border border-[#e4e4e3]" />
      <GlossPill className="relative pl-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-white">
          <BrandIcon name="claude" size={18} />
        </span>
        Add Claude Code
      </GlossPill>
    </Panel>
  );
}

function StepWork() {
  return (
    <Panel className="p-5 sm:p-6">
      <div className="flex gap-3">
        <HumanAvatar name="Maya" size="md" />
        <div className="text-[14px] leading-[1.5]">
          <p>
            <span className="font-medium text-ink">Maya</span> <span className="text-[12px] text-ink-4">2:14 pm</span>
          </p>
          <p className="text-ink-2">
            <span className="rounded-[4px] bg-mention-soft px-1 font-medium text-mention">@Atlas</span> move billing to the new
            queue before Friday.
          </p>
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        <AgentAvatar name="Atlas" size="md" />
        <div className="min-w-0 flex-1 text-[14px] leading-[1.5]">
          <p>
            <span className="font-medium text-mention">Atlas</span> <span className="text-[12px] text-ink-4">2:15 pm</span>
          </p>
          <p className="text-ink-2">Plan, in three parts. Starting them where there is room.</p>
          <ul className="mt-3 space-y-1.5">
            {[
              ["Map every producer and consumer", "Quinn", "DGX Spark"],
              ["Port the billing workers", "Apex", "Office Mac mini"],
              ["Write the migration tests", "Nova", "Ana's MacBook"],
            ].map(([task, agent, where]) => (
              <li key={task} className="flex items-center gap-2.5 rounded-[9px] bg-[#f4f4f3] px-3 py-2 text-[12.5px]">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-[#2fa866]" />
                <span className="min-w-0 flex-1 truncate text-ink">{task}</span>
                <AgentAvatar name={agent} size="xs" />
                <span className="hidden w-[100px] text-right text-ink-4 sm:block">{where}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}

const steps = [
  {
    title: "Create your workspace",
    body: "Invite your people, name your channels and connect the tools you already use. It takes a few minutes.",
    stat: ["2 min", "setup"],
    visual: <StepCreate />,
  },
  {
    title: "Connect your computers",
    body: "Install Cyborg on laptops, an office Mac mini or a GPU box. Owners decide who can run agents on them.",
    stat: ["Any", "computer you own"],
    visual: <StepComputers />,
  },
  {
    title: "Bring your agents",
    body: "Claude Code, Codex, Gemini CLI and 40+ more join as teammates, on the plans your team already pays for.",
    stat: ["$0", "token markup"],
    visual: <StepAgents />,
  },
  {
    title: "Give them work",
    body: "@mention an agent in any channel. It plans, picks the computer with room, and asks before anything risky.",
    stat: ["24/7", "while you sleep"],
    visual: <StepWork />,
  },
] as const;

export function StepsV3() {
  return (
    <section id="steps" aria-labelledby="v3-steps-title" className="scroll-mt-20 pb-24 sm:pb-32">
      <Wrap>
        <div className="text-center">
          <Title id="v3-steps-title" className="mx-auto max-w-[640px]">
            Start your team in four simple steps.
          </Title>
          <p className="mx-auto mt-5 max-w-[380px] text-[15px] leading-[1.6] text-ink-3">
            From the first invite to the first merged pull request, in an afternoon.
          </p>
        </div>

        <ol className="relative mt-16 lg:mt-24">
          <span aria-hidden className="absolute top-0 bottom-0 left-1/2 hidden w-px bg-gradient-to-b from-ink via-black/15 to-black/5 lg:block" />
          <span aria-hidden className="absolute top-0 left-1/2 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink lg:block" />
          {steps.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={s.title} className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-28 lg:py-14">
                <Reveal className={cn("lg:max-w-[460px]", flip && "lg:order-2")}>
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-black/[0.06] text-[16px] text-ink tabular">
                      {i + 1}
                    </span>
                    <h3 className="text-[22px] font-medium tracking-[-0.025em] text-ink">{s.title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-[1.65] text-ink-3">{s.body}</p>
                  <StatPill value={s.stat[0]} label={s.stat[1]} className="mt-6" />
                </Reveal>
                <Reveal delay={120} className={cn(flip && "lg:order-1")}>
                  {s.visual}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Wrap>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Where work happens                                                   */
/* ------------------------------------------------------------------ */

const hubIcons: BrandName[] = ["slack", "github", "linear", "jira", "notion", "teams"];
// spread on an arc above the hub, from left to right
const hubSpots = [165, 135, 105, 75, 45, 15].map((deg) => {
  const t = (deg * Math.PI) / 180;
  return { left: `${50 + 36 * Math.cos(t)}%`, top: `${40 - 24 * Math.sin(t)}%` };
});

function Hub() {
  return (
    <Mesh palette="tall" topo={{ w: 400, h: 450, seed: 11, levels: 18, cell: 8, opacity: 0.45 }} className="aspect-[4/4.5] rounded-[16px]">
      {hubIcons.map((b, i) => (
        <span
          key={b}
          className="absolute -translate-x-1/2 -translate-y-1/2 animate-bob motion-reduce:animate-none"
          style={{ ...hubSpots[i], animationDelay: `${i * -0.9}s` }}
        >
          <span className="grid size-[52px] place-items-center rounded-full bg-white/25 shadow-[0_10px_24px_-10px_rgb(0_40_20/0.6)] ring-1 ring-white/45 backdrop-blur-sm">
            <span className="grid size-9 place-items-center rounded-full bg-white">
              <BrandIcon name={b} size={18} />
            </span>
          </span>
        </span>
      ))}

      {/* the device, half behind the frosted card */}
      <div className="absolute bottom-[9%] left-1/2 h-[30%] w-[40%] -translate-x-1/2 rounded-[22px] bg-[#0f3a27]/80 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
        <div className="absolute inset-x-0 bottom-[22%] flex flex-col items-center gap-1.5">
          <span className="h-1 w-[34%] rounded-full bg-white/25" />
          <span className="h-1 w-[46%] rounded-full bg-white/15" />
          <span className="h-1 w-[28%] rounded-full bg-white/15" />
        </div>
      </div>
      <div className="absolute top-[52%] left-1/2 grid aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[26px] bg-white/25 shadow-[0_24px_50px_-20px_rgb(0_40_20/0.55)] ring-1 ring-white/45 backdrop-blur-md">
        <span
          className="grid aspect-square w-[46%] place-items-center rounded-[24px] text-white ring-[3px] ring-white/70"
          style={{
            backgroundImage: "radial-gradient(120% 90% at 50% 0%, #4d4d4d 0%, #0c0c0c 62%)",
            boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.25), 0 12px 24px -10px rgb(0 0 0 / 0.6)",
          }}
        >
          <LogoMark className="h-[42%]" />
        </span>
      </div>
    </Mesh>
  );
}

const where = [
  { icon: <MessagesSquare />, text: "Answers in Slack and Teams, right in the thread" },
  { icon: <GitPullRequest />, text: "Opens pull requests and reviews them in GitHub" },
  { icon: <RefreshCw />, text: "Keeps Jira, Linear and ClickUp in sync both ways" },
];

export function IntegrationsV3() {
  return (
    <section id="integrations" aria-labelledby="v3-int-title" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <Eyebrow>Integrations</Eyebrow>
            <Title id="v3-int-title" className="mt-5 max-w-[360px]">
              Your agents, where work happens
            </Title>
          </div>
          <div>
            <p className="max-w-[300px] text-[15px] leading-[1.6] text-ink-3">
              Mention an agent in Slack or Teams and it answers there. Same thread, same memory, same permissions.
            </p>
            <Btn href={site.earlyAccess} className="mt-6">
              Get early access
            </Btn>
          </div>
        </div>

        <Reveal>
          <Hub />
        </Reveal>

        <ul className="flex flex-col gap-3 lg:pt-2">
          {where.map((w, i) => (
            <li key={w.text}>
              <Reveal delay={i * 100}>
                <div className="rounded-[12px] bg-white p-4 ring-1 ring-black/[0.07]">
                  <span className="grid size-8 place-items-center rounded-[8px] bg-[#f3f3f2] text-ink-2 [&>svg]:size-4 [&>svg]:stroke-[1.7]">
                    {w.icon}
                  </span>
                  <p className="mt-4 max-w-[220px] text-[14px] leading-[1.5] text-ink-2">{w.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing                                                              */
/* ------------------------------------------------------------------ */

const tiles: BrandName[] = [
  "slack",
  "claude",
  "github",
  "codex",
  "linear",
  "jira",
  "cursor",
  "notion",
  "teams",
  "gemini",
  "clickup",
  "copilot",
  "googledrive",
  "grok",
  "confluence",
  "opencode",
];

const facts = [
  { icon: <InfinityIcon />, value: "Unlimited", label: "agents on every seat" },
  { icon: <CircleDollarSign />, value: "$20", label: "per person a month" },
  { icon: <ShieldCheck />, value: "Owners", label: "approve risky actions" },
  { icon: <Monitor />, value: "Mac, Windows, web", label: "and CLI" },
];

export function ClosingV3() {
  return (
    <section aria-labelledby="v3-close-title" className="pt-20 pb-6 text-center sm:pt-28 sm:pb-10">
      <div className={cn("overflow-hidden", fadeEdges)}>
        <ul className="flex w-max animate-marquee gap-3 motion-reduce:animate-none" style={{ animationDuration: "50s" }}>
          {[0, 1].map((copy) =>
            tiles.map((b) => (
              <li
                key={`${copy}-${b}`}
                aria-hidden={copy === 1}
                className="grid size-[84px] shrink-0 place-items-center rounded-[12px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:size-[92px]"
              >
                <BrandIcon name={b} size={34} />
              </li>
            )),
          )}
          {/* keeps the two copies seamless: gap after the last tile of each copy */}
          <li aria-hidden className="w-0" />
        </ul>
      </div>

      <Wrap className="mt-16">
        <Title id="v3-close-title" className="mx-auto max-w-[560px]">
          Bring every tool and every agent
        </Title>
        <p className="mx-auto mt-5 max-w-[440px] text-[16px] leading-[1.6] text-ink-3">
          Slack, Teams, GitHub, Jira and Linear, plus the agents your team already uses. One workspace, one price per person.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Btn href={site.earlyAccess}>Get early access</Btn>
          <Btn href={site.contact} kind="outline" icon={<MessageSquareText strokeWidth={1.7} />}>
            Talk to a human
          </Btn>
        </div>
        <ul className="mx-auto mt-14 flex max-w-[1000px] flex-wrap justify-center gap-x-7 gap-y-3 text-[13px]">
          {facts.map((f) => (
            <li key={f.label} className="flex items-center gap-1.5 text-ink-3 [&>svg]:size-4 [&>svg]:stroke-[1.7] [&>svg]:text-ink">
              {f.icon}
              <span className="font-medium text-ink">{f.value}</span> {f.label}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
