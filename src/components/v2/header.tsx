"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  KeyRound,
  Laptop,
  Network,
  ShieldCheck,
  SquareTerminal,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { BrandIcon, type BrandName } from "@/components/ui/brand";
import { Logo, LogoMark } from "@/components/site/logo";
import { canvasStyle } from "./canvas";
import { pillClass, PillLink } from "./ui";

type MenuLink = { label: string; href: string; hint?: string; icon?: ReactNode };

const product: MenuLink[] = [
  { label: "Computers", href: "/v2#computers", hint: "Laptops, 24/7 machines and GPUs on one team.", icon: <Laptop /> },
  { label: "Agents", href: "/v2#agents", hint: "From basic to autonomous, with an owner each.", icon: <Bot /> },
  { label: "Orchestration", href: "/v2#orchestration", hint: "One task, many agents, one answer back.", icon: <Network /> },
  { label: "Accounts and models", href: "/v2#accounts", hint: "Pool your AI accounts, with failover.", icon: <KeyRound /> },
  { label: "Sessions", href: "/v2#sessions", hint: "Real terminals and an agent browser.", icon: <SquareTerminal /> },
  { label: "Permissions", href: "/v2#permissions", hint: "Owners decide. Risky actions ask first.", icon: <ShieldCheck /> },
];

const agents: { label: string; icon: BrandName }[] = [
  { label: "Claude Code", icon: "claude" },
  { label: "Codex", icon: "codex" },
  { label: "Gemini CLI", icon: "gemini" },
  { label: "Cursor", icon: "cursor" },
  { label: "Copilot", icon: "copilot" },
  { label: "OpenCode", icon: "opencode" },
];

const bridges: { label: string; icon: BrandName }[] = [
  { label: "Slack", icon: "slack" },
  { label: "Microsoft Teams", icon: "teams" },
];

const resources: MenuLink[] = [
  { label: "Docs", href: site.docs, hint: "Install the app, connect a computer, add agents." },
  { label: "Blog", href: site.blog, hint: "Product news and how we work." },
  { label: "Changelog", href: site.changelog, hint: "Every release, as it ships." },
];

const company: MenuLink[] = [
  { label: "Talk to a human", href: site.contact, hint: "Questions, demos and enterprise setups." },
  { label: "GitHub", href: site.github, hint: "Releases and open source." },
  { label: "Previous design", href: "/", hint: "The v1 of this site." },
];

const external = (href: string) => /^https?:/.test(href);
const linkProps = (href: string) => (external(href) ? { target: "_blank", rel: "noreferrer" } : {});

type MenuId = "product" | "resources";

