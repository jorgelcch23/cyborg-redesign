import type { Metadata } from "next";
import { Check, Cpu, Headset, HardDrive, Network, ServerCog, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, Section, SectionHeading, TwoTone } from "@/components/ui/section";
import { IconChip, Tag } from "@/components/ui/tag";
import { Estimator } from "@/components/pricing/estimator";
import { Faq } from "@/components/pricing/faq";
import { FinalCta } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Pricing — $20 per person, unlimited AI agents",
  description:
    "One price per person. Unlimited agents and computers, working together with your team in one workspace. Optional workspace machines at $99.",
};

type Plan = {
  eyebrow: string;
  name: string;
  price: string;
  unit?: string;
  note: string;
  blurb: string;
  features: React.ReactNode[];
  cta: { label: string; href: string; variant: "primary" | "secondary" };
  featured?: boolean;
};

const plans: Plan[] = [
  {
    eyebrow: "Plan",
    name: "Cyborg Team",
    price: "$20",
    unit: "per person / month",
    note: "Agents included, unlimited.",
    blurb: "Your people and their AI agents, working as one team.",
    featured: true,
    features: [
      <><b>One shared workspace</b> for your people and their agents: channels, DMs, threads, tasks and pages.</>,
      <><b>Unlimited agents</b> with a name, a job, skills, memory and schedules. Anyone on the team can @mention them.</>,
      <><b>Work that keeps moving.</b> Agents hand work to each other, across people and machines.</>,
      <><b>Real terminals and a real browser</b> you can watch live and take over at any moment.</>,
      <><b>Every computer your team owns</b> can run agents: laptops, servers, GPU boxes. No limit.</>,
      <><b>Humans in charge.</b> Autonomy levels, approvals, access control and a full audit trail.</>,
      <><b>Thousands of integrations,</b> including a two-way Slack and Teams bridge, Jira, Linear, ClickUp and GitHub.</>,
      <><b>Everywhere you work:</b> desktop, web and the CLI, with mobile coming soon.</>,
    ],
    cta: { label: "Get early access", href: site.earlyAccess, variant: "primary" },
  },
  {
    eyebrow: "Add-on",
    name: "Workspace machine",
    price: "$99",
    unit: "per machine / month",
    note: "Optional. Prorated.",
    blurb: "Agents that keep working when laptops close. A shared machine the whole team can use.",
    features: [
      <><b>Your hardware.</b> A computer you already use, or a dedicated one like a Mac mini in the office.</>,
      <><b>Shared by the team.</b> Anyone with access can start agents on it, not just the person who set it up.</>,
      <><b>Runs while you sleep.</b> Scheduled agents keep working when everyone is offline.</>,
      <><b>Admins control access.</b> Choose who can run agents on it and who can only message them.</>,
      <><b>Stays with the workspace</b> when the person who set it up leaves.</>,
      <><b>One setup code.</b> Install Cyborg on the machine and enter a single use code from an admin.</>,
    ],
    cta: { label: "When do I need one?", href: "#questions", variant: "secondary" },
  },
  {
    eyebrow: "Plan",
    name: "Enterprise",
    price: "Custom",
    note: "Set up with you.",
    blurb: "Cyborg set up inside your company: your infrastructure, your hardware, your systems.",
    features: [
      <>Runs on your own cloud or servers</>,
      <>Agent hardware set up in your office, like Mac minis or GPU boxes</>,
      <>Connected to your internal tools and data</>,
      <>Your first agents built with you</>,
      <>Security review and hands-on support</>,
    ],
    cta: { label: "Talk to a human", href: site.contact, variant: "secondary" },
  },
];

