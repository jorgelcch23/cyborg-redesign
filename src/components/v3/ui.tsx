import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/*
 * v3 building blocks: a light grey page, light serif display type, black
 * pill buttons, white panels, and glossy gradient accents.
 */

export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

/** Small "● Label" kicker above a section title. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-2 text-[14px] text-ink-3", className)}>
      <span aria-hidden className="grid size-[18px] place-items-center rounded-full bg-black/[0.07]">
        <span className="size-[6px] rounded-full bg-ink-3" />
      </span>
      {children}
    </p>
  );
}

const titleSizes = {
  xl: "text-[44px] leading-[1.02] sm:text-[58px] lg:text-[68px]",
  lg: "text-[38px] leading-[1.04] sm:text-[48px] lg:text-[56px]",
  md: "text-[28px] leading-[1.1] sm:text-[32px]",
} as const;

export function Title({
  as: As = "h2",
  size = "lg",
  id,
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof titleSizes;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <As id={id} className={cn("font-serif font-light tracking-[-0.035em] text-balance text-ink", titleSizes[size], className)}>
      {children}
    </As>
  );
}

export function Btn({
  href,
  kind = "dark",
  icon,
  className,
  children,
}: {
  href: string;
  kind?: "dark" | "outline";
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const external = /^https?:/.test(href);
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium whitespace-nowrap transition-colors duration-200 [&>svg]:size-4",
        kind === "dark"
          ? "bg-[#0b0b0b] text-white shadow-[0_10px_22px_-10px_rgb(0_0_0/0.55)] hover:bg-[#262626]"
          : "text-ink ring-[1.5px] ring-ink/85 ring-inset hover:bg-black/[0.04]",
        className,
      )}
    >
      {children}
      {icon ?? (kind === "dark" ? <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" /> : null)}
    </Link>
  );
}

/** The glossy green-gold pill used as the hero action inside product shots. */
export const glossStyle: CSSProperties = {
  backgroundImage: [
    "radial-gradient(70% 130% at 22% 0%, #ffc54f 0%, rgb(255 197 79 / 0) 60%)",
    "radial-gradient(70% 130% at 100% 100%, #3fd8b8 0%, rgb(63 216 184 / 0) 62%)",
    "linear-gradient(100deg, #2db56c 0%, #149a56 48%, #58c56c 100%)",
  ].join(","),
  boxShadow: [
    "0 0 0 5px rgb(255 255 255 / 0.85)",
    "0 0 0 6px rgb(0 0 0 / 0.07)",
    "0 20px 36px -12px rgb(16 110 60 / 0.55)",
    "inset 0 1px 0 rgb(255 255 255 / 0.6)",
    "inset 0 -10px 18px rgb(0 0 0 / 0.12)",
  ].join(","),
  textShadow: "0 1px 1px rgb(0 0 0 / 0.18)",
};

export function GlossPill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[18px] font-medium tracking-[-0.01em] whitespace-nowrap text-white [&>svg]:size-5",
        className,
      )}
      style={glossStyle}
    >
      {children}
    </span>
  );
}

/** Black, softly lit icon tile. */
export function GlossTile({ children, size = 36, className }: { children: ReactNode; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center rounded-[10px] text-white [&>svg]:size-[46%] [&>svg]:stroke-[1.8]", className)}
      style={{
        width: size,
        height: size,
        backgroundImage: "radial-gradient(120% 90% at 50% 0%, #4d4d4d 0%, #0c0c0c 62%)",
        boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.25), inset 0 0 0 1px rgb(255 255 255 / 0.06), 0 6px 12px -6px rgb(0 0 0 / 0.55)",
      }}
    >
      {children}
    </span>
  );
}

/** Grey pill with a value and a label, "2 min  setup". */
export function StatPill({ value, label, className }: { value: ReactNode; label: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-9 items-center gap-1.5 rounded-full bg-black/[0.06] px-3.5 text-[14px] text-ink-3", className)}>
      <span className="text-ink">{value}</span>
      {label}
    </span>
  );
}

/** A white surface on the grey page. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[16px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_14px_34px_-18px_rgb(0_0_0/0.16)] ring-1 ring-black/[0.04]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A clean white card that floats on a gradient: crisp edge, soft long shadow. */
export function FloatCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[18px] bg-white ring-1 ring-black/[0.04]",
        "shadow-[0_1px_2px_rgb(0_0_0/0.05),0_14px_28px_-14px_rgb(0_48_22/0.3),0_44px_80px_-36px_rgb(0_48_22/0.45)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
