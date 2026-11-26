"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ArrowRight, Check, Eye, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { useReducedMotion, useVisible } from "@/lib/use-in-view";
import { Cutout } from "@/components/ui/cutout";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { BrandIcon, type BrandName } from "@/components/ui/brand";

/*
 * v6 hero: white, the type on the left, and the Cyborg itself on the right,
 * a head that is half human and half machine, floating. Around it, the
 * instrument panel of a lab: a dial ring with a sweeping arc, frame corners
 * with readouts, a scan line that passes over the head only (it is masked by
 * the head's own image), and two tags on a hairline, one per half: Ana on
 * the human side and Nova on the machine side, their status moving on
 * together (Nova opens a fix, Ana approves it). The head drifts against the
 * pointer a little, for depth.
 */

const HEAD = "/cutouts/cyborgHead-669.webp";

/** One beat of the story the two tags tell together. */
const beats: { nova: string; novaDone: boolean; ana: string; anaState: "idle" | "look" | "ok" }[] = [
  { nova: "Reading 6 h of pod events", novaDone: false, ana: "Asked Nova to look at the gateway", anaState: "idle" },
  { nova: "Patching registry.ts", novaDone: false, ana: "Asked Nova to look at the gateway", anaState: "idle" },
  { nova: "Running 214 tests", novaDone: false, ana: "Asked Nova to look at the gateway", anaState: "idle" },
  { nova: "Opened #874 for review", novaDone: true, ana: "Reviewing #874", anaState: "look" },
  { nova: "Opened #874 for review", novaDone: true, ana: "Approved #874", anaState: "ok" },
  { nova: "Merged. Watching it for an hour", novaDone: true, ana: "Approved #874", anaState: "ok" },
];

const works: BrandName[] = ["claude", "codex", "cursor", "gemini"];

function useBeat(ms: number, run: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setN((x) => (x + 1) % beats.length), ms);
    return () => clearInterval(id);
  }, [ms, run]);
  return n;
}

