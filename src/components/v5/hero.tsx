"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Loader2, Monitor, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { Photo, type PhotoName } from "@/components/ui/photo";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";

/*
 * v5 hero: one wide photo of an office floor at dusk, lit up with nobody at
 * the desks, the type low on the left, and things floating over it: notes
 * pinned to the desks saying which agent is working there, a "who uses it"
 * chip, and a story card on the right that flips through the team's
 * computers like a stories reel.
 *
 * The photo is laid out like object-fit: cover on its own element (STAGE)
 * so the pins, in % of the photo, stay on the same desks at any size.
 */
const STAGE =
  "absolute top-1/2 left-1/2 aspect-[2560/1919] w-[max(100cqw,133.4cqh)] -translate-x-1/2 -translate-y-1/2";

type Story = { photo: PhotoName; position: string; machine: string; agent: string; line: string; accent: string; status: string };

const stories: Story[] = [
  { photo: "macMini", position: "38% 50%", machine: "Mac-mini-2", agent: "Nova", line: "Shipping", accent: "fix #874", status: "Running 214 tests" },
  { photo: "rig", position: "62% 50%", machine: "GPU rig", agent: "Quinn", line: "Running", accent: "local models", status: "Llama 70B · 38 tok/s" },
  { photo: "studio", position: "50% 40%", machine: "Ana's Mac Studio", agent: "Iris", line: "Lent to Iris", accent: "until 3 AM", status: "Fixing the flaky login test" },
  { photo: "dedicated", position: "50% 50%", machine: "Mac mini + DGX", agent: "Atlas", line: "Always on,", accent: "never asleep", status: "4 agents on 3 computers" },
];

const BEAT = 4500;

function useStory(run: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setN((x) => (x + 1) % stories.length), BEAT);
    return () => clearInterval(id);
  }, [run]);
  return n;
}

/**
 * A spot on the photo with a glass note floating above it, on a hairline
 * long enough to lift the note into the dark floor above the lit one.
 */
