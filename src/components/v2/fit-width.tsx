"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Lays a fixed-size design out at its real size, then scales it down to the
 * width it is given, like a screenshot. Below `min` it stops shrinking and
 * the parent crops it instead, so text never gets unreadably small.
 */
export function FitWidth({
  width,
  height,
  min = 0.6,
  className,
  children,
}: {
  width: number;
  height: number;
  min?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.max(min, Math.min(1, entry.contentRect.width / width)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, min]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full", className)}
      // before the first measure, hold the right shape so nothing jumps
      style={scale ? { height: Math.round(height * scale) } : { aspectRatio: `${width} / ${height}` }}
    >
      <div
        className={cn("absolute top-0 left-0 origin-top-left", !scale && "invisible")}
        style={{ width, height, transform: `scale(${scale || 1})` }}
      >
        {/* the entrance animates its own box, so it never fights the scale above */}
        <div className={cn("size-full", scale ? "animate-fade-up" : "")}>{children}</div>
      </div>
    </div>
  );
}
