import { BrandIcon, type BrandName } from "@/components/ui/brand";

const items: { name: string; icon: BrandName }[] = [
  { name: "Claude Code", icon: "claude" },
  { name: "Codex", icon: "codex" },
  { name: "Copilot", icon: "copilot" },
  { name: "Cursor", icon: "cursor" },
  { name: "Gemini CLI", icon: "gemini" },
  { name: "OpenCode", icon: "opencode" },
  { name: "Pi", icon: "pi" },
  { name: "Grok", icon: "grok" },
  { name: "Qwen Code", icon: "qwen" },
  { name: "Slack", icon: "slack" },
  { name: "Microsoft Teams", icon: "teams" },
  { name: "GitHub", icon: "github" },
  { name: "Linear", icon: "linear" },
  { name: "Jira", icon: "jira" },
  { name: "ClickUp", icon: "clickup" },
  { name: "Notion", icon: "notion" },
  { name: "Google Drive", icon: "googledrive" },
  { name: "Confluence", icon: "confluence" },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-x-11 pr-11">
      {items.map((a) => (
        <li
          key={a.name}
          className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap text-ink-2"
        >
          <BrandIcon name={a.icon} size={18} className="opacity-85 grayscale" />
          {a.name}
        </li>
      ))}
    </ul>
  );
}

/**
 * A slow, endless strip of the agents and tools Cyborg works with. Two
 * identical rows slide left by half the track, so the loop is seamless;
 * the edges fade out inside the content width instead of running to the
 * screen edge. Pauses on hover and stays still under reduced motion.
 */
export function WorksWith() {
  return (
    <section aria-label="Works with your agents and tools" className="px-2 py-10 sm:px-3 sm:py-12">
      <div data-reveal className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-14">
        <p className="text-[13px] text-ink-3">Runs the agents your team already uses, in the tools it already lives in</p>
        <div className="group relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div
            className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
            style={{ animationDuration: "60s" }}
          >
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
