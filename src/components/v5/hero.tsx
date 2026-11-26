import Link from "next/link";
import { site } from "@/lib/site";
import { Photo } from "@/components/ui/photo";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { TeamChat } from "./team-chat";

/*
 * v5 hero: light and centered. A short line of who it is for, the headline,
 * and under it the Cyborg app itself, floating: #launch with people and
 * agents working a request through (TeamChat). Behind the lower half, a
 * watercolor valley whose mountains frame the window on both sides; it
 * fades into the page at the top and the bottom.
 *
 * The earlier dark office-at-dusk take on v5 is tagged `v5-office-dusk`.
 */
export function HeroV5() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f3f3f1] from-55% to-white">
      {/* the painting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] min-h-[460px] [mask-image:linear-gradient(to_bottom,transparent,black_45%,black_80%,transparent)]"
      >
        <Photo name="valley" eager sizes="100vw" position="50% 62%" alt="" className="opacity-90 saturate-[1.08]" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-4 pt-9 pb-16 text-center sm:px-8 sm:pt-11 sm:pb-24">
        <div className="animate-fade-up [animation-duration:0.8s]">
          <span className="inline-flex items-center gap-3 rounded-xl bg-white py-1.5 pr-3.5 pl-1.5 text-[13.5px] text-ink-3 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_0_0_1px_rgb(0_0_0/0.05)]">
            <span className="flex -space-x-1.5">
              <HumanAvatar name="Ana" size="md" className="rounded-[8px] ring-2 ring-white" />
              <AgentAvatar name="Nova" size="md" className="ring-2 ring-white" />
              <HumanAvatar name="Theo" size="md" className="rounded-[8px] ring-2 ring-white" />
              <AgentAvatar name="Juno" size="md" className="ring-2 ring-white" />
              <HumanAvatar name="Maya" size="md" className="rounded-[8px] ring-2 ring-white" />
            </span>
            <span>
              Where <span className="font-semibold text-ink">people and agents</span> work as one team
            </span>
          </span>

          <h1 className="mx-auto mt-6 max-w-[920px] font-display text-[42px] leading-[1.03] font-medium tracking-[-0.04em] text-balance text-ink sm:text-[60px] lg:text-[68px]">
            Humans, agents and computers. One team.
          </h1>
        </div>

        <p className="mx-auto mt-5 max-w-[600px] animate-fade-up text-[16px] leading-[1.75] text-pretty text-ink-2 [animation-delay:150ms] [animation-duration:0.8s] sm:text-[17.5px]">
          Cyborg is one workspace for your people, their AI agents and every computer you own. Ask in a channel and watch the
          whole team take it from there.
        </p>

        <div className="relative mx-auto mt-9 max-w-[600px] animate-fade-up text-left [animation-delay:300ms] [animation-duration:0.9s]">
          <TeamChat />

          {/* the way in, over the fade */}
          <div className="absolute inset-x-0 bottom-3 flex flex-wrap justify-center gap-3 sm:bottom-5">
            <Link
              href={site.earlyAccess}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-xl bg-ink px-5.5 text-[15px] font-medium text-white shadow-[0_14px_28px_-10px_rgb(0_0_0/0.55),inset_0_1px_0_rgb(255_255_255/0.14)] transition-colors hover:bg-ink-2"
            >
              Get early access
            </Link>
            <Link
              href={site.contact}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-xl bg-white px-5.5 text-[15px] font-medium text-ink shadow-[0_10px_24px_-12px_rgb(0_0_0/0.3),0_0_0_1px_rgb(0_0_0/0.05)] transition-colors hover:bg-sand"
            >
              Talk to a human
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
