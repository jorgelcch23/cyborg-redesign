"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";

/**
 * v5 header: floats over the full-screen hero (white logo, the links in a
 * glass pill), then turns solid once the hero has scrolled away.
 */
export function HeaderV5() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        solid ? "border-line bg-white/85 backdrop-blur-xl backdrop-saturate-150" : "border-transparent",
      )}
    >
      <div className="mx-auto grid h-[72px] max-w-[1400px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Link href="/v5" aria-label="Cyborg home" className="justify-self-start rounded-md">
          <Logo className={cn("transition-colors duration-300", solid ? "text-ink" : "text-white")} />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul
            className={cn(
              "flex items-center gap-0.5 rounded-full p-1 ring-1 backdrop-blur-md transition-colors duration-300 ring-inset",
              solid ? "bg-sand-2/80 ring-line" : "bg-white/10 ring-white/20",
            )}
          >
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={cn(
                    "inline-flex h-8 items-center rounded-full px-3.5 text-[13.5px] font-medium transition-colors",
                    solid ? "text-ink-2 hover:bg-white hover:text-ink" : "text-white/85 hover:bg-white/15 hover:text-white",
                  )}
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
          className={cn(
            "inline-flex h-9 items-center justify-self-end rounded-full px-4 text-[13.5px] font-medium transition-colors duration-300",
            solid ? "bg-ink text-white hover:bg-ink-2" : "bg-white text-ink hover:bg-white/90",
          )}
        >
          Get early access
        </Link>
      </div>
    </header>
  );
}
