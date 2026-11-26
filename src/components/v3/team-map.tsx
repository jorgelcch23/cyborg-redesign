import { Cpu, ListFilter, Server } from "lucide-react";
import { HumanAvatar } from "@/components/ui/people";
import { place, worldDots, type MapFrame } from "./world";

/*
 * "Where your team works": a dotted world map with the people and the
 * computers of one workspace, and the routes between them. Rendered on the
 * server; only the finished dots reach the page.
 */

const frame: MapFrame = { west: -125, east: 150, north: 72, south: -48, step: 2.5 };
const W = frame.east - frame.west;
const H = frame.north - frame.south;
const dots = worldDots(frame);

const people = [
  { name: "Theo", ...place(frame, -74, 40.7) }, // New York
  { name: "Ana", ...place(frame, -3.7, 40.4) }, // Madrid
  { name: "Maya", ...place(frame, 127, 37.5) }, // Seoul
];
const machines = [
  { name: "Office Mac mini", icon: Server, ...place(frame, -74.1, 4.7) }, // Bogotá
  { name: "DGX Spark", icon: Cpu, ...place(frame, 103.8, 1.4) }, // Singapore
];

type Pt = { x: number; y: number };
const routes: [Pt, Pt][] = [
  [people[0], machines[0]],
  [people[1], machines[0]],
  [people[2], machines[1]],
];
const arc = ([a, b]: [Pt, Pt]) => {
  const mx = (a.x + b.x) / 2;
  const my = Math.min(a.y, b.y) - Math.abs(a.x - b.x) * 0.22 - 6;
  return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
};

const totals = [
  ["3", "People"],
  ["2", "Computers"],
  ["6", "Agents"],
] as const;

export function TeamMapCard() {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <p className="text-[18px] font-medium tracking-[-0.02em] text-ink">Where your team works</p>
        <span aria-hidden className="grid size-8 place-items-center rounded-[8px] bg-[#f3f3f2] text-ink-2">
          <ListFilter className="size-4" strokeWidth={1.7} />
        </span>
      </div>

      <div className="relative mt-5" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
          <path d={dots} stroke="#c9c9c7" strokeWidth={1.5} strokeLinecap="round" />
          {routes.map((r, i) => (
            <path
              key={i}
              d={arc(r)}
              fill="none"
              stroke="#6f6f6d"
              strokeWidth={0.9}
              strokeDasharray="2.6 2.4"
              strokeLinecap="round"
              className="animate-[v3-dash_1.4s_linear_infinite] motion-reduce:animate-none"
            />
          ))}
        </svg>

        {machines.map((m) => (
          <span
            key={m.name}
            className="absolute flex -translate-x-1/2 -translate-y-[11px] flex-col items-center gap-1 text-[10px] font-medium whitespace-nowrap text-ink"
            style={{ left: m.left, top: m.top }}
          >
            <span className="grid size-[22px] place-items-center rounded-full bg-[#0c0c0c] text-white shadow-[0_3px_8px_-2px_rgb(0_0_0/0.4)] ring-2 ring-white">
              <m.icon className="size-3" strokeWidth={2} />
            </span>
            <span className="rounded-full bg-white px-1.5 py-px shadow-[0_2px_6px_-2px_rgb(0_0_0/0.2)] ring-1 ring-black/[0.06]">
              {m.name}
            </span>
          </span>
        ))}
        {people.map((p) => (
          <span key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: p.left, top: p.top }}>
            <HumanAvatar name={p.name} size="md" className="shadow-[0_4px_10px_-3px_rgb(0_0_0/0.35)] ring-2 ring-white" />
          </span>
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-3 divide-x divide-black/[0.07] rounded-[10px] bg-[#f6f6f5] py-2.5">
        {totals.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse items-center gap-1.5 px-3">
            <dt className="text-[11.5px] leading-none text-ink-4">{label}</dt>
            <dd className="text-[16px] leading-none font-medium tracking-[-0.02em] text-ink tabular">{n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
