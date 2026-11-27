"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, CircleDot, Ellipsis, Maximize2, Monitor, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useInView, useReducedMotion } from "@/lib/use-in-view";
import {
  AppCanvas,
  ChannelRow,
  Composer,
  Face,
  Mention,
  Message,
  PersonRow,
  Scaled,
  SideSection,
  Sidebar,
  Typing,
  sectionIcons,
} from "./app-ui";

/*
 * v7, "Give an agent a task": a DM with Atlas in the real app. Seb hands it
 * a job, Atlas plans it and starts four sessions on the computers with room
 * ("Sent to" rows, as in the app), the panel on the right follows one of
 * them (Nova on the DGX) as it works, each session reports back ("Reply
 * from"), and Atlas answers once with everything merged. One step clock
 * drives it all while it is on screen; it holds, fades and starts over.
 * Reduced motion shows the finished conversation.
 */

/** How long each step holds before the next one, in ms. The last is the hold before the loop. */
const STEPS = [900, 1200, 900, 450, 450, 450, 800, 800, 800, 800, 800, 800, 900, 900, 900, 1100, 5200];
const END = STEPS.length - 1;

/** The step each moment arrives on. */
const AT = { thinking: 1, plan: 2, panel: 6, typing: 15, final: 16 } as const;

const parts = [
  {
    agent: "Apex",
    title: "Audit services 1 to 4",
    machine: "Mac-mini-2",
    ask: "Apex, gateway, users, orders and cart against the new auth spec.",
    reply: "All 4 are clean. Notes are in the session.",
    sent: 3,
    done: 9,
  },
  {
    agent: "Nova",
    title: "Audit services 5 to 9",
    machine: "NVIDIA DGX",
    ask: "Nova, billing, search, ledger, files and notifications.",
    reply: "2 need a fix: billing and notifications.",
    sent: 4,
    done: 13,
  },
  {
    agent: "Rhys",
    title: "Auth and sessions",
    machine: "Mac Ultra",
    ask: "Rhys, the auth service itself and where sessions are stored.",
    reply: "Clean. Token lifetimes match the new spec.",
    sent: 5,
    done: 11,
  },
  {
    agent: "Quinn",
    title: "End-to-end sign-in",
    machine: "Ana's MacBook Pro",
    ask: "Quinn, run every sign-in flow end to end on staging.",
    reply: "Search drops the session on refresh. 1 fix.",
    sent: 6,
    done: 14,
  },
];

/** What Nova finds, line by line, in the session panel. */
const findings: { at: number; service: string; note: string; bad?: boolean }[] = [
  { at: 7, service: "billing", note: "the refresh path skips the expiry check", bad: true },
  { at: 8, service: "search", note: "clean" },
  { at: 10, service: "ledger", note: "clean" },
  { at: 10, service: "files", note: "clean" },
  { at: 12, service: "notifications", note: "still accepts the old session cookie", bad: true },
];

function time(step: number) {
  // 2:14 PM at the ask, a minute every couple of steps
  const m = 14 + Math.floor(step / 2);
  return `2:${String(m).padStart(2, "0")} PM`;
}

/* bits ---------------------------------------------------------------- */

function Pill({ done }: { done: boolean }) {
  return done ? (
    <span className="inline-flex items-center rounded-full bg-[#3daa7c]/15 px-2 py-0.5 text-[12px] font-bold text-[#065f46]">Done</span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3364dd]/15 px-2 py-0.5 text-[12px] font-bold text-[#111827]">
      <span className="size-1.5 animate-pulse rounded-full bg-[#3364dd]" />
      Working
    </span>
  );
}

function Worked({ steps, secs }: { steps: number; secs: string }) {
  return (
    <span className="my-1 inline-flex items-center gap-1.5 rounded-md border border-[#e5e7eb] px-2 py-[3px] text-[13px] text-[#6b7280]">
      <ChevronRight className="size-3.5" strokeWidth={2} />
      <Check className="size-3.5 text-[#3daa7c]" strokeWidth={2.4} />
      Worked {steps} steps · {secs}
    </span>
  );
}

/** A face in a ring the color of its session's status, as the app draws session avatars. */
function SessionFace({ name, done }: { name: string; done: boolean }) {
  return (
    <span className={cn("rounded-full p-[1.5px] transition-colors duration-500", done ? "bg-[#3daa7c]" : "bg-[#3b82f6]")}>
      <Face name={name} size={18} className="rounded-full ring-[1.5px] ring-white" />
    </span>
  );
}

function SessionRow({
  label,
  agent,
  title,
  text,
  done,
  tail,
  stamp,
  className,
}: {
  label: string;
  agent: string;
  title: string;
  text: string;
  done: boolean;
  tail: ReactNode;
  stamp: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-[34px] animate-rise items-center gap-2.5 rounded-lg border border-[#e5e7eb] bg-[#fbfbfb] px-2.5 text-[13px]",
        className,
      )}
    >
      <span className="w-[68px] shrink-0 text-[#6b7280]">{label}</span>
      <SessionFace name={agent} done={done} />
      <span className="max-w-[190px] shrink-0 truncate font-semibold">{title}</span>
      <span className="shrink-0 rounded border border-[#e5e7eb] bg-white px-1.5 text-[11px] leading-[17px] text-[#6b7280]">Session</span>
      <span className="min-w-0 flex-1 truncate text-[#6b7280]">{text}</span>
      <span className="shrink-0">{tail}</span>
      <span className="w-[54px] shrink-0 text-right text-[12px] text-[#9ca3af]">{stamp}</span>
      <ArrowUpRight className="size-3.5 shrink-0 text-[#9ca3af]" strokeWidth={2} />
    </div>
  );
}

