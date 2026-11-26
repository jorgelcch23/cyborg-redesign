"use client";

import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { site } from "@/lib/site";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="relative bg-ink text-cream">
      <Link
        href={site.blog}
        target="_blank"
        rel="noreferrer"
        className="group mx-auto flex h-9 max-w-[1000px] items-center justify-center gap-2.5 px-12 text-[13px] font-medium"
      >
        <span className="hidden h-5 items-center rounded-full bg-[#f6d9d3] px-2 text-xs text-[#8a2a1c] min-[420px]:inline-flex">
          Early access
        </span>
        <span className="truncate">The agents are here</span>
        <span className="hidden text-ink-4 sm:inline">·</span>
        <span className="hidden text-[#d8d4ce] transition-colors group-hover:text-white sm:inline">
          Read the post <span aria-hidden>→</span>
        </span>
      </Link>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Dismiss announcement"
        className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-[#bdb8b1] transition-colors hover:bg-white/10 hover:text-white sm:right-4"
      >
        <X className="size-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}
