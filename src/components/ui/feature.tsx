import type { ReactNode } from "react";
import { IconChip, type Tone } from "./tag";

export function FeatureList({ children }: { children: ReactNode }) {
  return <ul className="mt-9 space-y-6">{children}</ul>;
}

export function FeatureItem({
  icon,
  tone = "neutral",
  title,
  children,
}: {
  icon: ReactNode;
  tone?: Tone;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <li data-reveal className="flex gap-3.5">
      <IconChip tone={tone} className="mt-px">
        {icon}
      </IconChip>
      <div>
        <h3 className="text-[15px] leading-6 font-medium tracking-[-0.01em] text-ink">{title}</h3>
        <p className="mt-0.5 max-w-[400px] text-[15px] leading-6 text-pretty text-ink-2">{children}</p>
      </div>
    </li>
  );
}

/** Three-column notes below a wide figure. */
export function NoteGrid({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
      {items.map((it) => (
        <div key={it.title} data-reveal>
          <h3 className="text-[15px] font-medium tracking-[-0.01em] text-ink">{it.title}</h3>
          <p className="mt-1.5 text-[15px] leading-6 text-pretty text-ink-2">{it.body}</p>
        </div>
      ))}
    </div>
  );
}
