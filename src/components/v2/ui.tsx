import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar, type Person } from "@/components/ui/people";

/* ------------------------------------------------------------------ */
/* Layout                                                               */
/* ------------------------------------------------------------------ */

/** Page column: up to 1280px of content, the same width as the header. */
export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1344px] px-6 md:px-8", className)}>{children}</div>;
}

/** A page band. Bands after the first are split by a full-bleed hairline. */
export function Band({
  id,
  children,
  className,
  rule = true,
  "aria-label": label,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  rule?: boolean;
  "aria-label"?: string;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn("py-20 sm:py-28", rule && "border-t border-hair", className)}
    >
      {children}
    </section>
  );
}

export function Display({
  as: As = "h2",
  children,
  className,
}: {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
}) {
  return (
    <As
      className={cn(
        "font-serif font-normal text-balance text-ink",
        As === "h1"
          ? "text-[42px] leading-[1.08] tracking-[-0.02em] sm:text-[56px] lg:text-[68px] lg:leading-[76px]"
          : "text-[30px] leading-[1.15] tracking-[-0.015em] sm:text-[36px] sm:leading-[1.2]",
        className,
      )}
    >
      {children}
    </As>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[16px] leading-[1.55] text-pretty text-ink-3 sm:text-[17px]", className)}>{children}</p>;
}

/* ------------------------------------------------------------------ */
/* Links and buttons                                                    */
/* ------------------------------------------------------------------ */

type Pill = "ink" | "cobalt" | "white" | "outline" | "outline-light";

const pills: Record<Pill, string> = {
  ink: "bg-[#141414] text-white hover:bg-[#2a2a2a]",
  cobalt: "bg-cobalt text-white hover:bg-cobalt-2",
  white: "bg-white text-ink hover:bg-white/90",
  outline: "bg-white text-ink ring-1 ring-black/12 ring-inset hover:bg-fog",
  "outline-light": "bg-white/10 text-white ring-1 ring-white/45 ring-inset backdrop-blur-sm hover:bg-white/20",
};

export function pillClass(kind: Pill = "ink", size: "sm" | "md" = "md", className?: string) {
  return cn(
    "group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors duration-150 select-none",
    size === "md" ? "h-10 pr-[18px] pl-5 text-[15px]" : "h-8 pr-3 pl-3.5 text-[14px]",
    pills[kind],
    className,
  );
}

export function PillLink({
  kind = "ink",
  size = "md",
  arrow = true,
  className,
  href,
  children,
  ...rest
}: Omit<ComponentProps<typeof Link>, "className"> & {
  kind?: Pill;
  size?: "sm" | "md";
  arrow?: boolean;
  className?: string;
}) {
  const external = typeof href === "string" && /^https?:/.test(href);
  return (
    <Link
      href={href}
      className={pillClass(kind, size, className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
      {arrow ? (
        <ArrowRight aria-hidden className="size-[15px] transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={2} />
      ) : null}
    </Link>
  );
}

/** Small underlined link used under CTAs. */
export function QuietLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const external = /^https?:/.test(href);
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn("text-ink-3 underline decoration-black/20 underline-offset-[3px] transition-colors hover:text-ink", className)}
    >
      {children}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Copy blocks                                                          */
/* ------------------------------------------------------------------ */

/** Icon list under a hairline, as used beside the large figures. */
export function Points({ items, className }: { items: { icon: ReactNode; text: ReactNode }[]; className?: string }) {
  return (
    <ul className={cn("mt-8 space-y-3.5 border-t border-hair pt-8", className)}>
      {items.map((p, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-[1.45] text-ink-2">
          <span aria-hidden className="mt-[3px] grid size-4 shrink-0 place-items-center text-ink-2 [&>svg]:size-4 [&>svg]:stroke-[1.6]">
            {p.icon}
          </span>
          <span>{p.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** "Bold lead. Muted rest." */
export function Caption({ title, children, className }: { title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[15px] leading-[1.55] text-pretty text-ink-3", className)}>
      <span className="font-medium text-ink">{title}</span> {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Product snippets                                                     */
/* ------------------------------------------------------------------ */

/** A small app window that floats on a canvas. */
export function Win({
  title,
  icon,
  dots = true,
  dark,
  className,
  bodyClassName,
  children,
  action,
}: {
  title?: ReactNode;
  icon?: ReactNode;
  dots?: boolean;
  dark?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[10px] text-left shadow-win",
        dark ? "bg-[#161616] text-[#e9e7e3]" : "bg-white text-ink",
        className,
      )}
    >
      {title !== undefined || dots ? (
        <div
          className={cn(
            "relative flex h-8 shrink-0 items-center gap-2 border-b px-3",
            dark ? "border-white/8" : "border-hair",
          )}
        >
          {dots ? (
            <span aria-hidden className="flex gap-[5px]">
              {[0, 1, 2].map((i) => (
                <span key={i} className={cn("size-[7px] rounded-full", dark ? "bg-white/15" : "bg-black/10")} />
              ))}
            </span>
          ) : null}
          {title !== undefined ? (
            <span
              className={cn(
                "flex min-w-0 items-center gap-1.5 text-[12px] font-medium whitespace-nowrap",
                dots ? "absolute left-1/2 max-w-[62%] -translate-x-1/2 overflow-hidden" : "",
                dark ? "text-white/60" : "text-ink-2",
              )}
            >
              {icon}
              {title}
            </span>
          ) : null}
          {action ? <span className="ml-auto">{action}</span> : null}
        </div>
      ) : null}
      <div className={cn("p-3.5", bodyClassName)}>{children}</div>
    </div>
  );
}

export function Msg({
  who,
  time,
  children,
  badge,
  className,
}: {
  who: Person;
  time?: string;
  children: ReactNode;
  badge?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-2.5", className)}>
      <Avatar person={who} size="md" className="mt-px" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[12.5px] leading-4">
          <span className={cn("font-medium", who.kind === "agent" ? "text-mention" : "text-ink")}>{who.name}</span>
          {badge}
          {time ? <span className="text-[11px] text-ink-4">{time}</span> : null}
        </p>
        <div className="mt-0.5 text-[12.5px] leading-[1.45] text-ink-2">{children}</div>
      </div>
    </div>
  );
}

export function At({ children }: { children: ReactNode }) {
  return <span className="rounded-[4px] bg-mention-soft px-[3px] font-medium text-mention">@{children}</span>;
}

export function MiniButton({ children, kind = "ink", className }: { children: ReactNode; kind?: "ink" | "soft" | "green"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-[26px] items-center rounded-[6px] px-2.5 text-[12px] font-medium",
        kind === "ink" && "bg-[#141414] text-white",
        kind === "soft" && "bg-fog text-ink-2",
        kind === "green" && "bg-[#1f9d55] text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center gap-1 rounded-[6px] bg-white px-1.5 text-[11.5px] text-ink-2 ring-1 ring-black/8 ring-inset",
        className,
      )}
    >
      {children}
    </span>
  );
}

export const who = {
  ana: { name: "Ana", kind: "human" },
  theo: { name: "Theo", kind: "human" },
  maya: { name: "Maya", kind: "human" },
  owen: { name: "Owen", kind: "human" },
  seb: { name: "Seb", kind: "human" },
  iris: { name: "Iris", kind: "agent" },
  apex: { name: "Apex", kind: "agent" },
  nova: { name: "Nova", kind: "agent" },
  juno: { name: "Juno", kind: "agent" },
  atlas: { name: "Atlas", kind: "agent" },
  quinn: { name: "Quinn", kind: "agent" },
} satisfies Record<string, Person>;
