import Link from "next/link";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { HeroMachine } from "@/components/mockups/hero-machine";
import type { PhotoName } from "@/components/ui/photo";

/**
 * `fit` (v7): the feed's cards stop a little past the middle of the photo, with no fade.
 * `strip` (v7): the team's computers sit under the photo as one strip instead of the deck.
 * `photo` (v7): the machine photo behind the feed.
 * `rise` (v7): no strip; the feed's cards come up from under the photo instead.
 */
export function Hero({
  fit = false,
  strip = false,
  rise = false,
  price = true,
  photo,
}: {
  fit?: boolean;
  strip?: boolean;
  rise?: boolean;
  price?: boolean;
  photo?: PhotoName;
}) {
  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="mx-auto max-w-[1240px] rounded-[28px] bg-oat px-5 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-14">
          <div className="flex flex-col justify-between gap-10">
            <div className="animate-fade-up [animation-duration:0.8s]">
              <Link
                href={site.blog}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-7 items-center gap-2 rounded-full bg-white/80 pr-3 pl-1 text-[13px] font-medium text-ink-2 ring-1 ring-ink/8 transition-colors ring-inset hover:text-ink"
              >
                <span className="inline-flex h-5 items-center rounded-full bg-ink px-2 text-xs text-white">New</span>
                Computers join the team
                <span aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>

              <h1 className="mt-7 font-serif text-[46px] leading-[0.98] font-normal tracking-[-0.03em] text-balance text-ink sm:text-[64px] lg:text-[72px] xl:text-[78px]">
                Humans, agents and computers.
                <span className="block text-ink-3">One team.</span>
              </h1>
            </div>

            <div className="animate-fade-up [animation-delay:180ms] [animation-duration:0.8s]">
              <p className="max-w-[440px] text-[17px] leading-7 tracking-[-0.01em] text-pretty text-ink-2">
                Cyborg puts your people, their AI agents and every computer you own in one workspace. Personal laptops,
                machines that run 24/7, cloud agents, all with permissions you control.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <ButtonLink href={site.earlyAccess} size="lg">
                  Get early access
                </ButtonLink>
                <ButtonLink href={site.contact} variant="secondary" size="lg">
                  Talk to a human
                </ButtonLink>
              </div>
              <p className="mt-5 text-[13px] text-ink-3">
                Works with Claude Code, Codex and 40+ agents.
                {/* v7 keeps prices off the home page for now */}
                {price ? (
                  <>
                    {" "}
                    <Link href="/pricing" className="text-ink-2 underline decoration-ink-4 underline-offset-2 hover:text-ink">
                      $20 per person, unlimited agents.
                    </Link>
                  </>
                ) : null}
              </p>
            </div>
          </div>

          <HeroMachine fit={fit} strip={strip} rise={rise} photo={photo} />
        </div>
      </div>
    </section>
  );
}
