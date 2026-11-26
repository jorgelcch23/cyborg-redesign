import { CalendarClock, SquareKanban } from "lucide-react";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { AgentAvatar, HumanAvatar } from "@/components/ui/people";
import { Win } from "../ui";

type Card = { title: string; id: string; src: BrandName; agent?: string; human?: string; done?: boolean };

const columns: { name: string; cards: Card[] }[] = [
  {
    name: "To do",
    cards: [
      { title: "Rotate API keys", id: "NW-231", src: "linear", agent: "Apex" },
      { title: "Q3 churn report", id: "NW-228", src: "jira", human: "Maya", agent: "Quinn" },
    ],
  },
  {
    name: "In progress",
    cards: [
      { title: "Offline sync", id: "NW-212", src: "github", human: "Theo", agent: "Apex" },
      { title: "Launch post, draft 3", id: "NW-219", src: "clickup", agent: "Juno" },
    ],
  },
  {
    name: "Done",
    cards: [{ title: "Billing tickets", id: "NW-207", src: "linear", agent: "Iris", done: true }],
  },
];

export function WorkspaceFigure() {
  return (
    <div className="flex flex-col gap-3 p-4 sm:block sm:h-full sm:p-0">
      <Win
        title={
          <>
            <SquareKanban className="size-3" /> Tasks
          </>
        }
        className="sm:absolute sm:top-[7%] sm:left-[5%] sm:w-[74%]"
        bodyClassName="grid grid-cols-3 gap-2 p-2"
      >
        {columns.map((c) => (
          <div key={c.name} className="min-w-0 rounded-[8px] bg-fog p-1.5">
            <p className="px-1 pb-1.5 text-[11px] font-medium text-ink-3">
              {c.name} <span className="text-ink-4">{c.cards.length}</span>
            </p>
            <ul className="space-y-1.5">
              {c.cards.map((k) => (
                <li key={k.id} className="rounded-[6px] bg-white p-2 shadow-[0_0_0_1px_rgb(0_0_0/0.05)]">
                  <p className={k.done ? "truncate text-[11.5px] text-ink-4 line-through" : "truncate text-[11.5px] text-ink"}>{k.title}</p>
                  <p className="mt-1.5 flex items-center gap-1 text-[10px] text-ink-4">
                    <BrandIcon name={k.src} size={10} />
                    {k.id}
                    <span className="ml-auto flex -space-x-1">
                      {k.human ? <HumanAvatar name={k.human} size="xs" className="ring-2 ring-white" /> : null}
                      {k.agent ? <AgentAvatar name={k.agent} size="xs" className="ring-2 ring-white" /> : null}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Win>

      <Win dots={false} className="sm:absolute sm:top-[46%] sm:right-[4%] sm:w-[42%]" bodyClassName="p-3">
        <p className="flex items-center gap-1.5 text-[11px] text-ink-3">
          <CalendarClock className="size-3" /> Every weekday · 7:00 am
          <span aria-hidden className="ml-auto inline-flex h-3.5 w-6 items-center rounded-full bg-[#1f9d55] p-0.5">
            <span className="ml-auto size-2.5 rounded-full bg-white" />
          </span>
        </p>
        <p className="mt-2 flex items-center gap-2 text-[12.5px] leading-[1.4] text-ink">
          <AgentAvatar name="Nova" size="sm" />
          Nova triages the overnight tickets
        </p>
      </Win>

      <Win dark dots={false} className="sm:absolute sm:bottom-[6%] sm:left-[12%] sm:w-[56%]" bodyClassName="px-3.5 py-3 font-mono text-[11px] leading-[1.75]">
        <p className="truncate text-[#e9e7e3]">
          <span className="text-white/35">$ </span>cyborg task create &quot;Rotate API keys&quot; --assign apex
        </p>
        <p className="truncate text-[#7ccf9a]">✓ NW-231 created, synced to Linear, assigned to Apex</p>
      </Win>
    </div>
  );
}
