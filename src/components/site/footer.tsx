import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/product" },
      { label: "Agents", href: "/product#agents" },
      { label: "Terminals", href: "/product#terminals" },
      { label: "Tasks", href: "/product#tasks" },
      { label: "Machines", href: "/product#machines" },
      { label: "CLI", href: "/product#cli" },
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "Plans", href: "/pricing" },
      { label: "Workspace machines", href: "/pricing#plans" },
      { label: "Enterprise", href: "/pricing#enterprise" },
      { label: "Estimate your bill", href: "/pricing#estimate" },
      { label: "FAQ", href: "/pricing#questions" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: site.docs },
      { label: "Blog", href: site.blog },
      { label: "Changelog", href: site.changelog },
      { label: "Releases on GitHub", href: site.github },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Get early access", href: site.earlyAccess },
      { label: "Talk to a human", href: site.contact },
      { label: "Privacy", href: site.privacy },
      { label: "Terms", href: site.terms },
    ],
  },
];

function isExternal(href: string) {
  return /^https?:/.test(href);
}

/** `wordmark={false}` drops the big Cyborg at the very bottom (v7). */
export function Footer({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <footer className="overflow-hidden border-t border-line bg-white">
      <div className={`mx-auto max-w-[1000px] px-4 pt-16 sm:px-6${wordmark ? "" : " pb-10"}`}>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[300px] text-[15px] leading-6 text-ink-2">
              The workspace for humans and AI agents. Every human, their agents, working as one team.
            </p>
            <div className="mt-6 flex gap-2">
              <SocialLink href={site.x} label="Cyborg on X">
                <path d="M3 3h3.6l3.9 5.4L15.2 3H17l-5.7 6.6L17.5 17h-3.6l-4.2-5.8L4.6 17H2.8l6-6.9z" />
              </SocialLink>
              <SocialLink href={site.github} label="Cyborg on GitHub">
                <path d="M10 1.8a8.2 8.2 0 0 0-2.6 16c.4.1.6-.2.6-.4v-1.5c-2.3.5-2.8-1-2.8-1-.4-1-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.7 1.3 1.9.9 2.4.7 0-.5.3-.9.5-1.1-1.8-.2-3.7-.9-3.7-4.1 0-.9.3-1.6.9-2.2-.1-.2-.4-1 .1-2.2 0 0 .7-.2 2.3.9a7.8 7.8 0 0 1 4.1 0c1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2 .1 2.2.5.6.8 1.3.8 2.2 0 3.2-1.9 3.9-3.7 4.1.3.3.6.8.6 1.5v2.3c0 .2.1.5.6.4A8.2 8.2 0 0 0 10 1.8" />
              </SocialLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-medium text-ink">{col.title}</h2>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        {...(isExternal(l.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="text-sm text-ink-2 transition-colors hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> Cyborg. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-wide">cy·borg, n. Half human, half machine.</p>
        </div>

        {wordmark ? (
          <div aria-hidden className="pointer-events-none mt-6 select-none">
            <p className="translate-y-[18%] text-center font-display text-[26vw] leading-[0.8] font-semibold tracking-[-0.06em] text-sand-3 min-[1000px]:text-[260px]">
              Cyborg
            </p>
          </div>
        ) : null}
      </div>
    </footer>
  );
}

/** Cached at build time so the footer stays prerenderable. */
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-8 place-items-center rounded-lg border border-line-2 bg-white text-ink shadow-btn transition-colors hover:bg-sand"
    >
      <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden>
        {children}
      </svg>
    </Link>
  );
}
