"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Download, FileText, GitMerge } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import { BrowserChrome } from "@/components/ui/frame";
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

const messages: Msg[] = [
  { who: "Ana", time: "9:02 AM", body: "Launch is Thursday. What is still open?" },
  {
    who: "Iris",
    agent: true,
    time: "9:03 AM",
    body: (
      <ul className="list-disc space-y-px pl-6 marker:text-[#111827]">
        <li>
          <b className="font-semibold">Offline sync:</b> <Ref>#812</Ref> is in review, 2 of 4 checks green.
        </li>
        <li>
          <b className="font-semibold">Launch post:</b> Juno is on draft 3.
        </li>
      </ul>
    ),
    extra: <Replies who={["Ana", "Theo"]} count={3} time="9:20 AM" />,
  },
  {
    who: "Apex",
    agent: true,
    time: "9:04 AM",
    body: (
      <>
        Tests pass on Mac-mini-2. Merging <Ref>#812</Ref> once <Mention>@Theo</Mention> approves.
      </>
    ),
  },
  { who: "Theo", time: "9:06 AM", body: "Approved. Ship it." },
  {
    who: "Apex",
    agent: true,
    time: "9:06 AM",
    body: "Merged. Offline sync is live on staging.",
    extra: (
      <Attachment icon={<GitMerge className="size-4 text-[#7c3aed]" strokeWidth={2} />}>
        <span className="font-semibold">#812 feat: offline sync</span>
        <span className="rounded-full bg-[#7c3aed]/12 px-2 py-px text-[12px] font-semibold text-[#6d28d9]">Merged</span>
      </Attachment>
    ),
  },
  {
    who: "Juno",
    agent: true,
    time: "9:07 AM",
    body: (
      <>
        Launch post is ready for a read, <Mention>@Ana</Mention>.
      </>
    ),
    extra: (
      <Attachment icon={<FileText className="size-[18px] text-[#3364dd]" strokeWidth={1.8} />} tall>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block font-semibold">Launch post — draft 3</span>
          <span className="block text-[12px] text-[#6b7280]">Doc · 2 min read</span>
        </span>
        <Download className="ml-6 size-4 text-[#9ca3af]" strokeWidth={1.8} />
      </Attachment>
    ),
  },
  {
    who: "Ana",
    time: "9:12 AM",
    body: (
      <>
        Read it, looks great. Publish at 10, <Mention>@Juno</Mention>.
      </>
    ),
  },
  {
    who: "Juno",
    agent: true,
    time: "9:12 AM",
    body: (
      <>
        Scheduled for 10:00 AM. I&apos;ll share the link in <Ref>#general</Ref>.
      </>
    ),
  },
];

const HOLD_MS = 4000;

function Replies({ who, count, time }: { who: string[]; count: number; time: string }) {
  return (
    <span className="mt-1 -ml-2 inline-flex items-center gap-2 rounded-lg px-2 py-1 text-[13px]">
      <span className="flex -space-x-1">
        {who.map((w) => (
          <Face key={w} name={w} size={20} className="rounded-full ring-2 ring-white" />
        ))}
      </span>
      <span className="font-medium text-[#3364dd]">{count} replies</span>
      <span className="text-[11px] text-[#9ca3af]">· {time}</span>
    </span>
  );
}

function Attachment({ icon, children, tall }: { icon: ReactNode; children: ReactNode; tall?: boolean }) {
  return (
    <div
      className={cn(
        "mt-1.5 inline-flex items-center gap-2.5 rounded-[10px] border border-[#e5e7eb] bg-white px-3 text-[14px]",
        tall ? "py-2.5" : "py-1.5",
      )}
    >
      <span className={cn("grid shrink-0 place-items-center", tall && "size-9 rounded-lg bg-[#3364dd]/10")}>{icon}</span>
      {children}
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
            <PersonRow name="Iris" />
            <PersonRow name="Apex" busy />
            <PersonRow name="Juno" busy />
            <PersonRow name="Nova" hint="Say hi" />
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
            <BrowserChrome url="app.cyborg7.com" className="border-white/20 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)]">
              <Scaled width={1240} height={740} min={0.55}>
                <ChannelScene play={inView} />
              </Scaled>
            </BrowserChrome>
          </div>
        </div>
      </div>
    </section>
  );
}
