import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Canvas } from "./canvas";
import type { PlanV2 } from "./plans";
import { PillLink } from "./ui";

/** The painted top of a plan: name, blurb and price in white. */
export function PlanFace({ plan, className, variant = 0 }: { plan: PlanV2; className?: string; variant?: number }) {
  return (
    <Canvas tone={plan.tone} variant={variant} className={cn("flex min-h-[236px] flex-col p-5 text-white", className)}>
      {/* a soft shade top and bottom keeps white type readable on any wash */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.16),transparent_38%,transparent_55%,rgb(0_0_0/0.22))]" />
      <h3 className="font-serif text-[30px] leading-none tracking-[-0.015em]">{plan.name}</h3>
      <p className="mt-3 max-w-[230px] text-[14px] leading-[1.45] text-white/90">{plan.blurb}</p>
      <div className="mt-auto pt-8">
        <p className="flex items-baseline gap-2">
          <span className="font-serif text-[40px] leading-none tracking-[-0.02em]">{plan.price}</span>
          {plan.unit ? <span className="text-[13px] text-white/85">{plan.unit}</span> : null}
        </p>
        <p className="mt-1.5 text-[13px] text-white/80">{plan.note}</p>
      </div>
    </Canvas>
  );
}

export function PlanCard({ plan, variant }: { plan: PlanV2; variant?: number }) {
  return (
    <article className="flex flex-col">
      <PlanFace plan={plan} variant={variant} />
      <PillLink href={plan.cta.href} kind="outline" arrow={false} className="mt-3 w-full">
        {plan.cta.label}
      </PillLink>
      <ul className="mt-6 space-y-2.5 px-1">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-[14px] leading-[1.45] text-ink-2">
            <Check aria-hidden className="mt-[3px] size-3.5 shrink-0 text-ink-4" strokeWidth={2} />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}
