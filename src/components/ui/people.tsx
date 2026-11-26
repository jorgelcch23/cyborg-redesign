"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { people } from "./photo-data";

export type Person = { name: string; kind: "human" | "agent" };

/*
 * Natural-light portraits from Unsplash (free Unsplash License), face-cropped
 * once by `npm run images` into 128px WebP files in public/people (~2 KB
 * each), sharp at every size below on a 2x screen.
 */
const portraits = new Set<string>(people);

// xl is the oversized face in the v2 hero headline
const px = { xs: 16, sm: 20, md: 28, lg: 40, xl: 56 } as const;
type Size = keyof typeof px;

function Portrait({
  name,
  size,
  shape,
  className,
}: {
  name: string;
  size: Size;
  shape: "circle" | "square";
  className?: string;
}) {
  const has = portraits.has(name);
  const dim = px[size];
  const rounded =
    shape === "circle"
      ? "rounded-full"
      : size === "lg"
        ? "rounded-[10px]"
        : size === "md"
          ? "rounded-[7px]"
          : "rounded-[5px]";

  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden bg-sand-3 text-[10px] font-medium text-ink-2",
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-ink/10 after:ring-inset",
        rounded,
        className,
      )}
      style={{ width: dim, height: dim }}
    >
      {has ? (
        <Image src={`/people/${name}.webp`} alt="" width={dim} height={dim} unoptimized className="size-full object-cover" />
      ) : (
        name[0]
      )}
    </span>
  );
}

export function HumanAvatar({ name, size = "md", className }: { name: string; size?: Size; className?: string }) {
  return <Portrait name={name} size={size} shape="circle" className={className} />;
}

/** Agents get a rounded-square frame so they read apart from people at a glance. */
export function AgentAvatar({ name, size = "md", className }: { name: string; size?: Size; className?: string }) {
  return <Portrait name={name} size={size} shape="square" className={className} />;
}

export function Avatar({ person, size = "md", className }: { person: Person; size?: Size; className?: string }) {
  return person.kind === "agent" ? (
    <AgentAvatar name={person.name} size={size} className={className} />
  ) : (
    <HumanAvatar name={person.name} size={size} className={className} />
  );
}

export function AgentBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-4 items-center rounded-[4px] bg-sand-2 px-1 font-mono text-[9px] font-medium tracking-[0.06em] text-ink-3 ring-1 ring-line ring-inset",
        className,
      )}
    >
      AGENT
    </span>
  );
}

export function SourceBadge({ source, className }: { source: "Slack" | "Teams"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-4 items-center gap-1 rounded-[4px] px-1 text-[10px] font-medium ring-1 ring-inset",
        source === "Slack" ? "bg-[#f6eef6] text-[#6a2a68] ring-[#6a2a68]/15" : "bg-[#eef0fa] text-[#3d4796] ring-[#3d4796]/15",
        className,
      )}
    >
      {source}
    </span>
  );
}

export function StatusDot({ tone = "green", pulse, className }: { tone?: "green" | "amber" | "gray" | "red"; pulse?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-1.5 shrink-0 rounded-full",
        tone === "green" && "bg-[#2f9a58]",
        tone === "amber" && "bg-[#d08a1c]",
        tone === "gray" && "bg-ink-5",
        tone === "red" && "bg-[#c2412f]",
        pulse && "animate-pulse-dot",
        className,
      )}
    />
  );
}
