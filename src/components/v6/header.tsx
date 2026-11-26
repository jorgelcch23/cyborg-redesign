"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";

/** v6 header: white, the links in a soft gray pill in the middle, a quiet button on the right. */
export function HeaderV6() {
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
        "sticky top-0 z-50 border-b bg-white/80 backdrop-blur-xl backdrop-saturate-150 transition-colors",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="mx-auto grid h-[72px] max-w-[1240px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/v6" aria-label="Cyborg home" className="justify-self-start rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-0.5 rounded-xl bg-sand-2 p-1">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex h-7 items-center rounded-lg px-3 text-[13px] font-medium text-ink-3 transition-colors hover:bg-white hover:text-ink hover:shadow-btn"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={site.contact}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center justify-self-end rounded-lg bg-sand-2 px-4 text-[13.5px] font-medium text-ink transition-colors hover:bg-sand-3"
        >
          Talk to a human
        </Link>
      </div>
    </header>
  );
}
