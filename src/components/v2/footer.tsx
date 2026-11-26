import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/site/logo";

export function AnnouncementV2() {
  return (
    <div className="border-b border-hair bg-mist">
      <p className="mx-auto flex h-9 max-w-[1344px] items-center justify-center gap-2 px-6 text-[13px] text-ink sm:text-[14px] md:px-8">
        <span className="truncate">Early access is open. The agents are here.</span>
        <Link
          href={site.blog}
          target="_blank"
          rel="noreferrer"
          className="group hidden shrink-0 items-center gap-1 text-cobalt underline decoration-cobalt/30 underline-offset-[3px] hover:decoration-cobalt min-[440px]:inline-flex"
        >
          Read the post
          <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </p>
    </div>
  );
}

const columns = [
  {
    title: "Product",
    links: [
      { label: "Computers", href: "/v2#computers" },
      { label: "Agents", href: "/v2#agents" },
      { label: "Orchestration", href: "/v2#orchestration" },
      { label: "Accounts and models", href: "/v2#accounts" },
      { label: "Sessions", href: "/v2#sessions" },
      { label: "Slack and Teams", href: "/v2#slack" },
      { label: "Permissions", href: "/v2#permissions" },
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "Plans", href: "/v2/pricing" },
      { label: "Workspace machines", href: "/v2/pricing#plans" },
      { label: "Enterprise", href: "/v2/pricing#enterprise" },
      { label: "Estimate your bill", href: "/v2/pricing#estimate" },
      { label: "FAQ", href: "/v2/pricing#questions" },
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
      { label: "Previous design", href: "/" },
    ],
  },
];

const isExternal = (href: string) => /^https?:/.test(href);

export function FooterV2() {
  return (
    <footer className="bg-mist">
      <div className="mx-auto max-w-[1344px] px-6 pt-20 pb-10 md:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <Link href="/v2" aria-label="Cyborg home" className="self-start text-ink">
            <LogoMark className="h-7" />
          </Link>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[14px] text-ink-4">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        {...(isExternal(l.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="text-[14px] text-ink-2 transition-colors hover:text-ink"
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

        <div className="mt-20 flex flex-col gap-4 text-[12px] text-ink-4 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <li>
              © <CurrentYear /> Cyborg
            </li>
            <li>
              <Link href={site.terms} target="_blank" rel="noreferrer" className="hover:text-ink-2">
                Terms
              </Link>
            </li>
            <li>
              <Link href={site.privacy} target="_blank" rel="noreferrer" className="hover:text-ink-2">
                Privacy
              </Link>
            </li>
            <li className="font-serif text-[13px] italic">cy·borg, n. Half human, half machine.</li>
          </ul>
          <div className="flex items-center gap-1">
            <Social href={site.x} label="Cyborg on X">
              <path d="M3 3h3.6l3.9 5.4L15.2 3H17l-5.7 6.6L17.5 17h-3.6l-4.2-5.8L4.6 17H2.8l6-6.9z" />
            </Social>
            <Social href={site.github} label="Cyborg on GitHub">
              <path d="M10 1.8a8.2 8.2 0 0 0-2.6 16c.4.1.6-.2.6-.4v-1.5c-2.3.5-2.8-1-2.8-1-.4-1-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.7 1.3 1.9.9 2.4.7 0-.5.3-.9.5-1.1-1.8-.2-3.7-.9-3.7-4.1 0-.9.3-1.6.9-2.2-.1-.2-.4-1 .1-2.2 0 0 .7-.2 2.3.9a7.8 7.8 0 0 1 4.1 0c1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2 .1 2.2.5.6.8 1.3.8 2.2 0 3.2-1.9 3.9-3.7 4.1.3.3.6.8.6 1.5v2.3c0 .2.1.5.6.4A8.2 8.2 0 0 0 10 1.8" />
            </Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Cached at build time so the footer stays prerenderable. */
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-8 place-items-center rounded-md text-ink-3 transition-colors hover:bg-fog hover:text-ink"
    >
      <svg viewBox="0 0 20 20" className="size-[18px]" fill="currentColor" aria-hidden>
        {children}
      </svg>
    </Link>
  );
}
