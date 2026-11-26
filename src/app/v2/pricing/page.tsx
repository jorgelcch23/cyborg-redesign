import type { Metadata } from "next";
import { ChevronRight, Cpu, Headset, HardDrive, Network, ServerCog, ShieldCheck, Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import { faqs } from "@/components/pricing/faq";
import { Canvas } from "@/components/v2/canvas";
import { EstimatorV2 } from "@/components/v2/estimator";
import { PlanCard } from "@/components/v2/plan-card";
import { plansV2 } from "@/components/v2/plans";
import { Band, Display, Lead, PillLink, QuietLink, Wrap } from "@/components/v2/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "One price per person, $20 a month. Agents never take a seat, and your own computers and integrations cost nothing extra. Optional workspace machines at $99.",
};

const enterprise = [
  { icon: <ServerCog />, title: "Runs on your infrastructure", body: "Installed on your own cloud or servers, so your data stays where you decide." },
  { icon: <HardDrive />, title: "Hardware in your office", body: "We help you pick and set up machines for your agents, like Mac minis or GPU boxes." },
  { icon: <Network />, title: "Connected to your systems", body: "Plugged into your internal tools and data, so agents know what your team knows." },
  { icon: <Sparkles />, title: "Your first agents, built with you", body: "What each one does, what it can reach, and when it needs approval, designed together." },
  { icon: <ShieldCheck />, title: "Security review", body: "We walk your security team through access, permissions and audit logs." },
  { icon: <Headset />, title: "Hands-on support", body: "Onboarding and training for your team, and a direct line to our engineers." },
];

const ledger = {
  pay: [
    ["Human seats", "Everything in Cyborg, for one person", "$20 / mo"],
    ["Workspace machines", "Optional, shared by the whole team", "$99 / mo"],
  ],
  free: [
    ["Agents", "Unlimited, on every seat", "$0"],
    ["Your own computers", "Laptops, servers, GPU boxes", "$0"],
    ["Integrations", "Slack, Teams, Jira, GitHub and thousands more", "$0"],
    ["Apps", "Desktop, web and CLI", "$0"],
  ],
} as const;