const enterprise = [
  { icon: <ServerCog />, title: "Runs on your infrastructure", body: "Cyborg is installed on your own cloud or servers, so your data stays where you decide." },
  { icon: <HardDrive />, title: "Hardware in your office", body: "We help you pick and set up dedicated machines for your agents, like Mac minis or GPU boxes." },
  { icon: <Network />, title: "Connected to your systems", body: "We plug Cyborg into your internal tools and data, so agents know what your team knows." },
  { icon: <Sparkles />, title: "Your first agents, built with you", body: "What each one does, what it can access, and when it needs approval, designed together." },
  { icon: <ShieldCheck />, title: "Security review", body: "We walk your security team through how access, permissions and audit logs work." },
  { icon: <Headset />, title: "Hands-on support", body: "Onboarding and training for your team, and a direct line to our engineers." },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-sand">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[420px] bg-dots [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <Container className="relative pt-16 pb-14 text-center sm:pt-24">
          <Tag tone="red">Pricing</Tag>
          <TwoTone
            as="h1"
            title="Per seat pricing."
            muted="Unlimited agents."
            className="mx-auto mt-5 max-w-[760px] text-[42px] sm:text-[58px] md:text-[64px]"
          />
          <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-7 text-ink-2 sm:text-lg">
            One price per person. Unlimited agents and computers, working together with your team in one workspace.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <ButtonLink href={site.earlyAccess} size="lg">
              Get early access
            </ButtonLink>
            <ButtonLink href="#estimate" variant="secondary" size="lg">
              Estimate your bill
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Plans */}
      <Section id="plans" tinted className="border-t-0 pt-12 sm:pt-16">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            {plans.map((p) => (
              <article
                key={p.name}
                className={cn(
                  "relative flex flex-col rounded-[var(--radius-frame)] bg-white p-6 sm:p-7",
                  p.featured ? "shadow-float ring-1 ring-ink" : "border border-line",
                )}
              >
                {p.featured ? (
                  <span className="absolute -top-3 left-6 inline-flex h-6 items-center rounded-full bg-ink px-2.5 text-xs font-medium text-cream">
                    Everything included
                  </span>
                ) : null}
                <Eyebrow>{p.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-display text-[22px] font-medium tracking-[-0.02em] text-ink">{p.name}</h2>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-[48px] leading-none font-medium tracking-[-0.045em] text-ink">{p.price}</span>
                  {p.unit ? <span className="text-sm text-ink-3">{p.unit}</span> : null}
                </div>
                <p className="mt-2 text-sm font-medium text-ink">{p.note}</p>
                <p className="mt-3 text-[15px] leading-6 text-ink-2">{p.blurb}</p>
                <ButtonLink href={p.cta.href} variant={p.cta.variant} className="mt-6 w-full">
                  {p.cta.label}
                </ButtonLink>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex gap-2.5 text-sm leading-[1.45] text-ink-2 [&_b]:font-medium [&_b]:text-ink">
                      <Check className="mt-0.5 size-4 shrink-0 text-green" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-[var(--radius-frame)] border border-line bg-white p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
            <IconChip tone="amber" className="size-9 rounded-xl [&_svg]:size-4">
              <Cpu />
            </IconChip>
            <p className="text-[15px] leading-6 text-ink-2">
              <span className="font-medium text-ink">Your AI stays yours.</span> Works with Claude Code, Codex, Copilot, Cursor, Gemini CLI and more. Your AI subscription stays with your provider, so we never mark up tokens.
            </p>
          </div>
        </Container>
      </Section>

      {/* Estimator */}
      <Section id="estimate">
        <Container>
          <SectionHeading
            align="center"
            tag="Estimate"
            tone="green"
            title="Estimate your bill."
            muted="It is a short sum."
            lead="Add your people and any shared machines. Agents, your own computers and integrations cost nothing extra."
          />
          <Estimator className="mt-12" />
        </Container>
      </Section>

      {/* What you pay for */}
      <Section className="pt-0 sm:pt-0">
        <Container>
          <SectionHeading align="center" title="What you pay for." muted="And what you don’t." />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <LedgerCard
              title="You pay for"
              rows={[
                ["Human seats", "Everything in Cyborg, for one person", "$20 / mo"],
                ["Workspace machines", "Optional, shared by the whole team", "$99 / mo"],
              ]}
              footnote="That is the whole Cyborg bill. Your AI usage stays on the plan you already have with your AI provider."
            />
            <LedgerCard
              title="Included at no extra cost"
              highlight
              rows={[
                ["Agents", "Unlimited, on every seat", "$0"],
                ["Your own computers", "Laptops, servers, GPU boxes", "$0"],
                ["Integrations", "Slack, Teams, Jira, GitHub and thousands more", "$0"],
                ["Apps", "Desktop, web and CLI", "$0"],
              ]}
            />
          </div>
        </Container>
      </Section>

      {/* Enterprise */}
      <Section id="enterprise" tinted>
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              tag="Enterprise · custom pricing"
              tone="blue"
              title="We set up Cyborg"
              muted="inside your company."
              lead="For larger teams that want Cyborg running on their own infrastructure. We do the setup with you, from the servers and hardware to your first agents."
            />
            <ButtonLink href={site.contact} className="mt-8">
              Talk to a human
            </ButtonLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {enterprise.map((e) => (
              <div key={e.title} className="rounded-2xl border border-line bg-white p-5">
                <IconChip tone="blue">{e.icon}</IconChip>
                <h3 className="mt-4 text-[15px] font-medium text-ink">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-2">{e.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section id="questions">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
          <div>
            <SectionHeading title="Questions." muted="Plain answers." />
            <p className="mt-5 text-[15px] leading-6 text-ink-2">
              Something else on your mind?{" "}
              <a href={site.contact} target="_blank" rel="noreferrer" className="font-medium text-ink underline decoration-ink-4 underline-offset-2">
                Talk to a human
              </a>
              .
            </p>
          </div>
          <Faq />
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}

function LedgerCard({
  title,
  rows,
  footnote,
  highlight,
}: {
  title: string;
  rows: [string, string, string][];
  footnote?: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col rounded-[var(--radius-frame)] border border-line bg-white p-1.5">
      <div className={cn("rounded-[14px] px-4 py-3 sm:px-5", highlight ? "bg-green-soft" : "bg-sand-2")}>
        <Eyebrow className={highlight ? "text-green" : undefined}>{title}</Eyebrow>
      </div>
      <ul className="divide-y divide-line px-4 sm:px-5">
        {rows.map(([name, desc, price]) => (
          <li key={name} className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-[15px] font-medium text-ink">{name}</p>
              <p className="text-sm text-ink-3">{desc}</p>
            </div>
            <span className={cn("shrink-0 font-mono text-sm font-medium tabular", highlight ? "text-green" : "text-ink")}>{price}</span>
          </li>
        ))}
      </ul>
      {footnote ? <p className="mt-auto px-4 pt-2 pb-4 text-sm leading-6 text-ink-3 sm:px-5">{footnote}</p> : null}
    </div>
  );
}
