import Image from "next/image";
import { cn } from "@/lib/cn";

/** Product and agent marks, as served on cyborg7.com. */
export const brands = {
  slack: "/brands/slack.webp",
  teams: "/brands/teams.webp",
  github: "/brands/github.svg",
  linear: "/brands/linear.svg",
  jira: "/brands/jira.svg",
  clickup: "/brands/clickup.svg",
  notion: "/brands/notion.svg",
  googledrive: "/brands/googledrive.svg",
  confluence: "/brands/confluence.svg",
  claude: "/agents/claude.svg",
  codex: "/agents/codex.svg",
  copilot: "/agents/copilot.svg",
  cursor: "/agents/cursor.svg",
  gemini: "/agents/gemini.svg",
  opencode: "/agents/opencode.svg",
  qwen: "/agents/qwen.webp",
  grok: "/agents/grok.svg",
  pi: "/agents/pi.svg",
} as const;

export type BrandName = keyof typeof brands;

export function BrandIcon({ name, size = 16, className }: { name: BrandName; size?: number; className?: string }) {
  return (
    <Image
      src={brands[name]}
      alt=""
      width={size}
      height={size}
      unoptimized
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
