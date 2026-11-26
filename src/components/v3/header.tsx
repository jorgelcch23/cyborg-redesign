"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/site/logo";
import { Wrap } from "./ui";

const links = [
  { label: "Product", href: "/v3#product" },
  { label: "How it works", href: "/v3#steps" },
  { label: "Integrations", href: "/v3#integrations" },
  { label: "Blog", href: site.blog },
];

const ext = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {});

export function HeaderV3() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow] duration-300",
        scrolled || open ? "bg-fog/85 shadow-[0_1px_0_rgb(0_0_0/0.06)] backdrop-blur-md" : "bg-fog",
      )}
    >
      <Wrap className="flex h-[72px] items-center gap-12">
        <Link href="/v3" className="flex items-center gap-2 text-ink" aria-label="Cyborg home">
          <LogoMark className="h-[22px]" />
          <span className="text-[18px] font-semibold tracking-[-0.03em]">Cyborg</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 text-[15px] whitespace-nowrap text-ink-2 lg:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} {...ext(l.href)} className="transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href={site.earlyAccess}
            target="_blank"
            rel="noreferrer"
            className="group hidden h-11 items-center gap-2 rounded-full bg-[#0b0b0b] px-5 text-[14px] font-medium whitespace-nowrap text-white transition-colors hover:bg-[#262626] sm:inline-flex"
          >
            Get early access
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="v3-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-black/[0.05] lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Wrap>

      {open ? (
        <div id="v3-menu" className="absolute inset-x-0 top-full border-t border-black/[0.06] bg-fog pb-6 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.25)] lg:hidden">
          <Wrap>
            <nav aria-label="Mobile" className="flex flex-col py-2">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  {...ext(l.href)}
                  onClick={() => setOpen(false)}
                  className="border-b border-black/[0.06] py-4 font-serif text-[24px] font-light tracking-[-0.02em] text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <Link
              href={site.earlyAccess}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-[#0b0b0b] text-[15px] font-medium text-white"
            >
              Get early access <ArrowRight className="size-4" />
            </Link>
          </Wrap>
        </div>
      ) : null}
    </header>
  );
}