function Pin({
  at,
  line,
  delay,
  className,
  children,
}: {
  at: [number, number];
  line: number;
  delay: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("absolute", className)} style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      <span
        className="absolute -top-1 -left-1 size-2 animate-fade-up rounded-full bg-white shadow-[0_0_0_4px_rgb(255_255_255/0.2)]"
        style={{ animationDelay: `${delay}ms` }}
      />
      <span className="absolute -top-1 -left-1 size-2 animate-ping rounded-full bg-white/60 [animation-duration:2.4s]" />
      <span
        className="absolute bottom-2 -left-px w-px origin-bottom animate-grow-y bg-gradient-to-t from-white/80 to-white/15"
        style={{ height: line, animationDelay: `${delay + 150}ms` }}
      />
      <div className="absolute left-0 w-max -translate-x-1/2" style={{ bottom: line + 6 }}>
        <div className="animate-fade-up [animation-duration:0.7s]" style={{ animationDelay: `${delay + 380}ms` }}>
          <div className="animate-bob" style={{ animationDelay: `${-delay * 3}ms` }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function Note({ agent, doing }: { agent: string; doing: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-black/45 py-1 pr-3.5 pl-1 text-[12.5px] text-white ring-1 ring-white/15 backdrop-blur-md ring-inset">
      <AgentAvatar name={agent} size="sm" className="rounded-full" />
      <span className="font-medium">{agent}</span>
      <span className="h-3 w-px bg-white/20" />
      <Loader2 className="size-3 animate-spin text-white/70" />
      <span className="text-white/85">{doing}</span>
    </div>
  );
}

function StoryCard({ n, run }: { n: number; run: boolean }) {
  const s = stories[n]!;
  return (
    <div className="relative h-[400px] w-[300px] overflow-hidden rounded-[24px] bg-black/30 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/20 xl:h-[430px] xl:w-[316px]">
      {stories.map((st, i) => (
        <Photo
          key={st.photo}
          name={st.photo}
          sizes="320px"
          position={st.position}
          alt=""
          className={cn("animate-drift transition-opacity duration-1000", i === n ? "opacity-100" : "opacity-0")}
        />
      ))}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/0 via-35% to-black/75" />

      {/* stories progress */}
      <div className="absolute inset-x-4 top-4 flex gap-1.5">
        {stories.map((st, i) => (
          <span key={st.photo} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
            {i < n || (i === n && !run) ? (
              <span className="block h-full w-full rounded-full bg-white" />
            ) : i === n ? (
              <span
                key={n}
                className="block h-full w-full origin-left animate-bar rounded-full bg-white [animation-duration:4.5s] [animation-timing-function:linear]"
              />
            ) : null}
          </span>
        ))}
      </div>

      <div className="absolute inset-x-4 top-8 flex items-center justify-between text-white">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 py-0.5 pr-2.5 pl-0.5 text-[11.5px] font-medium ring-1 ring-white/15 backdrop-blur-md ring-inset">
          <AgentAvatar key={s.agent} name={s.agent} size="xs" className="animate-pop rounded-full" />
          {s.agent}
        </span>
        <span key={s.machine} className="animate-rise text-[17px] font-medium tracking-[-0.02em]">
          {s.machine}
        </span>
      </div>

      <div key={n} className="absolute inset-x-5 bottom-5 text-white">
        <span className="inline-flex animate-rise items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] ring-1 ring-white/20 backdrop-blur-md ring-inset">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-[#5fd08a]" />
          {s.status}
        </span>
        <p className="mt-3 animate-rise font-display text-[34px] leading-none font-semibold tracking-[-0.04em] [animation-delay:80ms]">
          {s.line}
        </p>
        <p className="mt-1 animate-rise font-serif text-[36px] leading-none text-white/90 italic [animation-delay:160ms]">
          {s.accent}
        </p>
      </div>
    </div>
  );
}

export function HeroV5() {
  const [ref, visible] = useVisible<HTMLElement>();
  const reduced = useReducedMotion();
  const run = visible && !reduced;
  const n = useStory(run);

  return (
    <section
      ref={ref}
      className="relative isolate h-[100svh] max-h-[1000px] min-h-[640px] overflow-hidden bg-[#141a1e] [container-type:size]"
    >
      {/* the photo */}
      <div className={STAGE}>
        <Photo name="officeDusk" eager sizes="(max-aspect-ratio: 4/3) 134vh, 100vw" className="animate-drift" />
      </div>

      {/* grade + shade, so the type and the floating bits read */}
      <div aria-hidden className="absolute inset-0 bg-[#1d2a2c]/25 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/55 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 via-45% to-transparent" />
      <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-black/55 via-black/10 via-50% to-transparent sm:block" />

      {/* who is working at the empty desks */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className={STAGE}>
          {/* only where the gap between the type and the card is tall and wide enough for it */}
          <Pin at={[60, 53]} line={110} delay={900} className="hidden [@media(min-height:820px)]:lg:block">
            <Note agent="Nova" doing="Running 214 tests" />
          </Pin>
        </div>
      </div>

      <div className="relative mx-auto flex h-full max-w-[1400px] items-end px-5 pt-24 pb-7 sm:px-8 sm:pb-10 lg:px-12">
        <div className="grid w-full items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-[720px]">
            <div className="animate-fade-up [animation-duration:0.9s]">
              <h1 className="font-display text-[46px] leading-[0.95] font-medium tracking-[-0.045em] text-balance text-white sm:text-[68px] xl:text-[80px]">
                The office empties.
                <br />
                <span className="text-white/60">The work goes on.</span>
              </h1>
            </div>
            <div className="animate-fade-up [animation-delay:160ms] [animation-duration:0.9s]">
              <p className="mt-6 max-w-[480px] text-[16px] leading-[1.6] text-pretty text-white/80 sm:text-[17px]">
                Cyborg is one workspace for your people, their AI agents and every computer you own. Agents keep working after
                everyone logs off, with permissions you control.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href={site.earlyAccess}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-white pr-1.5 pl-5 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
                >
                  Get early access
                  <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
                <Link
                  href={site.contact}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] font-medium text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white"
                >
                  Talk to a human
                </Link>
              </div>
            </div>

            <dl className="mt-12 hidden animate-fade-up grid-cols-[auto_auto] justify-start gap-x-12 [animation-delay:320ms] [animation-duration:0.9s] sm:grid">
              <div>
                <dt className="max-w-[170px] text-[12px] leading-[1.35] text-white/55">Agents keep working on every computer you connect</dt>
                <dd className="mt-1.5 inline-flex items-center gap-2 text-[20px] font-medium tracking-[-0.02em] text-white">
                  Laptops to GPUs <Monitor className="size-4 text-white/70" />
                </dd>
              </div>
              <div>
                <dt className="max-w-[170px] text-[12px] leading-[1.35] text-white/55">Anything risky waits for a yes from</dt>
                <dd className="mt-1.5 inline-flex items-center gap-2 text-[20px] font-medium tracking-[-0.02em] text-white">
                  A person <ShieldCheck className="size-4 text-white/70" />
                </dd>
              </div>
            </dl>
          </div>

          {/* floating on the right */}
          <div aria-hidden className="hidden animate-fade-up flex-col items-end gap-3 [animation-delay:450ms] [animation-duration:1s] lg:flex">
            <div className="animate-bob [animation-delay:-2s]">
              <div className="flex items-center gap-2.5 rounded-2xl bg-white/12 py-2 pr-4 pl-2 ring-1 ring-white/20 backdrop-blur-md ring-inset">
                <span className="flex -space-x-1.5">
                  <HumanAvatar name="Ana" size="sm" className="ring-2 ring-black/20" />
                  <AgentAvatar name="Nova" size="sm" className="rounded-full ring-2 ring-black/20" />
                  <HumanAvatar name="Theo" size="sm" className="ring-2 ring-black/20" />
                  <AgentAvatar name="Iris" size="sm" className="rounded-full ring-2 ring-black/20" />
                </span>
                <span className="max-w-[190px] text-[11.5px] leading-[1.3] text-white/80">
                  6 people and 38 agents, working as one team
                </span>
              </div>
            </div>
            <div className="animate-bob">
              <StoryCard n={n} run={run} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
