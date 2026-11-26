/*
 * The manifesto diagram: people, agents and computers on one orbit around
 * a shared centre. Pure SVG + CSS, so it costs nothing to hydrate. Under
 * reduced motion the ring simply stands still.
 */

const members = [
  { kind: "human", a: 0 },
  { kind: "agent", a: 40 },
  { kind: "computer", a: 78 },
  { kind: "agent", a: 122 },
  { kind: "human", a: 160 },
  { kind: "agent", a: 200 },
  { kind: "computer", a: 236 },
  { kind: "agent", a: 280 },
  { kind: "human", a: 318 },
] as const;

const RX = 120;
const RY = 46;
const DUR = 36;
const PATH = `M ${RX} 0 A ${RX} ${RY} 0 1 1 ${-RX} 0 A ${RX} ${RY} 0 1 1 ${RX} 0`;

function Member({ kind }: { kind: (typeof members)[number]["kind"] }) {
  if (kind === "human") return <circle r="3.6" fill="var(--color-cobalt)" />;
  if (kind === "agent")
    return <rect x="-3" y="-3" width="6" height="6" rx="1.4" fill="#fff" stroke="var(--color-cobalt)" strokeWidth="1.1" />;
  return (
    <rect x="-3.6" y="-2.4" width="7.2" height="4.8" rx="0.8" fill="var(--color-cobalt)" fillOpacity="0.35" stroke="var(--color-cobalt)" strokeWidth="0.9" />
  );
}

export function OrbitFigure() {
  return (
    <figure className="mx-auto my-12 w-full max-w-[320px]">
      <svg viewBox="-150 -70 300 140" className="w-full overflow-visible" role="img" aria-label="People, agents and computers moving together around one shared centre">
        <ellipse cx="0" cy="0" rx={RX} ry={RY} fill="none" stroke="var(--color-cobalt)" strokeWidth="0.8" />
        <ellipse cx="0" cy="0" rx={RX * 0.55} ry={RY * 0.55} fill="none" stroke="var(--color-cobalt)" strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="1.5 3" />
        {/* moving ring (SMIL follows the ellipse exactly); a still copy stands in under reduced motion */}
        <g className="v2-orbit-live">
          {members.map((m, i) => (
            <g key={i}>
              <Member kind={m.kind} />
              <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path={PATH} begin={`-${((m.a / 360) * DUR).toFixed(2)}s`} />
            </g>
          ))}
        </g>
        <g className="v2-orbit-still">
          {members.map((m, i) => {
            const rad = (m.a * Math.PI) / 180;
            return (
              <g key={i} transform={`translate(${(Math.cos(rad) * RX).toFixed(2)} ${(Math.sin(rad) * RY).toFixed(2)})`}>
                <Member kind={m.kind} />
              </g>
            );
          })}
        </g>
        <circle r="5.5" fill="var(--color-cobalt)" />
        <circle r="11" fill="none" stroke="var(--color-cobalt)" strokeOpacity="0.25" className="v2-pulse" />
      </svg>
      <figcaption className="mt-8 flex items-center justify-center gap-4 text-[12px] text-ink-4">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-cobalt" /> People
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-[2px] border border-cobalt bg-white" /> Agents
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-2.5 rounded-[1px] border border-cobalt bg-cobalt/35" /> Computers
        </span>
      </figcaption>
    </figure>
  );
}
