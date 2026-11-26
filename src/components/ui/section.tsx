import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Tag, type Tone } from "./tag";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1000px] px-4 sm:px-6", className)}>{children}</div>;
}

export function Section({
  id,
  children,
  className,
  tinted,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-28",
        tinted && "border-y border-line/70 bg-sand",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * Two-tone heading: first line in ink, second line muted.
 * Mirrors the "Statement. / Qualifier." rhythm used across the site.
 */
export function TwoTone({
  title,
  muted,
  as: As = "h2",
  className,
}: {
  title: ReactNode;
  muted?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <As
      className={cn(
        "font-serif text-[34px] leading-[1.04] font-normal tracking-[-0.022em] text-balance sm:text-[48px]",
        className,
      )}
    >
      <span className="block text-ink">{title}</span>
      {muted ? <span className="block text-ink-3">{muted}</span> : null}
    </As>
  );
}

export function SectionHeading({
  tag,
  tone,
  title,
  muted,
  lead,
  align = "left",
  className,
}: {
  tag?: string;
  tone?: Tone;
  title: ReactNode;
  muted?: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-[720px] text-center", className)}>
      {tag ? (
        <div data-reveal className="mb-4">
          <Tag tone={tone}>{tag}</Tag>
        </div>
      ) : null}
      <div data-reveal>
        <TwoTone title={title} muted={muted} />
      </div>
      {lead ? (
        <p
          data-reveal
          className={cn(
            "mt-5 text-[17px] leading-7 tracking-[-0.01em] text-pretty text-ink-2 sm:text-lg",
            align === "center" ? "mx-auto max-w-[480px]" : "max-w-[460px]",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[11px] font-medium tracking-[0.08em] text-ink-3 uppercase", className)}>
      {children}
    </p>
  );
}
