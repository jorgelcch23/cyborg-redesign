"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CalendarClock, ChartColumn, CircleCheck, Download, FileText, GitMerge, LayoutTemplate, Monitor } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { Photo } from "@/components/ui/photo";
import {
  AppCanvas,
  ChannelHeader,
  ChannelRow,
  Composer,
  DayDivider,
  Face,
  Mention,
  Message,
  PersonRow,
  Ref,
  Scaled,
  SideSection,
  Sidebar,
  Typing,
  sectionIcons,
} from "./app-ui";

/*
 * v7's product shot: #launch in the real app, light theme, at the app's own
 * sizes. The thread plays one message at a time while it is on screen,
 * holds, fades and starts over. Content is illustrative; machine names
 * match the Computers section.
 */

type Msg = { who: string; agent?: boolean; time: string; body: ReactNode; extra?: ReactNode };

/*
 * Every agent turn ends in a piece of real work, not a reply: a plan split
 * across computers, a test run, a merged PR, a chart, a doc and a deployed
 * page. The humans only ask and approve.
 */
const messages: Msg[] = [
  {
    who: "Ana",
    time: "9:02 AM",
    body: (
      <>
        Launch is Thursday. <Mention>@Iris</Mention> get us ready.
      </>
    ),
  },
  {
    who: "Iris",
    agent: true,
    time: "9:03 AM",
    body: "On it. Split four ways, each on its own computer:",
    extra: (
      <Plan
        rows={[
          { who: "Apex", task: "Ship offline sync", computer: "Mac-mini-2" },
          { who: "Rhys", task: "Full E2E pass, iOS and web", computer: "Mac Ultra" },
          { who: "Owen", task: "Beta numbers for the post", computer: "NVIDIA DGX" },
          { who: "Juno", task: "Launch post and landing page", computer: "Mac-mini-1" },
        ]}
      />
    ),
  },
  {
    who: "Rhys",
    agent: true,
    time: "9:48 AM",
    body: (
      <>
        E2E is green. Caught a sync race on iOS and pushed the fix to <Ref>#812</Ref>.
      </>
    ),
    extra: (
      <Attachment icon={<CircleCheck className="size-[18px] text-[#3daa7c]" strokeWidth={2} />} tint="bg-[#3daa7c]/10">
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block font-semibold">212 passed · 0 failed</span>
          <span className="block text-[12px] text-[#6b7280]">iOS 18 · Safari · Chrome · 8m 04s on Mac Ultra</span>
        </span>
      </Attachment>
    ),
  },
  {
    who: "Apex",
    agent: true,
    time: "10:05 AM",
    body: "Merged. Offline sync is live on staging.",
    extra: (
      <Attachment icon={<GitMerge className="size-[18px] text-[#7c3aed]" strokeWidth={2} />} tint="bg-[#7c3aed]/10">
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block font-semibold">#812 feat: offline sync</span>
          <span className="block font-mono text-[12px] text-[#6b7280]">
            <span className="text-[#3daa7c]">+1,204</span> <span className="text-[#dc2626]">−318</span> · 4/4 checks
          </span>
        </span>
        <span className="ml-4 rounded-full bg-[#7c3aed]/12 px-2 py-px text-[12px] font-semibold text-[#6d28d9]">Merged</span>
      </Attachment>
    ),
  },
  {
    who: "Owen",
    agent: true,
    time: "10:21 AM",
    body: "Beta numbers for the post: teams on offline mode are up 38% in eight weeks.",
    extra: <Chart />,
  },
  {
    who: "Juno",
    agent: true,
    time: "11:02 AM",
    body: (
      <>
        Launch post and landing page are ready for a read, <Mention>@Ana</Mention>.
      </>
    ),
    extra: (
      <div className="flex flex-wrap gap-2">
        <Attachment icon={<FileText className="size-[18px] text-[#3364dd]" strokeWidth={1.8} />} tint="bg-[#3364dd]/10">
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block font-semibold">Launch post — draft 3</span>
            <span className="block text-[12px] text-[#6b7280]">Doc · 2 min read</span>
          </span>
          <Download className="ml-4 size-4 text-[#9ca3af]" strokeWidth={1.8} />
        </Attachment>
        <Attachment icon={<LayoutTemplate className="size-[18px] text-[#ea580c]" strokeWidth={1.8} />} tint="bg-[#ea580c]/10">
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block font-semibold">Landing page — offline mode</span>
            <span className="block text-[12px] text-[#6b7280]">Preview deployed · 4 sections</span>
          </span>
        </Attachment>
      </div>
    ),
  },
  { who: "Ana", time: "11:10 AM", body: "Both look great. Ship them Thursday at 10." },
  {
    who: "Juno",
    agent: true,
    time: "11:10 AM",
    body: "Scheduled. Post, landing page and the beta email go out together.",
    extra: (
      <Attachment icon={<CalendarClock className="size-[18px] text-[#3364dd]" strokeWidth={1.8} />} tint="bg-[#3364dd]/10">
        <span className="font-semibold">Thursday · 10:00 AM</span>
        <span className="text-[12px] text-[#6b7280]">3 items</span>
      </Attachment>
    ),
  },
];

