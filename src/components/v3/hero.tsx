import { BookOpenText } from "lucide-react";
import { site } from "@/lib/site";
import { SessionsCard, WorkspaceCard } from "./dashboard";
import { Mesh } from "./mesh";
import { Reveal } from "./reveal";
import { TeamMapCard } from "./team-map";
import { Btn, FloatCard, Title, Wrap } from "./ui";

export function HeroV3() {
  return (
    <>
      <section className="pt-12 pb-12 text-center sm:pt-16 sm:pb-16">
        <Wrap>
          <p className="text-[14px] text-ink-3">Early access · Unlimited agents on every seat</p>
          <Title as="h1" size="xl" className="mx-auto mt-5 max-w-[880px]">
            Humans, agents and computers. One team.
          </Title>
          <p className="mx-auto mt-6 max-w-[520px] text-[16px] leading-[1.6] text-pretty text-ink-3 sm:text-[17px]">
            One workspace for your people, their AI agents and every computer you own. Laptops, machines that run 24/7 and cloud
            agents, with permissions you control.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Btn href={site.earlyAccess}>Get early access</Btn>
            <Btn href={site.docs} kind="outline" icon={<BookOpenText strokeWidth={1.7} />}>
              Read the docs
            </Btn>
          </div>
        </Wrap>
      </section>

      <section aria-label="Cyborg at a glance">
        <Wrap>
          <Mesh palette="band" topo={{ w: 1240, h: 620, seed: 7 }} className="rounded-[22px] sm:rounded-[28px]">
            <div className="grid grid-cols-1 items-start gap-4 p-4 sm:gap-5 sm:p-8 md:grid-cols-2 md:p-6 lg:p-8 xl:grid-cols-3 xl:gap-6 xl:px-12 xl:py-14">
              <Reveal>
                <FloatCard>
                  <SessionsCard />
                </FloatCard>
              </Reveal>
              <Reveal delay={120} className="md:row-span-2 xl:row-span-1">
                <FloatCard>
                  <WorkspaceCard />
                </FloatCard>
              </Reveal>
              <Reveal delay={240}>
                <FloatCard>
                  <TeamMapCard />
                </FloatCard>
              </Reveal>
            </div>
          </Mesh>
        </Wrap>
      </section>
    </>
  );
}
