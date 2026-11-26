"use client";

import type { ReactNode } from "react";
import { BrandIcon } from "@/components/ui/brand";
import { Avatar, type Person } from "@/components/ui/people";
import { LogoMark } from "@/components/site/logo";
import { At, Win, who } from "../ui";
import { useStep } from "../use-step";

type Line = { who: Person; time: string; text: ReactNode; from: "slack" | "cyborg" };

const thread: Line[] = [
  { who: who.owen, from: "slack", time: "10:02 am", text: <><At>Iris</At> can you answer the two billing tickets from this morning?</> },
  {
    who: who.iris,
    from: "cyborg",
    time: "10:03 am",
    text: "Both answered and linked here. One asked about adding seats mid-month, so I pointed them at prorated billing.",
  },
  { who: who.maya, from: "slack", time: "10:05 am", text: "perfect, thanks 🙏" },
];

function Row({ l, origin }: { l: Line; origin?: boolean }) {
  return (
    <div className="flex animate-fade-up gap-2.5">
      <span className="relative mt-px shrink-0">
        <Avatar person={l.who} size="md" />
        {origin ? (
          <span className="absolute -right-1 -bottom-1 grid size-3.5 place-items-center rounded-full bg-white ring-1 ring-black/8">
            {l.from === "slack" ? <BrandIcon name="slack" size={8} /> : <LogoMark className="h-[7px] text-ink" />}
          </span>
        ) : null}
      </span>
      <div className="min-w-0">
        <p className="text-[12.5px] leading-4">
          <span className="font-medium text-ink">{l.who.name}</span> <span className="text-[11px] text-ink-4">{l.time}</span>
        </p>
        <p className="mt-0.5 text-[12.5px] leading-[1.45] text-ink-2">{l.text}</p>
      </div>
    </div>
  );
}

/** The same channel, open in Slack and in Cyborg, kept in sync. */
export function SlackFigure() {
  const [ref, step] = useStep(thread.length + 1, (s) => (s === thread.length ? 3600 : 1700));
  const shown = thread.slice(0, Math.max(1, Math.min(step + 1, thread.length)));

  return (
    <div ref={ref} className="flex flex-col gap-3 p-4 sm:block sm:h-full sm:p-0">
      <Win
        title={
          <>
            <BrandIcon name="slack" size={12} /> Slack
          </>
        }
        className="sm:absolute sm:top-[6%] sm:left-[5%] sm:w-[57%]"
        bodyClassName="p-0"
      >
        <p className="border-b border-hair px-3.5 py-2 text-[12.5px] font-medium text-ink"># support</p>
        <div className="flex min-h-[190px] flex-col gap-3 p-3.5">
          {shown.map((l, i) => (
            <Row key={i} l={l} />
          ))}
        </div>
      </Win>

      <Win
        title={
          <>
            <LogoMark className="h-[11px] text-ink" /> Cyborg
          </>
        }
        className="sm:absolute sm:right-[5%] sm:bottom-[6%] sm:w-[57%]"
        bodyClassName="p-0"
      >
        <p className="border-b border-hair px-3.5 py-2 text-[12.5px] font-medium text-ink"># support</p>
        <div className="flex min-h-[170px] flex-col justify-end gap-3 p-3.5">
          {shown.map((l, i) => (
            <Row key={i} l={l} origin />
          ))}
        </div>
      </Win>
    </div>
  );
}
