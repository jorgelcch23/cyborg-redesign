import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Painterly backdrops for the v2 figures: soft washes of colour with
 * cloud-like texture and a fine grain, like a watercolour sky. Everything
 * is generated from SVG turbulence inside data URLs, so there are no image
 * files to ship and the browser rasterises each layer once.
 */

export type CanvasTone =
  | "rose"
  | "sky"
  | "peach"
  | "ochre"
  | "sage"
  | "sand"
  | "dusk"
  | "stone"
  // deep tones carry white text (plan cards, closing bands)
  | "moss"
  | "slate"
  | "rust";

// base, light, mid, deep
const palettes: Record<CanvasTone, [string, string, string, string]> = {
  rose: ["#e6c3ba", "#f7e4dc", "#d9a79d", "#c4867f"],
  sky: ["#b4c2d4", "#e8ecf2", "#93a8c2", "#6a83a4"],
  peach: ["#e3b08f", "#f5dac6", "#d4936c", "#ba704c"],
  ochre: ["#e4c27a", "#f5e5b6", "#d8a951", "#c08c36"],
  sage: ["#c3d2bc", "#ebf0e6", "#a6bd9e", "#7f9b78"],
  sand: ["#e3dccf", "#f5f1ea", "#d1c6b3", "#b5a78e"],
  dusk: ["#a3a9c6", "#e1e3ee", "#8790b3", "#666e97"],
  stone: ["#d9d8d4", "#f3f2ef", "#c6c4bf", "#a8a5a0"],
  moss: ["#66815f", "#93ab8b", "#57724f", "#3f573a"],
  slate: ["#56709a", "#8fa3c3", "#476089", "#33466b"],
  rust: ["#b0663a", "#d49a70", "#9b5630", "#7a3f1e"],
};

const hex = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map((v) => v.toFixed(3));
};

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** Low-frequency fractal noise, tinted one colour, alpha drawn from one channel. */
function clouds(color: string, seed: number, channel: 0 | 1 | 2, gain: number, bias: number, freq = "0.0042 0.0068") {
  const [r, g, b] = hex(color);
  const a = [0, 0, 0, 0];
  a[channel] = gain;
  return svgUrl(
    `<svg xmlns='http://www.w3.org/2000/svg' width='960' height='640' viewBox='0 0 960 640' preserveAspectRatio='none'>` +
      `<filter id='f' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>` +
      `<feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='5' seed='${seed}'/>` +
      `<feColorMatrix values='0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${a.join(" ")} ${bias}'/>` +
      `</filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`,
  );
}

const grain = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'>` +
    `<filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0 0 0 -0.1'/></filter>` +
    `<rect width='100%' height='100%' filter='url(#g)'/></svg>`,
);

// where the washes pool, so neighbouring canvases don't look identical
const layouts = [
  ["18% 22%", "82% 18%", "62% 88%", "8% 92%"],
  ["78% 26%", "20% 14%", "34% 84%", "96% 90%"],
  ["50% 8%", "10% 60%", "88% 72%", "40% 100%"],
] as const;

export function canvasStyle(tone: CanvasTone, variant = 0): CSSProperties {
  const [base, light, mid, deep] = palettes[tone];
  const [p1, p2, p3, p4] = layouts[variant % layouts.length];
  const seed = 3 + variant * 7 + tone.length;
  return {
    backgroundColor: base,
    backgroundImage: [
      grain,
      clouds(light, seed, 0, 2.1, -0.78),
      clouds(deep, seed + 11, 1, 1.6, -0.7, "0.0032 0.0052"),
      `radial-gradient(60% 70% at ${p1}, ${light} 0%, transparent 70%)`,
      `radial-gradient(50% 60% at ${p2}, ${mid} 0%, transparent 70%)`,
      `radial-gradient(55% 65% at ${p3}, ${deep}cc 0%, transparent 70%)`,
      `radial-gradient(45% 55% at ${p4}, ${mid} 0%, transparent 70%)`,
    ].join(","),
    backgroundSize: "180px 180px, cover, cover, auto, auto, auto, auto",
    backgroundRepeat: "repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
  };
}

export function Canvas({
  tone,
  variant,
  className,
  children,
}: {
  tone: CanvasTone;
  variant?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn("relative isolate overflow-hidden rounded-[10px] ring-1 ring-black/[0.05] ring-inset", className)}
      style={canvasStyle(tone, variant)}
    >
      {children}
    </div>
  );
}