/* the scene ----------------------------------------------------------- */

/** `play` comes from the frame around it: an observer inside a zoomed box never hears about scrolling. */
export function DelegateScene({ play }: { play: boolean }) {
  const inView = play;
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [loop, setLoop] = useState(0);
  const [fading, setFading] = useState(false);
  const t = reduced ? END : step;
  const at = (k: number) => t >= k;

  useEffect(() => {
    if (!inView || reduced) return;
    let id: ReturnType<typeof setTimeout>;
    if (fading) {
      id = setTimeout(() => {
        setStep(0);
        setLoop((n) => n + 1);
        setFading(false);
      }, 500);
    } else if (step < END) {
      id = setTimeout(() => setStep((s) => s + 1), STEPS[step]);
    } else {
      id = setTimeout(() => setFading(true), STEPS[END]);
    }
    return () => clearTimeout(id);
  }, [inView, reduced, step, fading]);

  const started = parts.filter((p) => at(p.sent));
  const running = started.filter((p) => !at(p.done)).length;
  const novaDone = at(parts[1]!.done);
  const atlasBusy = at(AT.thinking) && !at(AT.final);

  return (
    <div className="size-full">
      <AppCanvas me="Seb">
        <Sidebar workspace="Northwind" width={236}>
          <SideSection icon={sectionIcons.channels} label="Channels">
            <ChannelRow name="general" />
            <ChannelRow name="eng" />
            <ChannelRow name="launch" />
          </SideSection>
          <SideSection icon={sectionIcons.agents} label="Agents">
            <PersonRow name="Atlas" busy={atlasBusy} />
            {parts.map((p) => (
              <PersonRow key={p.agent} name={p.agent} busy={at(p.sent) && !at(p.done)} />
            ))}
          </SideSection>
          <SideSection icon={sectionIcons.sessions} label="Your sessions">
            <PersonRow name="Juno" hint="1d" />
            <PersonRow
              name="Atlas"
              active
              tag={
                running ? (
                  <span key={running} className="ml-auto animate-pop rounded-full bg-[#3daa7c]/15 px-2 text-[11px] leading-[18px] font-semibold text-[#065f46]">
                    {running} running
                  </span>
                ) : undefined
              }
            />
          </SideSection>
        </Sidebar>

        {/* the DM with Atlas */}
        <section className="flex min-w-0 flex-1 flex-col" aria-label="Conversation with Atlas">
          <header className="flex h-[52px] shrink-0 items-center gap-2.5 border-b border-[#eeeff1] px-[15px]">
            <Face name="Atlas" size={24} />
            <span className="text-[18px] font-bold">Atlas</span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6b7280]">
              <span className={cn("size-2 rounded-full", atlasBusy ? "animate-pulse bg-[#3daa7c]" : "bg-[#9ca3af]")} />
              {atlasBusy ? "Active" : "Idle"}
            </span>
            <span className="rounded-full bg-black/5 px-2.5 py-0.5 text-[12px] text-[#6b7280]">Claude Opus 4.8</span>
            <div className="ml-auto flex items-center gap-3.5 text-[13px] text-[#6b7280]">
              <span className="inline-flex items-center gap-1.5">
                <Monitor className="size-3.5" strokeWidth={1.8} /> Mac Ultra
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3364dd]/12 px-2.5 py-0.5 text-[12px] font-semibold text-[#3364dd]">
                <CircleDot className="size-3" strokeWidth={2.4} /> Work · {started.length}
              </span>
              <Ellipsis className="size-4" strokeWidth={1.8} />
            </div>
          </header>

          <div className="relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden pb-1">
            <div key={loop} className={cn("space-y-[14px] transition-opacity duration-500", fading && "opacity-0")}>
              <Message who="Seb" time={time(0)}>
                <Mention>@Atlas</Mention> audit all 14 services before the auth migration. I need it before Friday&apos;s cutover.
              </Message>

              {at(AT.plan) ? (
                <Message who="Atlas" agent time={time(2)} className="animate-rise">
                  <Worked steps={3} secs="2.4s" />
                  <p>Too big for one session. I split it four ways and started each part on a computer with room:</p>
                  <div className="mt-2 space-y-1.5 pr-1">
                    {started.map((p) => (
                      <div key={p.agent} className="space-y-1.5">
                        <SessionRow
                          label="Sent to"
                          agent={p.agent}
                          title={p.title}
                          text={`${p.ask} · ${p.machine}`}
                          done={at(p.done)}
                          tail={at(p.done) ? <span className="text-[12px] text-[#6b7280]">Replied</span> : <Pill done={false} />}
                          stamp={time(p.sent)}
                        />
                        {at(p.done) ? (
                          <SessionRow
                            label="Reply from"
                            agent={p.agent}
                            title={p.title}
                            text={p.reply}
                            done
                            tail={<Pill done />}
                            stamp={time(p.done)}
                            className="ml-6"
                          />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </Message>
              ) : null}

              {at(AT.final) ? (
                <Message who="Atlas" agent time={time(AT.final)} className="animate-rise">
                  <p>
                    All 14 services are checked. 3 need a fix before the cutover: <b className="font-semibold">billing</b>,{" "}
                    <b className="font-semibold">notifications</b> and <b className="font-semibold">search</b>. I filed CYBORG-513 with
                    what each one needs, <Mention>@Seb</Mention>.
                  </p>
                  <div className="mt-1.5 inline-flex items-center gap-3 rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-2 text-[14px]">
                    <span className="font-mono text-[12px] text-[#6b7280]">CYBORG-513</span>
                    <span className="font-semibold">Fix 3 services before the auth migration</span>
                    <span className="rounded-full bg-[#e8ab5a]/15 px-2 py-px text-[12px] font-bold text-[#92400e]">High</span>
                  </div>
                </Message>
              ) : null}
            </div>
            <div className="mt-2 h-6">
              {at(AT.thinking) && !at(AT.plan) ? <Typing who="Atlas" verb="is thinking" /> : null}
              {at(AT.typing) && !at(AT.final) ? <Typing who="Atlas" /> : null}
            </div>
          </div>
          <Composer placeholder="Message Atlas" />
        </section>

        {/* the session panel: Nova on the DGX, opened from its row */}
        <div
          className={cn(
            "shrink-0 overflow-hidden border-l border-[#e5e7eb] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            at(AT.panel) ? "w-[380px]" : "w-0 border-l-0",
          )}
        >
          <aside aria-label="Nova's session" className="flex h-full w-[380px] flex-col bg-white shadow-xl">
            <div className="flex h-[52px] shrink-0 items-center gap-2.5 border-b border-[#eeeff1] px-4">
              <span className="inline-flex items-center gap-1 text-[13px] text-[#6b7280]">
                <ArrowLeft className="size-3.5" strokeWidth={2} /> Work
              </span>
              <Face name="Nova" size={22} />
              <span className="text-[15px] font-semibold">Nova</span>
              <Pill done={novaDone} />
              <span className="ml-auto flex items-center gap-3 text-[#6b7280]">
                <Maximize2 className="size-3.5" strokeWidth={2} />
                <X className="size-4" strokeWidth={2} />
              </span>
            </div>
            <p className="flex items-center gap-1.5 border-b border-[#eeeff1] px-4 py-2 text-[12.5px] text-[#6b7280]">
              <Monitor className="size-3.5" strokeWidth={1.8} /> NVIDIA DGX · Talking with Atlas
            </p>
            <div className="flex min-h-0 flex-1 flex-col justify-end space-y-[14px] overflow-hidden py-3">
              <Message who="Atlas" agent time={time(4)}>
                Audit billing, search, ledger, files and notifications against the new auth spec. Report back here.
              </Message>
              {at(findings[0]!.at) ? (
                <Message who="Nova" agent time={time(7)} className="animate-rise">
                  <Worked steps={novaDone ? 9 : 4} secs={novaDone ? "1m 52s" : "38s"} />
                  <ul className="space-y-0.5 text-[14px]">
                    {findings
                      .filter((x) => at(x.at))
                      .map((x) => (
                        <li key={x.service} className="flex animate-rise items-start gap-2">
                          <span className={cn("mt-[7px] size-1.5 shrink-0 rounded-full", x.bad ? "bg-[#e01e5a]" : "bg-[#3daa7c]")} />
                          <span>
                            <b className="font-semibold">{x.service}</b> <span className="text-[#6b7280]">· {x.note}</span>
                          </span>
                        </li>
                      ))}
                  </ul>
                  {novaDone ? <p className="mt-1.5 animate-rise">Sent the results to Atlas. 2 of 5 need a fix.</p> : null}
                </Message>
              ) : null}
              <div className="h-6">{at(findings[0]!.at) && !novaDone ? <Typing who="Nova" verb="is working" /> : null}</div>
            </div>
          </aside>
        </div>
      </AppCanvas>
    </div>
  );
}

/**
 * Phones get the whole app, as in the product shot up top: the frame keeps a
 * wide width, starts at the left gutter and runs off the right edge of the
 * screen like a cropped screenshot, so the rail, sidebar and DM all show.
 */
export function DelegateShot() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "0px 0px -10% 0px" });
  return (
    <div ref={ref} className="w-[640px] overflow-hidden rounded-[18px] border border-[#e5e7eb] bg-white p-1.5 shadow-frame sm:w-auto">
      <div className="overflow-hidden rounded-xl border border-[#eeeff1]">
        <Scaled width={1440} height={760} min={0.55}>
          <DelegateScene play={inView} />
        </Scaled>
      </div>
    </div>
  );
}
