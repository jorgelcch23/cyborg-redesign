"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";

/**
 * v5 header: the hero's light gray, logo and links on the left, one dark
 * button on the right. It sticks, and picks up a hairline once the page
 * scrolls under it.
 */
export function HeaderV5({ home = "/v5" }: { home?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-[#f3f3f1]/85 backdrop-blur-xl backdrop-saturate-150 transition-colors",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-10 px-4 sm:px-8">
        <Link href={home} aria-label="Cyborg home" className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex h-8 items-center rounded-lg px-3 text-[14.5px] font-medium text-ink-2 transition-colors hover:bg-black/[0.04] hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={site.earlyAccess}
          target="_blank"
          rel="noreferrer"
          className="ml-auto inline-flex h-10 items-center rounded-xl bg-ink px-4.5 text-[14px] font-medium text-white shadow-[0_10px_22px_-8px_rgb(0_0_0/0.55),inset_0_1px_0_rgb(255_255_255/0.14)] transition-colors hover:bg-ink-2"
        >
          Get early access
        </Link>
      </div>
    </header>
  );
}
