import Link from "next/link";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { HeroPins } from "./hero-pins";

/*
 * Full-screen hero: one photo of a real desk at night, the type on the dark
 * side of it, and notes pinned to the computers in the shot showing what the
 * agents are doing on them while their people sleep.
 *
 * The photo is laid out like object-fit: cover, but on an element of its own
 * (STAGE), so the pins can be placed in % of the photo and stay on the same
 * monitor however the frame crops it. The frame is a size container, so the
 * stage can work that out in CSS alone.
 *
 * The previous hero (the Mac mini with the rising feed) now lives further
 * down the page in LiveSection; the whole v1 before this change is tagged
 * `v1-hero-feed` in git.
 */
const STAGE =
  "absolute top-[45%] left-[55%] aspect-[3/2] w-[max(100cqw,150cqh)] -translate-x-[55%] -translate-y-[45%]";

export function Hero() {
  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="hero-frame relative isolate h-[calc(100svh-7rem)] max-h-[940px] min-h-[620px] overflow-hidden rounded-[28px] bg-[#16130f] [container-type:size]">
        {/* the photo */}
        <div className="hero-parallax absolute inset-0">
          <div className={STAGE}>
            <Photo
              name="nightDesk"
              eager
              sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
              alt="A desk at night: two monitors full of code, a laptop and an empty chair"
              className="animate-drift"
            />
          </div>
        </div>

        {/* shade, so the type reads over the photo */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 via-50% to-black/10 sm:from-black/75 sm:via-black/15" />
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/25 via-45% to-transparent sm:block" />

        {/* what the agents are doing on the computers in the shot */}
        <div className="hero-parallax pointer-events-none absolute inset-0">
          <div className={STAGE}>
            <HeroPins />
          </div>
        </div>

        <div className="relative flex h-full flex-col justify-end">
          <div className="hero-lift mx-auto w-full max-w-[1240px] px-5 pb-7 sm:px-8 sm:pb-12 lg:px-14 lg:pb-14">
            <div className="max-w-[600px] animate-fade-up [animation-duration:0.9s]">
              <Link
                href={site.blog}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-7 items-center gap-2 rounded-full bg-white/10 pr-3 pl-1 text-[13px] font-medium text-white ring-1 ring-white/20 backdrop-blur-md transition-colors ring-inset hover:bg-white/15"
              >
                <span className="inline-flex h-5 items-center rounded-full bg-white px-2 text-xs text-ink">New</span>
                Computers join the team
                <span aria-hidden className="text-white/60 transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>

              <h1 className="mt-6 font-serif text-[42px] leading-[0.98] font-normal tracking-[-0.03em] text-balance text-white sm:text-[64px] lg:text-[68px] xl:text-[84px]">
                Humans, agents and computers.
                <span className="block text-white/55">One team.</span>
              </h1>
            </div>

            <div className="max-w-[600px] animate-fade-up [animation-delay:180ms] [animation-duration:0.9s]">
              <p className="mt-5 max-w-[460px] text-base leading-[1.6] tracking-[-0.01em] text-pretty text-white/80 sm:text-[17px]">
                Cyborg puts your people, their AI agents and every computer you own in one workspace. The work keeps going
                after everyone logs off, with permissions you control.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <ButtonLink href={site.earlyAccess} variant="secondary" className="ring-0 sm:h-12 sm:px-5 sm:text-base">
                  Get early access
                </ButtonLink>
                <ButtonLink
                  href={site.contact}
                  variant="ghost"
                  className="bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-md ring-inset hover:bg-white/15 sm:h-12 sm:px-5 sm:text-base"
                >
                  Talk to a human
                </ButtonLink>
              </div>
              <p className="mt-5 hidden text-[13px] text-white/60 sm:block">
                Works with Claude Code, Codex and 40+ agents.{" "}
                <Link href="/pricing" className="text-white/85 underline decoration-white/30 underline-offset-2 hover:text-white">
                  $20 per person, unlimited agents.
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
