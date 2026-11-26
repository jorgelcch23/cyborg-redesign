import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/site/logo";
import { Wrap } from "./ui";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Agents", href: "/v3#product" },
      { label: "How it works", href: "/v3#steps" },
      { label: "Integrations", href: "/v3#integrations" },
      { label: "Pricing", href: "/v2/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Get early access", href: site.earlyAccess },
      { label: "Talk to a human", href: site.contact },
      { label: "Blog", href: site.blog },
      { label: "Changelog", href: site.changelog },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: site.docs },
      { label: "Releases on GitHub", href: site.github },
      { label: "Design v1", href: "/" },
      { label: "Design v2", href: "/v2" },
    ],
  },
];

const ext = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {});

export function FooterV3() {
  return (
    <footer className="bg-fog pt-20 pb-10 sm:pt-24">
      <Wrap>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-10">
          <div>
            <LogoMark className="h-8 text-ink" />
            <p className="mt-6 font-serif text-[26px] leading-[1.15] font-light tracking-[-0.03em] text-ink">
              One team for humans,
              <br />
              agents and computers
            </p>
            <p className="mt-4 max-w-[360px] text-[14px] leading-[1.6] text-ink-3">
              Cyborg brings your people, their AI agents and every computer you own into one workspace, with permissions you
              control.
            </p>
            <div className="mt-6 flex items-center gap-1">
              <Social href={site.x} label="Cyborg on X">
                <path d="M3 3h3.6l3.9 5.4L15.2 3H17l-5.7 6.6L17.5 17h-3.6l-4.2-5.8L4.6 17H2.8l6-6.9z" />
              </Social>
              <Social href={site.github} label="Cyborg on GitHub">
                <path d="M10 1.8a8.2 8.2 0 0 0-2.6 16c.4.1.6-.2.6-.4v-1.5c-2.3.5-2.8-1-2.8-1-.4-1-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.3.9 1.3.9.7 1.3 1.9.9 2.4.7 0-.5.3-.9.5-1.1-1.8-.2-3.7-.9-3.7-4.1 0-.9.3-1.6.9-2.2-.1-.2-.4-1 .1-2.2 0 0 .7-.2 2.3.9a7.8 7.8 0 0 1 4.1 0c1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2 .1 2.2.5.6.8 1.3.8 2.2 0 3.2-1.9 3.9-3.7 4.1.3.3.6.8.6 1.5v2.3c0 .2.1.5.6.4A8.2 8.2 0 0 0 10 1.8" />
              </Social>
            </div>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-[16px] font-medium text-ink">{c.title}</p>
              <ul className="mt-5 space-y-3 text-[14px]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} {...ext(l.href)} className="text-ink-2 transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-4 text-[13px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-7">
            <Link href={site.privacy} {...ext(site.privacy)} className="hover:text-ink">
              Privacy policy
            </Link>
            <Link href={site.terms} {...ext(site.terms)} className="hover:text-ink">
              Terms of use
            </Link>
          </div>
          <p>
            © <CurrentYear /> Cyborg. <span className="font-serif italic">cy·borg, n.</span> Half human, half machine.
          </p>
        </div>
      </Wrap>
    </footer>
  );
}

/** Cached at build time so the footer stays prerenderable. */
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-black/[0.05] hover:text-ink"
    >
      <svg viewBox="0 0 20 20" className="size-[18px]" fill="currentColor" aria-hidden>
        {children}
      </svg>
    </Link>
  );
}