export default function PricingV2() {
  return (
    <>
      {/* Hero */}
      <section className="pt-16 pb-14 text-center sm:pt-20">
        <Wrap>
          <p className="mx-auto inline-flex h-7 items-center gap-2 rounded-full bg-white pr-3 pl-1.5 text-[13px] text-ink-3 ring-1 ring-black/[0.07]">
            <span className="grid size-4 place-items-center rounded-full bg-cobalt text-[9px] text-white">✦</span>
            <span>
              Early access pricing<span className="hidden sm:inline">. Teams joining now help shape it.</span>
            </span>
          </p>
          <Display as="h1" className="mt-6">
            Pricing
          </Display>
          <Lead className="mx-auto mt-4 max-w-[440px]">
            Pay for the people on your team. Agents never take a seat, however many you run.
          </Lead>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <PillLink href={site.earlyAccess}>Get early access</PillLink>
            <QuietLink href="#estimate" className="text-[15px]">
              Estimate your bill
            </QuietLink>
          </div>
        </Wrap>
      </section>

      {/* Plans */}
      <section id="plans" aria-label="Plans" className="pb-20 sm:pb-24">
        <Wrap>
          <div className="grid gap-10 rounded-[12px] ring-1 ring-black/[0.07] md:grid-cols-3 md:gap-0 md:divide-x md:divide-hair">
            {plansV2.map((p, i) => (
              <div key={p.id} className="p-3 pb-6 md:p-3.5 md:pb-8">
                <PlanCard plan={p} variant={i} />
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-start justify-center gap-2 text-center text-[14px] text-ink-3">
            <Cpu aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-4" strokeWidth={1.6} />
            <span>
              <span className="text-ink">Your AI stays yours.</span> Claude Code, Codex, Copilot, Cursor, Gemini CLI and more run on
              your own subscriptions. We never mark up tokens.
            </span>
          </p>
          <p className="mt-8 text-center">
            <a href="#estimate" className="group inline-flex items-center gap-1 text-[14px] text-ink-3 transition-colors hover:text-ink">
              Estimate your monthly cost
              <ChevronRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </p>
        </Wrap>
      </section>

      {/* Estimator */}
      <Band id="estimate">
        <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,428px)_minmax(0,1fr)] lg:gap-14">
          <div>
            <Display>
              Estimate your bill. <span className="text-ink-4">It is a short sum.</span>
            </Display>
            <Lead className="mt-4">Add your people and any shared machines. Agents, your own computers and integrations cost nothing extra.</Lead>
          </div>
          <EstimatorV2 />
        </Wrap>
      </Band>

      {/* What you pay for */}
      <Band>
        <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,428px)_minmax(0,1fr)] lg:gap-14">
          <div>
            <Display>
              What you pay for. <span className="text-ink-4">And what you don’t.</span>
            </Display>
            <Lead className="mt-4">That is the whole Cyborg bill. Your AI usage stays on the plan you already have with your AI provider.</Lead>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Ledger title="You pay for" rows={ledger.pay} />
            <Ledger title="Included at no extra cost" rows={ledger.free} free />
          </div>
        </Wrap>
      </Band>

      {/* Enterprise */}
      <Band id="enterprise">
        <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,428px)_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[13px] text-ink-4">Enterprise · custom pricing</p>
            <Display className="mt-2">We set up Cyborg inside your company</Display>
            <Lead className="mt-4">
              For larger teams that want Cyborg on their own infrastructure. We do the setup with you, from the servers and
              hardware to your first agents.
            </Lead>
            <PillLink href={site.contact} kind="outline" className="mt-7">
              Talk to a human
            </PillLink>
          </div>
          <ul className="grid gap-3.5 sm:grid-cols-2">
            {enterprise.map((e) => (
              <li key={e.title} className="rounded-[10px] bg-white p-5 ring-1 ring-black/[0.07]">
                <span aria-hidden className="grid size-9 place-items-center rounded-full bg-fog text-ink-2 [&>svg]:size-4 [&>svg]:stroke-[1.6]">
                  {e.icon}
                </span>
                <h3 className="mt-4 text-[15px] text-ink">{e.title}</h3>
                <p className="mt-1 text-[14px] leading-[1.5] text-ink-3">{e.body}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </Band>

      {/* FAQ */}
      <Band id="questions">
        <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,428px)_minmax(0,1fr)] lg:gap-14">
          <div>
            <Display>Questions, answered</Display>
            <p className="mt-4 text-[15px] leading-[1.55] text-ink-3">
              Something else on your mind? <QuietLink href={site.contact}>Talk to a human</QuietLink>.
            </p>
          </div>
          <div className="border-t border-hair">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-hair">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-[19px] text-ink transition-colors hover:text-ink-2 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronRight aria-hidden className="size-4 shrink-0 text-ink-4 transition-transform duration-200 group-open:rotate-90" />
                </summary>
                <p className="max-w-[620px] pb-5 text-[15px] leading-[1.6] text-pretty text-ink-3">{f.a}</p>
              </details>
            ))}
          </div>
        </Wrap>
      </Band>

      {/* Closing band */}
      <section aria-labelledby="pricing-cta" className="border-t border-hair">
        <Canvas tone="slate" variant={2} className="rounded-none ring-0">
          <span aria-hidden className="absolute inset-0 -z-10 bg-black/10" />
          <div className="px-6 py-24 text-center text-white sm:py-28">
            <h2 id="pricing-cta" className="font-serif text-[34px] leading-[1.15] tracking-[-0.015em] sm:text-[44px]">
              Bring your team and your agents
            </h2>
            <p className="mx-auto mt-3 max-w-[420px] text-[15px] text-white/85">
              $20 per person, agents unlimited. Start in early access and grow when your team is ready.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              <PillLink href={site.earlyAccess} kind="white" arrow={false}>
                Get early access
              </PillLink>
              <PillLink href={site.contact} kind="outline-light" arrow={false}>
                Talk to a human
              </PillLink>
            </div>
          </div>
        </Canvas>
      </section>
    </>
  );
}

function Ledger({ title, rows, free }: { title: string; rows: readonly (readonly [string, string, string])[]; free?: boolean }) {
  return (
    <div className="rounded-[10px] bg-white p-5 ring-1 ring-black/[0.07]">
      <p className="text-[13px] text-ink-4">{title}</p>
      <ul className="mt-3 divide-y divide-hair">
        {rows.map(([name, desc, price]) => (
          <li key={name} className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-[15px] text-ink">{name}</p>
              <p className="text-[13px] text-ink-4">{desc}</p>
            </div>
            <span className={free ? "shrink-0 font-serif text-[18px] text-[#1f7a45]" : "shrink-0 font-serif text-[18px] text-ink"}>{price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
