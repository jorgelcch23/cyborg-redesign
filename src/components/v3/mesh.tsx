import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { contourPath } from "./topo";

/*
 * Vivid mesh gradients drawn with stacked radial gradients, with optional
 * topographic contour lines on top (see topo.ts). No image files.
 */

type Blob = [at: string, color: string, reach: number];
type Palette = { base: string; blobs: Blob[] };

const palettes = {
  // green field with gold, lime and a cyan corner
  band: {
    base: "linear-gradient(115deg, #8fd65b 0%, #25ae5d 26%, #0f9653 50%, #2db25a 72%, #c3e43d 100%)",
    blobs: [
      ["10% 14%", "#f7a325", 30],
      ["30% 82%", "#f4b63a", 24],
      ["97% 6%", "#7ee7ff", 30],
      ["88% 96%", "#dcef3b", 34],
      ["56% 40%", "#0b8a4c", 30],
      ["2% 72%", "#a9e36b", 26],
    ],
  },
  // tall card: orange and gold streaks on green, cyan top right
  tall: {
    base: "linear-gradient(160deg, #6ccf5a 0%, #1fa45a 35%, #129456 60%, #9ad74a 100%)",
    blobs: [
      ["12% 22%", "#f39b2b", 34],
      ["40% 6%", "#f5c33c", 26],
      ["100% 4%", "#8fe8ff", 34],
      ["64% 58%", "#f3b23a", 22],
      ["90% 92%", "#d9ee3d", 34],
      ["8% 90%", "#7fd05a", 30],
    ],
  },
  // pale peach, mint and blush, for a card on the grey page
  soft: {
    base: "linear-gradient(135deg, #fff2cc 0%, #fbf6ea 42%, #dcfbf0 70%, #ffdcd4 100%)",
    blobs: [
      ["0% 0%", "#ffc95e", 46],
      ["100% 18%", "#9ef0da", 46],
      ["100% 100%", "#ffb2a6", 44],
      ["0% 100%", "#fff4d4", 40],
    ],
  },
} satisfies Record<string, Palette>;

export type MeshPalette = keyof typeof palettes;

export function meshStyle(name: MeshPalette): CSSProperties {
  const p: Palette = palettes[name];
  return {
    backgroundImage: [...p.blobs.map(([at, c, r]) => `radial-gradient(circle at ${at}, ${c} 0%, rgb(255 255 255 / 0) ${r}%)`), p.base].join(","),
  };
}

type TopoProps = { w: number; h: number; seed?: number; levels?: number; cell?: number; opacity?: number };

/** Topographic contour lines, drawn as one vector path that covers the box. */
export function Topo({ w, h, seed = 3, levels = 16, cell = 16, opacity = 0.5 }: TopoProps) {
  const d = contourPath({ w, h, seed, levels, cell });
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full"
      style={{ opacity }}
    >
      <path d={d} fill="none" stroke="#fff" strokeWidth={1} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Mesh({
  palette = "band",
  topo,
  className,
  children,
}: {
  palette?: MeshPalette;
  /** contour lines over the gradient; leave out for a plain gradient */
  topo?: TopoProps;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={meshStyle(palette)}>
      {topo ? <Topo {...topo} /> : null}
      {children}
    </div>
  );
}
