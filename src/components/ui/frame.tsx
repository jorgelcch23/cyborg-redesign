import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The tinted outer frame that holds product figures. A soft sand
 * surface with a hairline border, inner cards sit on top of it.
 */
export function Frame({ children, className, dots }: { children: ReactNode; className?: string; dots?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-frame)] border border-line bg-sand-2/70",
        dots && "bg-dots",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** White product card, sits inside a Frame. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-xl bg-white shadow-card", className)}>{children}</div>;
}

/** Bento tile: figure on top, title + copy below. */
export function Tile({
  figure,
  icon,
  title,
  children,
  className,
  figureClassName,
  footer,
}: {
  figure: ReactNode;
  icon?: ReactNode;
  title: ReactNode;
  children: ReactNode;
  className?: string;
  figureClassName?: string;
  footer?: ReactNode;
}) {
  return (
    <article
      data-reveal
      className={cn("flex flex-col rounded-[var(--radius-frame)] border border-line bg-white p-1.5 shadow-[0_1px_2px_rgb(26_24_21/0.04)]", className)}
    >
      <div
        className={cn(
          "relative h-[220px] overflow-hidden rounded-[14px] bg-sand-2/80 px-5 pt-5 sm:h-[230px]",
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-12 after:bg-gradient-to-t after:from-sand-2 after:to-transparent",
          figureClassName,
        )}
        aria-hidden
      >
        {figure}
      </div>
      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:px-5 sm:pb-5">
        <h3 className="flex items-center gap-2.5 font-display text-[17px] font-medium tracking-[-0.015em] text-ink">
          {icon}
          {title}
        </h3>
        <div className="mt-2 text-[15px] leading-6 text-pretty text-ink-2">{children}</div>
        {footer ? <div className="mt-auto pt-4">{footer}</div> : null}
      </div>
    </article>
  );
}

export function BrowserChrome({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[18px] border border-line-2/80 bg-white p-1.5 shadow-frame", className)}>
      <div className="relative flex h-8 items-center px-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-2" />
          <span className="size-2.5 rounded-full bg-line-2" />
          <span className="size-2.5 rounded-full bg-line-2" />
        </div>
        <div className="absolute left-1/2 flex h-6 -translate-x-1/2 items-center gap-1.5 rounded-md bg-sand-2 px-2.5 text-xs text-ink-3">
          <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
            <rect x="2.5" y="5.25" width="7" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.1" />
            <path d="M4 5.25V4a2 2 0 0 1 4 0v1.25" fill="none" stroke="currentColor" strokeWidth="1.1" />
          </svg>
          <span className="max-w-[46vw] truncate">{url}</span>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-sand">{children}</div>
    </div>
  );
}