export function HeaderV2() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close everything after navigating
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobile(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const openSoon = (id: MenuId) => {
    clearTimeout(closeTimer.current);
    setMenu(id);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 120);
  };

  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(96);
  const toggleMobile = () => {
    const bottom = headerRef.current?.getBoundingClientRect().bottom;
    if (bottom) setMenuTop(Math.round(bottom));
    setMobile((o) => !o);
  };
  const closeOnLink = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setMenu(null);
  };

  return (
    <>
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b bg-mist/90 backdrop-blur-xl backdrop-saturate-150 transition-colors",
        scrolled || menu || mobile ? "border-hair" : "border-transparent",
      )}
      onMouseLeave={closeSoon}
    >
      <div className="mx-auto grid h-[60px] max-w-[1344px] grid-cols-[1fr_auto] items-center px-6 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Link href="/v2" aria-label="Cyborg home" className="justify-self-start rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center">
            {(["product", "resources"] as const).map((id) => (
              <li key={id}>
                <button
                  type="button"
                  aria-expanded={menu === id}
                  aria-controls={`menu-${id}`}
                  onMouseEnter={() => openSoon(id)}
                  onClick={() => setMenu((m) => (m === id ? null : id))}
                  className={cn(
                    "inline-flex h-8 items-center gap-1 rounded-full px-3 text-[16px] transition-colors",
                    menu === id ? "text-ink" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {id === "product" ? "Product" : "Resources"}
                  <ChevronDown
                    aria-hidden
                    className={cn("size-3.5 text-ink-3 transition-transform duration-200", menu === id && "rotate-180")}
                  />
                </button>
              </li>
            ))}
            <li>
              <Link
                href="/v2/pricing"
                onMouseEnter={closeSoon}
                className={cn(
                  "inline-flex h-8 items-center rounded-full px-3 text-[16px] transition-colors",
                  pathname.startsWith("/v2/pricing") ? "text-ink" : "text-ink-2 hover:text-ink",
                )}
              >
                Pricing
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <Link
            href={site.contact}
            target="_blank"
            rel="noreferrer"
            className="hidden h-8 items-center rounded-full px-3 text-[16px] text-ink-2 transition-colors hover:text-ink lg:inline-flex"
          >
            Talk to a human
          </Link>
          <PillLink href={site.earlyAccess} size="sm" className="hidden min-[400px]:inline-flex">
            Get early access
          </PillLink>
          <button
            type="button"
            onClick={toggleMobile}
            aria-expanded={mobile}
            aria-controls="mobile-menu-v2"
            aria-label={mobile ? "Close menu" : "Open menu"}
            className="relative -mr-1.5 ml-1 grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-fog md:hidden"
          >
            <span aria-hidden className={cn("absolute h-[1.5px] w-4 rounded bg-current transition-transform duration-200", mobile ? "rotate-45" : "-translate-y-[3.5px]")} />
            <span aria-hidden className={cn("absolute h-[1.5px] w-4 rounded bg-current transition-transform duration-200", mobile ? "-rotate-45" : "translate-y-[3.5px]")} />
          </button>
        </div>
      </div>

      {/* Desktop mega menus */}
      <div
        id="menu-product"
        hidden={menu !== "product"}
        onMouseEnter={() => openSoon("product")}
        onClick={closeOnLink}
        className="absolute inset-x-0 top-full hidden border-b border-hair bg-white shadow-[0_24px_40px_-24px_rgb(0_0_0/0.12)] md:block"
      >
        <div className="mx-auto grid max-w-[1344px] grid-cols-[1.25fr_0.8fr_1fr] gap-12 px-8 pt-8 pb-10">
          <MenuColumn title="Product">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
              {product.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group block rounded-md">
                    <span className="flex items-center gap-2 text-[14px] text-ink [&_svg]:size-3.5 [&_svg]:text-ink-3">
                      {l.icon}
                      {l.label}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-[1.4] text-ink-3 transition-colors group-hover:text-ink-2">
                      {l.hint}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </MenuColumn>
          <MenuColumn title="Runs your agents">
            <ul className="space-y-2.5">
              {agents.map((a) => (
                <li key={a.label} className="flex items-center gap-2 text-[14px] text-ink">
                  <BrandIcon name={a.icon} size={14} />
                  {a.label}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[12px] text-ink-4">Bridges</p>
            <ul className="mt-2.5 space-y-2.5">
              {bridges.map((a) => (
                <li key={a.label} className="flex items-center gap-2 text-[14px] text-ink">
                  <BrandIcon name={a.icon} size={14} />
                  {a.label}
                </li>
              ))}
            </ul>
          </MenuColumn>
          <div>
            <Link href="/product" className="group block">
              <div className="relative grid h-[150px] place-items-center overflow-hidden rounded-[8px]" style={canvasStyle("sand", 1)}>
                <div className="flex items-center gap-2 rounded-full bg-white/95 py-1.5 pr-3 pl-1.5 text-[12px] text-ink-2 shadow-chip">
                  <span className="grid size-5 place-items-center rounded-full bg-ink text-white">
                    <LogoMark className="h-2.5" />
                  </span>
                  Iris picked it up on the Office Mac mini
                </div>
              </div>
              <p className="mt-3 text-[14px] text-ink">See the whole product</p>
              <p className="mt-0.5 text-[13px] text-ink-3 transition-colors group-hover:text-ink-2">
                Every chapter, from computers to the CLI.
              </p>
            </Link>
          </div>
        </div>
      </div>

      <div
        id="menu-resources"
        hidden={menu !== "resources"}
        onMouseEnter={() => openSoon("resources")}
        onClick={closeOnLink}
        className="absolute inset-x-0 top-full hidden border-b border-hair bg-white shadow-[0_24px_40px_-24px_rgb(0_0_0/0.12)] md:block"
      >
        <div className="mx-auto grid max-w-[1344px] grid-cols-[1fr_1fr_1fr] gap-12 px-8 pt-8 pb-10">
          <MenuColumn title="Learn">
            <MenuList links={resources} />
          </MenuColumn>
          <MenuColumn title="Company">
            <MenuList links={company} />
          </MenuColumn>
          <MenuColumn title="Pricing">
            <MenuList
              links={[
                { label: "Plans", href: "/v2/pricing", hint: "$20 per person. Agents are unlimited." },
                { label: "Estimate your bill", href: "/v2/pricing#estimate", hint: "It is a short sum." },
              ]}
            />
          </MenuColumn>
        </div>
      </div>

    </header>

      {/* Mobile menu: outside the header, whose backdrop-filter would trap a fixed child */}
      <div
        id="mobile-menu-v2"
        hidden={!mobile}
        style={{ top: menuTop }}
        className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-mist md:hidden"
        onClick={(e) => (e.target as HTMLElement).closest("a") && setMobile(false)}
      >
        <nav aria-label="Mobile" className="px-6 pt-4 pb-10">
          <p className="text-[12px] text-ink-4">Product</p>
          <ul className="mt-2 divide-y divide-hair">
            {product.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="flex h-12 items-center gap-2.5 text-[17px] text-ink [&_svg]:size-4 [&_svg]:text-ink-3">
                  {l.icon}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 divide-y divide-hair border-t border-hair">
            {[{ label: "Pricing", href: "/v2/pricing" }, ...resources, company[0]].map((l) => (
              <li key={l.label}>
                <Link {...linkProps(l.href)} href={l.href} className="flex h-12 items-center justify-between font-serif text-[22px] text-ink">
                  {l.label}
                  {external(l.href) ? <ArrowUpRight className="size-4 text-ink-4" /> : null}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={site.earlyAccess} target="_blank" rel="noreferrer" className={pillClass("ink", "md", "mt-8 w-full")}>
            Get early access
          </Link>
          <p className="mt-5 text-center text-[13px] text-ink-3">$20 per person. Agents are unlimited.</p>
        </nav>
      </div>
    </>
  );
}

function MenuColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-[12px] text-ink-4">{title}</p>
      {children}
    </div>
  );
}

function MenuList({ links }: { links: MenuLink[] }) {
  return (
    <ul className="space-y-4">
      {links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} {...linkProps(l.href)} className="group block rounded-md">
            <span className="flex items-center gap-1 text-[14px] text-ink">
              {l.label}
              {external(l.href) ? <ArrowUpRight aria-hidden className="size-3 text-ink-4" /> : null}
            </span>
            {l.hint ? (
              <span className="mt-0.5 block text-[13px] leading-[1.4] text-ink-3 transition-colors group-hover:text-ink-2">{l.hint}</span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
