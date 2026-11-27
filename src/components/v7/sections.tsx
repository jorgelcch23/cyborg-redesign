import { Fragment, type ReactNode } from "react";
import { ArrowLeftRight, CalendarClock, KeyRound, ListChecks, NotebookText, Repeat, Terminal } from "lucide-react";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { NoteGrid } from "@/components/ui/feature";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { ComputerMarquee } from "@/components/mockups/computers";
import { FleetPanelV7 } from "./fleet";
import { DelegateShot } from "./delegate";
import { ModelsPanel } from "./models";
import { CtaShot } from "./cta-shot";
import { Tile } from "@/components/ui/frame";
import { IconChip } from "@/components/ui/tag";
import { CliFigureV7, MemoryFigureV7, SchedulesFigureV7, TaskBoardFigureV7 } from "./bento";

/* ------------------------------------------------------------------ */
/* Workspace bento                                                      */
/* ------------------------------------------------------------------ */

/** v1's workspace bento with its figures drawn from the app as it ships (see bento.tsx). */
export function WorkspaceBentoV7() {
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
            figureClassName="pr-0"
            figure={<TaskBoardFigureV7 />}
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
            figure={<SchedulesFigureV7 />}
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
            figure={<MemoryFigureV7 />}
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
            figure={<CliFigureV7 />}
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
      {/*
       * A little wider than the other sections so the panel shows whole
       * emails. On a phone the text column dissolves (contents) so the panel
       * sits between the heading and the three features, not after them.
       */}
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div className="contents lg:block">
          <div>
            <div data-reveal className="mb-4">
              <span className="inline-flex h-6 items-center rounded-full bg-[#d97757]/12 px-2.5 text-[13px] leading-5 font-medium text-[#e8a184] ring-1 ring-[#d97757]/25 ring-inset">
                Accounts
              </span>
            </div>
            <h2
              data-reveal
              className="font-serif text-[32px] leading-[1.06] font-normal tracking-[-0.022em] text-balance sm:text-[40px]"
            >
              <span className="block text-white">Every Claude account you have.</span>
              <span className="block text-white/45">Switch when one runs out.</span>
            </h2>
            <p data-reveal className="mt-4 max-w-[440px] text-[16px] leading-7 tracking-[-0.01em] text-pretty text-white/65 sm:text-[17px]">
              Connect several Claude, Codex or API accounts to a computer. When one hits its limit, agents move to the next and
              keep going, with the same session, memory and owner.
            </p>
          </div>
          <ul className="order-3 space-y-5 lg:mt-8">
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
          className="relative isolate order-2 overflow-hidden rounded-[var(--radius-frame)] p-4 ring-1 ring-white/10 ring-inset sm:p-7"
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
 * phones and tablets the row is swiped by hand.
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
/* Final call                                                           */
/* ------------------------------------------------------------------ */

const PLATFORMS = ["Mac", "Windows", "Web", "CLI"];

/* a faint grid of plus signs, like a blueprint, for the closing card */
const PLUS_GRID =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cpath d='M16 11.5v9M11.5 16h9' stroke='white' stroke-opacity='.11' stroke-width='1.25' stroke-linecap='round'/%3E%3C/svg%3E\")";

/**
 * The closing card, on the same blurred warm desk as the product shot up
 * top so the page opens and closes on one surface: the words on the left,
 * and the app's Agents page coming in from the lower right and running off
 * the card's edges like a cropped screenshot. On phones the words come
 * first and the app sits under them, cut by the card's right and bottom
 * edges.
 */
export function FinalCtaV7() {
  return (
    <section id="early-access" className="px-2 pt-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#2a2420]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Photo name="warmDesk" alt="" sizes="480px" className="scale-125 opacity-90 blur-2xl saturate-[1.15]" />
          {/* darker behind the words, so the white reads on the bright parts of the photo */}
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(20_14_10/0.5)_0%,rgb(20_14_10/0.18)_50%,rgb(20_14_10/0.05)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: PLUS_GRID,
            maskImage: "radial-gradient(ellipse 80% 95% at 8% 15%, black, transparent 75%)",
          }}
        />

        <div className="grid grid-cols-[minmax(0,1fr)] lg:min-h-[500px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div data-reveal className="px-6 pt-12 sm:px-12 sm:pt-16 lg:self-center lg:py-20 lg:pr-6 lg:pl-16">
            <h2 className="font-serif text-[34px] leading-[1.04] font-normal tracking-[-0.024em] text-balance sm:text-[52px] sm:leading-[1.02]">
              <span className="block text-white">Make your team Cyborg.</span>
              <span className="block text-white/55">Humans set direction.</span>
            </h2>
            <p className="mt-5 max-w-[420px] text-[16px] leading-[26px] text-pretty text-white/75">
              Connect your people, agents and computers into one team. It is early, and the teams joining now help shape
              it.
            </p>
            <div className="mt-8 grid gap-2.5 sm:flex sm:flex-wrap">
              <ButtonLink
                href={site.earlyAccess}
                size="lg"
                className="bg-white text-ink shadow-[0_8px_24px_-8px_rgb(28_16_8/0.5)] hover:bg-white/90"
              >
                Get early access
              </ButtonLink>
              <ButtonLink
                href={site.contact}
                variant="secondary"
                size="lg"
                className="bg-white/10 text-white shadow-none ring-white/30 hover:bg-white/20"
              >
                Talk to a human
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.06em] text-white/60 uppercase">
              {PLATFORMS.map((p, i) => (
                <Fragment key={p}>
                  {i ? <li aria-hidden>·</li> : null}
                  <li>{p}</li>
                </Fragment>
              ))}
              <li aria-hidden>·</li>
              <li className="text-white/40">iOS &amp; Android soon</li>
            </ul>
          </div>

          {/*
           * The column's height sets where the card cuts the app, partway
           * down the table. On a computer the app hangs from 96px down and
           * the text column sets the height.
           */}
          <div
            data-reveal
            className="relative mt-11 h-[345px] pl-6 sm:mt-12 sm:h-[400px] sm:pl-12 md:h-[520px] lg:mt-0 lg:h-auto lg:pl-0"
          >
            <div className="lg:absolute lg:top-24 lg:left-2">
              <CtaShot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Orchestration                                                        */
/* ------------------------------------------------------------------ */

/** The task goes to one agent in a DM, and you watch it start the others from there, as in the app. */
export function OrchestrationSectionV7() {
  // clip: on phones the app frame runs off the right edge of the screen
  return (
    <Section id="orchestration" className="overflow-x-clip">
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
