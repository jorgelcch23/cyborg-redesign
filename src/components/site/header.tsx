"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(64);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const toggleMenu = () => {
    // the menu lives outside the header (its backdrop-filter would trap a
    // fixed child), so pin it right under wherever the header sits now
    const bottom = headerRef.current?.getBoundingClientRect().bottom;
    if (bottom) setMenuTop(Math.round(bottom));
    setOpen((o) => !o);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigating
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "sticky top-0 z-50 border-b bg-white/85 backdrop-blur-xl backdrop-saturate-150 transition-colors",
          scrolled || open ? "border-line" : "border-transparent",
        )}
      >
        <div className="mx-auto grid h-16 max-w-[1264px] grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-[68px]">
          <Link href="/" aria-label="Cyborg home" className="justify-self-start rounded-md">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = !item.external && pathname.startsWith(item.href);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className={cn(
                        "inline-flex h-8 items-center rounded-full px-3 text-sm font-medium transition-colors",
                        active ? "text-ink" : "text-ink-2 hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 justify-self-end">
            <Link
              href={site.contact}
              target="_blank"
              rel="noreferrer"
              className="hidden h-8 items-center rounded-full px-3 text-sm font-medium text-ink-2 transition-colors hover:text-ink lg:inline-flex"
            >
              Talk to a human
            </Link>
            <ButtonLink href={site.earlyAccess} size="sm" className="hidden min-[380px]:inline-flex">
              Get early access
            </ButtonLink>
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative -mr-1.5 grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-sand-2 md:hidden"
            >
              <span className="sr-only">Menu</span>
              <span
                aria-hidden
                className={cn(
                  "absolute h-[1.5px] w-4 rounded bg-current transition-transform duration-200",
                  open ? "rotate-45" : "-translate-y-[3.5px]",
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute h-[1.5px] w-4 rounded bg-current transition-transform duration-200",
                  open ? "-rotate-45" : "translate-y-[3.5px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        style={{ top: menuTop }}
        className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white md:hidden"
      >
        <nav aria-label="Mobile" className="px-4 pt-3 pb-10">
          <ul className="divide-y divide-line">
            {nav.map((item, i) => (
              <li key={item.label} className="animate-rise" style={{ animationDelay: `${i * 30}ms` }}>
                <Link
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex h-14 items-center justify-between font-display text-xl font-medium tracking-[-0.02em] text-ink"
                >
                  {item.label}
                  {item.external ? <ArrowUpRight className="size-4 text-ink-4" /> : null}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-2.5">
            <ButtonLink href={site.earlyAccess} size="lg">
              Get early access
            </ButtonLink>
            <ButtonLink href={site.contact} variant="secondary" size="lg">
              Talk to a human
            </ButtonLink>
          </div>
          <p className="mt-6 text-center text-sm text-ink-3">$20 per person. Unlimited agents.</p>
        </nav>
      </div>
    </>
  );
}
