"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/** Compact segmented tabs: gray track, white active pill. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  size = "sm",
}: {
  options: readonly T[] | { value: T; label: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
  size?: "xs" | "sm";
}) {
  const id = useId();
  const items = (options as (T | { value: T; label: React.ReactNode })[]).map((o) =>
    typeof o === "string" ? { value: o as T, label: o as React.ReactNode } : o,
  );
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn("inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg bg-sand-2 p-0.5 no-scrollbar", className)}
    >
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            id={`${id}-${it.value}`}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(it.value)}
            className={cn(
              "shrink-0 rounded-md font-medium whitespace-nowrap transition-[background-color,color,box-shadow]",
              size === "xs" ? "h-6 px-2 text-xs" : "h-7 px-2.5 text-[13px]",
              active ? "bg-white text-ink shadow-[0_1px_2px_rgb(26_24_21/0.1),0_0_0_1px_rgb(26_24_21/0.05)]" : "text-ink-3 hover:text-ink",
            )}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