const HOLD_MS = 4000;

function Attachment({ icon, tint, children }: { icon: ReactNode; tint: string; children: ReactNode }) {
  return (
    <div className="mt-1.5 inline-flex items-center gap-2.5 rounded-[10px] border border-[#e5e7eb] bg-white py-2 pr-3.5 pl-2 text-[14px]">
      <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg", tint)}>{icon}</span>
      {children}
    </div>
  );
}

/** Iris's split: who does what, and on which computer. */
function Plan({ rows }: { rows: { who: string; task: string; computer: string }[] }) {
  return (
    <div className="mt-1.5 w-[460px] rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-1.5 text-[14px]">
      {rows.map((r) => (
        <div key={r.who} className="flex h-8 items-center gap-2.5">
          <Face name={r.who} size={20} />
          <span className="min-w-0 flex-1 truncate">
            <span className="font-semibold">{r.who}</span> <span className="text-[#6b7280]">· {r.task}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6b7280]">
            <Monitor className="size-3.5" strokeWidth={1.8} />
            {r.computer}
          </span>
        </div>
      ))}
    </div>
  );
}

/* weekly active teams on offline mode through the beta */
const WEEKS = [42, 45, 44, 49, 51, 53, 55, 58];

function Chart() {
  const max = Math.max(...WEEKS);
  return (
    <div className="mt-1.5 inline-flex items-end gap-5 rounded-[10px] border border-[#e5e7eb] bg-white px-3.5 py-3 text-[14px]">
      <span className="leading-tight">
        <span className="flex items-center gap-1.5 text-[12px] text-[#6b7280]">
          <ChartColumn className="size-3.5" strokeWidth={1.8} /> Weekly active teams
        </span>
        <span className="mt-1 block text-[22px] font-semibold tracking-[-0.01em]">58</span>
        <span className="text-[12px] font-semibold text-[#3daa7c]">+38% since beta</span>
      </span>
      <span className="flex h-[64px] items-end gap-[5px]" aria-hidden>
        {WEEKS.map((w, i) => (
          <span
            key={i}
            className={cn("w-[14px] rounded-[3px]", i === WEEKS.length - 1 ? "bg-[#3364dd]" : "bg-[#3364dd]/30")}
            style={{ height: `${(w / max) * 100}%` }}
          />
        ))}
      </span>
    </div>
  );
}

