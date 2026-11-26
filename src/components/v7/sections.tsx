import type { ReactNode } from "react";
import { ArrowLeftRight, KeyRound, Repeat } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { NoteGrid } from "@/components/ui/feature";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { ComputerMarquee } from "@/components/mockups/computers";
import { FleetPanelV7 } from "./fleet";
import { DelegateShot } from "./delegate";
import { ModelsPanel } from "./models";

/* ------------------------------------------------------------------ */
/* Accounts, in the dark                                                */
/* ------------------------------------------------------------------ */

function DarkFeature({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li data-reveal className="flex gap-3.5">
      <span
        aria-hidden
        className="mt-px inline-grid size-7 shrink-0 place-items-center rounded-lg bg-[#d97757]/12 text-[#e8a184] ring-1 ring-[#d97757]/25 ring-inset [&_svg]:size-3.5"
      >
        {icon}
      </span>
      <div>
        <h3 className="text-[15px] leading-6 font-medium tracking-[-0.01em] text-white">{title}</h3>
        <p className="mt-0.5 max-w-[400px] text-[15px] leading-6 text-pretty text-white/55">{children}</p>
      </div>
    </li>
  );
}

/**
 * v7's accounts section on black. The app's Models panel, in its light
 * theme, sits in a framed square over a blurred warm photo, like the other
 * product shots: every computer's accounts, what is left on each plan, and
 * the switch to the next one when a plan runs out.
 */
export function AccountsSectionV7() {
  return (
    <section id="accounts" className="relative isolate overflow-hidden bg-[#0a0b0e] py-20 sm:py-28">
      {/* a faint warm glow behind the frame */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_75%_45%,rgb(217_119_87/0.12),transparent_70%)]"
      />
      {/* a little wider than the other sections so the panel shows whole emails */}
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <div data-reveal className="mb-4">
            <span className="inline-flex h-6 items-center rounded-full bg-[#d97757]/12 px-2.5 text-[13px] leading-5 font-medium text-[#e8a184] ring-1 ring-[#d97757]/25 ring-inset">
              Accounts
            </span>
          </div>
          <h2
            data-reveal
            className="font-serif text-[34px] leading-[1.04] font-normal tracking-[-0.022em] text-balance sm:text-[48px]"
          >
            <span className="block text-white">Every Claude account you have.</span>
            <span className="block text-white/45">Switch when one runs out.</span>
          </h2>
          <p data-reveal className="mt-5 max-w-[460px] text-[17px] leading-7 tracking-[-0.01em] text-pretty text-white/65 sm:text-lg">
            Connect several Claude, Codex or API accounts to a computer. When one hits its limit, agents move to the next and
            keep going, with the same session, memory and owner.
          </p>
          <ul className="mt-9 space-y-6">
            <DarkFeature icon={<KeyRound />} title="Your subscriptions stay yours">
              Use the plans and logins your team already pays for. We never mark up tokens.
            </DarkFeature>
            <DarkFeature icon={<Repeat />} title="Automatic failover">
              Set the order once. Agents switch accounts on their own when a plan runs out, then switch back when it resets.
            </DarkFeature>
            <DarkFeature icon={<ArrowLeftRight />} title="Any model, per agent">
              Claude, Codex, Gemini, Grok or a model you host. Swap it and the agent keeps its memory and job.
            </DarkFeature>
          </ul>
        </div>
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[var(--radius-frame)] p-3 ring-1 ring-white/10 ring-inset sm:p-8"
        >
          <div aria-hidden className="absolute inset-0 -z-10 bg-[#3a2e27]">
            <Photo name="warmDesk" alt="" sizes="480px" className="scale-125 opacity-90 blur-2xl saturate-[1.1]" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-black/25" />
          </div>
          <ModelsPanel />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Computers are teammates                                              */
/* ------------------------------------------------------------------ */

/**
 * v1's computers section with the five cards as a row. On a computer the
 * heading and the row pin together and the scroll slides the cards; on
 * phones and tablets the row walks on its own.
 */
export function ComputersSectionV7() {
  // clip, not hidden: a hidden overflow would stop the section from pinning
  return (
    <Section id="computers" className="overflow-x-clip">
      {/* full bleed: the row runs edge to edge of the window, the heading stays in the column */}
      <ComputerMarquee
        header={
          <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
              <SectionHeading
                tag="Computers"
                tone="teal"
                title="Your computers are part of the team."
                muted="Not just where the work runs."
              />
              <p
                data-reveal
                className="max-w-[440px] text-[17px] leading-7 tracking-[-0.01em] text-pretty text-ink-2 lg:justify-self-end"
              >
                Every computer you connect gets a name, an owner and a job. The laptops people already use, machines that
                never sleep, GPUs for local models. Agents work on the right one, with permission.
              </p>
            </div>
          </div>
        }
      />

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
        </div>
        <div data-reveal>
          <FleetPanelV7 />
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Orchestration                                                        */
/* ------------------------------------------------------------------ */

/** The task goes to one agent in a DM, and you watch it start the others from there, as in the app. */
export function OrchestrationSectionV7() {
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
      </Container>
      <div data-reveal className="mx-auto mt-12 w-full max-w-[1200px] px-4 sm:px-6">
        <DelegateShot />
      </div>
      <Container>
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
