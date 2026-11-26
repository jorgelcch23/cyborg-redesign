"use client";

import { FileText } from "lucide-react";
import { cn } from "@/lib/cn";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { LogoMark } from "@/components/site/logo";
import { At, Chip, MiniButton, Msg, Win, who } from "../ui";
import { useStep } from "../use-step";

/* ------------------------------------------------------------------ */
/* Bring your own agents: a loose orbit of the agents a team runs       */
/* ------------------------------------------------------------------ */

const orbit: { icon: BrandName; x: string; y: string; d: string; size: number }[] = [
  { icon: "claude", x: "22%", y: "24%", d: "0s", size: 54 },
  { icon: "codex", x: "70%", y: "17%", d: "-1.4s", size: 50 },
  { icon: "gemini", x: "84%", y: "52%", d: "-3s", size: 46 },
  { icon: "cursor", x: "68%", y: "82%", d: "-2.2s", size: 50 },
  { icon: "copilot", x: "28%", y: "80%", d: "-4.1s", size: 46 },
  { icon: "opencode", x: "13%", y: "53%", d: "-0.7s", size: 42 },
];

export function AgentOrbit() {
  return (
    <div aria-hidden className="absolute inset-0">
      <span className="absolute top-1/2 left-1/2 grid size-[74px] -translate-1/2 place-items-center rounded-full bg-white text-ink shadow-chip">
        <LogoMark className="h-8" />
      </span>
      {orbit.map((o) => (
        <span key={o.icon} className="absolute -translate-1/2" style={{ left: o.x, top: o.y }}>
          <span
            className="grid animate-bob place-items-center rounded-full bg-white shadow-chip motion-reduce:animate-none"
            style={{ width: o.size, height: o.size, animationDelay: o.d }}
          >
            <BrandIcon name={o.icon} size={Math.round(o.size * 0.46)} />
          </span>
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Autonomy: the same agent at three settings                           */
/* ------------------------------------------------------------------ */

const levels = ["Basic", "Assisted", "Autonomous"] as const;

export function AutonomyAsk() {
  const [ref, step] = useStep(3, 3200);
  return (
    <div ref={ref} className="absolute inset-x-5 top-1/2 -translate-y-1/2 sm:inset-x-6">
      <div className="mx-auto max-w-[300px]">
        <div role="presentation" className="mx-auto mb-2.5 flex w-fit gap-0.5 rounded-full bg-white/70 p-0.5 text-[11.5px] shadow-[0_0_0_1px_rgb(0_0_0/0.06)] backdrop-blur">
          {levels.map((l, i) => (
            <span
              key={l}
              className={cn(
                "rounded-full px-2.5 py-1 transition-colors duration-300",
                i === step ? "bg-[#141414] text-white" : "text-ink-3",
              )}
            >
              {l}
            </span>
          ))}
        </div>
        <Win dots={false} className="min-h-[124px]">
          <div key={step} className="animate-fade-up">
            {step === 0 ? (
              <div className="space-y-2.5">
                <Msg who={who.ana} time="9:12 am">
                  <At>Iris</At> what changed in the export job?
                </Msg>
                <Msg who={who.iris} time="9:12 am">
                  Two commits since Monday. The batch size went from 500 to 5,000.
                </Msg>
              </div>
            ) : step === 1 ? (
              <Msg who={who.iris} time="10:40 am">
                Three tickets mention slow exports this week. Want me to dig in?
                <span className="mt-2 flex gap-1.5">
                  <MiniButton>Yes, dig in</MiniButton>
                  <MiniButton kind="soft">Not now</MiniButton>
                </span>
              </Msg>
            ) : (
              <Msg who={who.iris} time="11:05 am">
                Found it: the batch size change. Fix is up and tests are green.
                <span className="mt-2 flex">
                  <Chip>
                    <BrandIcon name="github" size={11} />
                    <span className="text-cobalt">#518</span> Restore export batch size
                  </Chip>
                </span>
              </Msg>
            )}
          </div>
        </Win>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Memory: a correction becomes a standing order                        */
/* ------------------------------------------------------------------ */

export function MemoryNote() {
  return (
    <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 sm:inset-x-6">
      <Win dots={false} title={<span className="text-ink"># support</span>} className="relative z-10 mx-auto max-w-[300px]">
        <div className="space-y-2.5">
          <Msg who={who.ana} time="Tue 4:02 pm">
            <At>Iris</At> we never refund annual plans after 30 days.
          </Msg>
          <Msg who={who.iris} time="Tue 4:02 pm">
            Got it. Saved as a standing order.
          </Msg>
        </div>
      </Win>
      <div className="relative z-20 mx-auto -mt-3 w-[86%] max-w-[260px] translate-x-6 rounded-[8px] bg-white p-2.5 shadow-win">
        <p className="flex items-center gap-1.5 font-mono text-[10.5px] text-ink-3">
          <FileText className="size-3" /> memory/billing.md
          <span className="ml-auto text-[#1f9d55]">+1</span>
        </p>
        <p className="mt-1.5 rounded-[4px] bg-[#eefaf2] px-1.5 py-1 font-mono text-[10.5px] leading-[1.45] text-[#17663a]">
          + Annual plans: no refunds after 30 days.
        </p>
      </div>
    </div>
  );
}