/** `play` comes from the frame around it: an observer inside a zoomed box never hears about scrolling. */
export function ChannelScene({ play }: { play: boolean }) {
  const inView = play;
  const reduced = useReducedMotion();
  const [step, setStep] = useState(1);
  const [fading, setFading] = useState(false);
  const [loop, setLoop] = useState(0);
  const shown = reduced ? messages.length : step;

  useEffect(() => {
    if (!inView || reduced) return;
    let id: ReturnType<typeof setTimeout>;
    if (fading) {
      id = setTimeout(() => {
        setStep(1);
        setLoop((n) => n + 1);
        setFading(false);
      }, 500);
    } else if (step < messages.length) {
      id = setTimeout(() => setStep((s) => s + 1), step === 1 ? 700 : 1300);
    } else {
      id = setTimeout(() => setFading(true), HOLD_MS);
    }
    return () => clearTimeout(id);
  }, [inView, step, reduced, fading]);

  const typing = messages[shown % messages.length]!.who;

  return (
    <div className="size-full">
      <AppCanvas>
        <Sidebar workspace="Northwind">
          <SideSection icon={sectionIcons.channels} label="Channels">
            <ChannelRow name="general" />
            <ChannelRow name="launch" active />
            <ChannelRow name="eng" />
            <ChannelRow name="deployments" unread="12" />
          </SideSection>
          <SideSection icon={sectionIcons.agents} label="Agents">
            <PersonRow name="Iris" busy />
            <PersonRow name="Apex" busy />
            <PersonRow name="Juno" busy />
            <PersonRow name="Rhys" busy />
            <PersonRow name="Owen" />
          </SideSection>
          <SideSection icon={sectionIcons.humans} label="Humans">
            <PersonRow name="Ana" />
            <PersonRow name="Theo" />
            <PersonRow name="Maya" you />
          </SideSection>
        </Sidebar>

        <section className="flex min-w-0 flex-1 flex-col" aria-label="#launch channel">
          <ChannelHeader name="launch" topic="Thursday launch: offline mode and the launch post" members={6} />
          <div className="relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden pb-1">
            <div className={cn("transition-opacity duration-500 motion-reduce:transition-none", fading && "opacity-0")}>
              <DayDivider label="Today" />
              <ol key={loop} className="space-y-[14px]">
                {messages.slice(0, shown).map((m, i) => (
                  <li key={i} className="animate-rise">
                    <Message who={m.who} agent={m.agent} time={m.time}>
                      {m.body}
                      {m.extra ? <div>{m.extra}</div> : null}
                    </Message>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-2">
              <Typing who={typing} />
            </div>
          </div>
          <Composer placeholder="Message #launch" />
        </section>
      </AppCanvas>
    </div>
  );
}

/** The product on the warm desk photo, as on v1, with the real app inside the browser frame. */
export function ProductShotV7() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px 0px -10% 0px" });
  return (
    <section aria-label="The Cyborg workspace" className="px-2 sm:px-3">
      <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#2a2420]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Photo name="warmDesk" alt="" sizes="480px" className="scale-125 opacity-90 blur-2xl saturate-[1.15]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/35" />
        </div>

        <div className="px-3 pt-10 pb-0 sm:px-10 sm:pt-14 sm:pb-10 lg:px-16">
          <div data-reveal className="mx-auto max-w-[620px] text-center">
            <h2 className="font-serif text-[30px] leading-[1.06] tracking-[-0.02em] text-balance text-white sm:text-[40px]">
              One channel. Humans, agents and the machines they run on.
            </h2>
            <p className="mx-auto mt-4 max-w-[470px] text-[15px] leading-6 text-pretty text-white/75 sm:text-base">
              Ask in a thread and an agent picks it up on the right computer. Everyone sees the work, nobody ferries it
              between tools.
            </p>
          </div>
          {/*
           * Phones get the whole app, as on v1: the frame keeps a wide width,
           * sits in from the left and runs off the right and bottom edges like
           * a cropped screenshot, so the rail, sidebar and chat all show. The
           * 430px box is shorter than the frame, so the panel cuts it through
           * the composer.
           */}
          <div
            ref={ref}
            data-reveal
            className="mt-9 ml-6 h-[430px] w-[600px] sm:mx-auto sm:mt-11 sm:h-auto sm:w-auto sm:max-w-[1040px]"
          >
            {/* the app on its own in a glassy bezel: no browser bar, no address */}
            <div className="rounded-[18px] bg-white/15 p-1.5 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/30 ring-inset backdrop-blur-sm">
              <div className="overflow-hidden rounded-xl ring-1 ring-black/5">
                <Scaled width={1240} height={740} min={0.55}>
                  <ChannelScene play={inView} />
                </Scaled>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