/** A dot on the head with a hairline out to a small card, to its left or right. */
function Tag({ at, side, delay, children }: { at: [number, number]; side: "left" | "right"; delay: number; children: ReactNode }) {
  return (
    <div className="absolute" style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      <span
        className="absolute -top-[4px] -left-[4px] size-2 animate-fade-up rounded-full bg-cobalt shadow-[0_0_0_4px_rgb(37_99_235/0.15)]"
        style={{ animationDelay: `${delay}ms` }}
      />
      <span className="absolute -top-[4px] -left-[4px] size-2 animate-ping rounded-full bg-cobalt/50 [animation-duration:2.6s]" />
      <span
        className={cn(
          "absolute top-0 h-px w-16 animate-[grow-x_0.7s_cubic-bezier(0.16,1,0.3,1)_both] bg-gradient-to-r",
          side === "left" ? "right-1 origin-right from-ink/10 to-ink/45" : "left-1 origin-left from-ink/45 to-ink/10",
        )}
        style={{ animationDelay: `${delay + 150}ms` }}
      />
      <div
        className={cn("absolute top-0 w-[214px] -translate-y-1/2", side === "left" ? "right-[72px]" : "left-[72px]")}
      >
        <div className="animate-fade-up [animation-duration:0.7s]" style={{ animationDelay: `${delay + 400}ms` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function TagCard({ kind, children }: { kind: "Human" | "Agent"; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-white/90 p-2.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.35),0_0_0_1px_rgb(0_0_0/0.06)] backdrop-blur-md">
      <p className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.16em] text-ink-4 uppercase">
        {kind}
        <span className={cn("size-1.5 rounded-full", kind === "Agent" ? "animate-pulse-dot bg-cobalt" : "bg-[#2f9a58]")} />
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

/** Only the top two: the bottom of the frame is where the neck fades out, and the corner copy sits there. */
const corners = ["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r"];

export function HeroV6() {
  const section = useRef<HTMLElement>(null);
  const [ref, visible] = useVisible<HTMLDivElement>();
  const reduced = useReducedMotion();
  const n = useBeat(2300, visible && !reduced);
  const b = beats[reduced ? 4 : n]!;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const el = section.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section ref={section} onPointerMove={onMove} className="relative isolate overflow-hidden bg-white [--mx:0] [--my:0]">
      {/* a faint lab grid behind the head */}
      <div
        aria-hidden
        className="absolute inset-0 bg-dots opacity-70 [mask-image:radial-gradient(ellipse_45%_60%_at_70%_45%,black,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-[1240px] px-5 sm:px-8 lg:h-[calc(100svh-72px)] lg:max-h-[920px] lg:min-h-[640px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* the type */}
        <div className="relative z-10 order-2 flex flex-col justify-center pt-4 pb-16 lg:order-1 lg:py-0">
          <p className="animate-fade-up font-mono text-[11px] tracking-[0.18em] text-ink-4 uppercase [animation-duration:0.8s]">
            <span className="text-cobalt">●</span> Humans · Agents · Computers
          </p>
          <h1 className="mt-5 animate-fade-up font-display text-[46px] leading-[1.02] font-medium tracking-[-0.045em] text-ink [animation-delay:80ms] [animation-duration:0.8s] sm:text-[60px] xl:text-[68px]">
            <span className="bg-gradient-to-r from-ink-5 via-ink-4 to-ink-2 bg-clip-text text-transparent">Half human.</span>
            <br />
            Half agent.
            <br />
            One team.
          </h1>
          <p className="mt-6 max-w-[400px] animate-fade-up text-[15.5px] leading-[1.65] text-pretty text-ink-3 [animation-delay:160ms] [animation-duration:0.8s]">
            Cyborg is one workspace for your people, their AI agents and every computer you own. The work keeps going after
            everyone logs off, with permissions you control.
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap items-end gap-x-9 gap-y-6 [animation-delay:240ms] [animation-duration:0.8s]">
            <Link
              href={site.earlyAccess}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-[15px] font-medium text-white shadow-[0_22px_34px_-14px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.14)] transition-colors hover:bg-ink-2"
            >
              Get early access
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <div>
              <p className="text-[11.5px] font-medium text-ink-3">Works with</p>
              <div className="mt-2 flex gap-1.5">
                {works.map((w) => (
                  <span
                    key={w}
                    className="grid size-8 place-items-center rounded-lg bg-white shadow-[0_10px_20px_-10px_rgb(0_0_0/0.35),0_0_0_1px_rgb(0_0_0/0.06)]"
                  >
                    <BrandIcon name={w} size={16} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* the cyborg */}
        <div ref={ref} className="relative order-1 flex items-center justify-center pt-10 lg:order-2 lg:justify-start lg:pt-0 lg:pl-[6%]">
          <figure
            className="relative aspect-[669/1065] h-[min(52svh,440px)] transition-transform duration-500 ease-out lg:h-[min(78svh,720px)]"
            style={{ transform: "translate3d(calc(var(--mx) * -14px), calc(var(--my) * -10px), 0)" }}
          >
            {/* dial ring, behind */}
            <div aria-hidden className="absolute top-[40%] left-1/2 aspect-square w-[175%] -translate-x-1/2 -translate-y-1/2 text-ink">
              <svg
                viewBox="-100 -100 200 200"
                className="size-full overflow-visible transition-transform duration-700 ease-out"
                style={{ transform: "translate3d(calc(var(--mx) * 24px), calc(var(--my) * 18px), 0)" }}
              >
                <circle r="98" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.25" />
                <circle r="70" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="0.25" strokeDasharray="0.8 1.6" />
                <g className="origin-center animate-[spin_120s_linear_infinite]">
                  {Array.from({ length: 120 }, (_, i) => {
                    const a = (i * 3 * Math.PI) / 180;
                    const long = i % 10 === 0;
                    const r1 = 94;
                    const r2 = long ? 88 : 91.5;
                    return (
                      <line
                        key={i}
                        x1={(Math.cos(a) * r1).toFixed(2)}
                        y1={(Math.sin(a) * r1).toFixed(2)}
                        x2={(Math.cos(a) * r2).toFixed(2)}
                        y2={(Math.sin(a) * r2).toFixed(2)}
                        stroke="currentColor"
                        strokeOpacity={long ? 0.22 : 0.1}
                        strokeWidth={long ? 0.35 : 0.25}
                      />
                    );
                  })}
                </g>
                <g className="origin-center animate-[spin_16s_linear_infinite]">
                  <path d="M 96 0 A 96 96 0 0 1 73.54 61.71" fill="none" stroke="var(--color-cobalt)" strokeOpacity="0.7" strokeWidth="0.6" strokeLinecap="round" />
                  <circle cx="73.54" cy="61.71" r="1.1" fill="var(--color-cobalt)" />
                </g>
              </svg>
            </div>

            {/* frame corners and readouts */}
            <div aria-hidden className="pointer-events-none absolute -inset-x-[12%] -inset-y-[3%] font-mono text-[9.5px] tracking-[0.16em] text-ink-4 uppercase">
              {corners.map((c) => (
                <span key={c} className={cn("absolute size-5 border-ink/25", c)} />
              ))}
              <span className="absolute top-0 left-8 -translate-y-1/2 bg-white px-1">CYB-01 · Head</span>
              <span className="absolute top-0 right-8 inline-flex -translate-y-1/2 items-center gap-1.5 bg-white px-1">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-cobalt" /> Live
              </span>
            </div>

            {/* the head */}
            <div className="relative size-full animate-bob">
              <Cutout
                name="cyborgHead"
                eager
                sizes="(min-width: 1024px) 460px, 300px"
                alt="A head split down the middle: one half a human face, the other half a white machine"
                className="size-full select-none"
              />
              {/* a scan line that only shows on the head itself */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-multiply motion-reduce:hidden"
                style={{ maskImage: `url(${HEAD})`, maskSize: "100% 100%", WebkitMaskImage: `url(${HEAD})`, WebkitMaskSize: "100% 100%" }}
              >
                <div className="absolute inset-x-0 h-0 animate-scan">
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-cobalt/15" />
                  <div className="absolute inset-x-0 top-0 h-px bg-cobalt/70 shadow-[0_0_16px_3px_rgb(37_99_235/0.35)]" />
                </div>
              </div>
            </div>

            {/* one tag per half */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
              <Tag at={[27, 13]} side="left" delay={900}>
                <TagCard kind="Human">
                  <div className="flex items-center gap-2">
                    <HumanAvatar name="Ana" size="sm" />
                    <span className="text-[12.5px] font-semibold text-ink">Ana</span>
                    <span className="text-[11px] text-ink-4">Product lead</span>
                  </div>
                  <p key={b.ana} className="mt-1.5 flex animate-rise items-center gap-1.5 text-[11.5px] text-ink-2">
                    {b.anaState === "ok" ? (
                      <Check className="size-3 text-green" strokeWidth={2.5} />
                    ) : b.anaState === "look" ? (
                      <Eye className="size-3 text-ink-3" />
                    ) : (
                      <span className="size-1.5 rounded-full bg-ink-5" />
                    )}
                    <span className="truncate">{b.ana}</span>
                  </p>
                </TagCard>
              </Tag>
              <Tag at={[80, 62]} side="right" delay={1500}>
                <TagCard kind="Agent">
                  <div className="flex items-center gap-2">
                    <AgentAvatar name="Nova" size="sm" />
                    <span className="text-[12.5px] font-semibold text-ink">Nova</span>
                    <span className="truncate text-[11px] text-ink-4">on Mac-mini-2</span>
                  </div>
                  <p key={b.nova} className="mt-1.5 flex animate-rise items-center gap-1.5 text-[11.5px] text-ink-2">
                    {b.novaDone ? (
                      <Check className="size-3 text-green" strokeWidth={2.5} />
                    ) : (
                      <Loader2 className="size-3 animate-spin text-cobalt" />
                    )}
                    <span className="truncate">{b.nova}</span>
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-1">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={cn(
                          "h-[3px] rounded-full transition-colors duration-500",
                          i <= Math.min(n, 3) || reduced ? (b.novaDone ? "bg-green-data" : "bg-cobalt") : "bg-sand-3",
                        )}
                      />
                    ))}
                  </div>
                </TagCard>
              </Tag>
            </div>
          </figure>
        </div>

        {/* bottom corners */}
        <div className="pointer-events-none absolute bottom-8 left-8 hidden items-center gap-2.5 font-mono text-[10px] tracking-[0.16em] text-ink-4 uppercase lg:flex">
          <span className="relative h-7 w-[18px] rounded-full border border-ink/25">
            <span className="absolute top-1.5 left-1/2 h-1.5 w-0.5 animate-scroll-dot rounded-full bg-ink/45" />
          </span>
          Scroll
        </div>
        <div className="absolute right-8 bottom-8 hidden text-right xl:block">
          <p className="text-[17px] leading-snug tracking-[-0.01em] text-ink">
            <span className="text-ink-4">Your agents never</span>
            <br />
            clock out.
          </p>
          <Link
            href="#live"
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-sand-2 px-4 text-[13.5px] font-medium text-ink transition-colors hover:bg-sand-3"
          >
            See it live <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
