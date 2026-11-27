"use client";

import Image, { type ImageLoader } from "next/image";
import { cn } from "@/lib/cn";
import { photoData } from "./photo-data";

/*
 * Editorial photography of real setups: desks, Mac minis, workstations,
 * racks. Most are from Unsplash (free Unsplash License); `dedicated` is the
 * team's own shot. `npm run images` (scripts/optimize-images.mjs) cuts each
 * one into a few WebP widths in public/photos and a tiny blurred preview.
 *
 * Every slot paints that preview straight away and fades the real photo in
 * only once it has downloaded and decoded, so scrolling fast shows a soft
 * version of the right picture instead of a blank or half-drawn one.
 */
export const photos = {
  macMini: "A Mac mini on a dark desk beside a keyboard and display",
  nightDesk: "A desk at night with two monitors showing code next to a laptop",
  warmDesk: "A desk in a warm room with a display glowing orange",
  studio: "A Studio Display above a Mac Studio on a white desk",
  macbook: "A MacBook on a wooden desk beside a plant",
  rig: "A workstation with two monitors and a tower PC among plants",
  rack: "A server rack with rows of green status lights",
  aisle: "A long aisle of server racks in a data center",
  owner: "A person working at a desk in a home office",
  display: "A tidy desk setup with a large display, shelves and plants",
  dedicated: "A Mac mini stacked on an NVIDIA DGX Spark",
  officeDusk: "An office floor lit up at dusk behind a glass facade, every desk empty",
  valley: "A watercolor of a river winding through a valley between pastel mountains",
  deskMacs: "A Mac mini and a Mac Studio side by side on a dark desk under two displays",
} as const satisfies Record<keyof typeof photoData, string>;

export type PhotoName = keyof typeof photos;

/** Picks the smallest pre-built width that covers the slot. `src` is `/photos/<name>`. */
const localLoader: ImageLoader = ({ src, width }) => {
  const { widths } = photoData[src.slice(8) as PhotoName];
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return `${src}-${w}.webp`;
};

/**
 * Fills its (relative, sized) parent. `position` maps to object-position,
 * so each slot can frame the subject without a separate crop. `className`
 * styles the whole layer (preview and photo), e.g. a blur or a scale.
 */
export function Photo({
  name,
  sizes,
  position,
  eager,
  alt,
  className,
  imgClassName,
}: {
  name: PhotoName;
  sizes: string;
  position?: string;
  eager?: boolean;
  /** Override the default alt; pass "" when the photo is decorative. */
  alt?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <span
      className={cn("absolute inset-0 block bg-cover bg-no-repeat", className)}
      style={{ backgroundImage: `url("${photoData[name].blur}")`, backgroundPosition: position ?? "50% 50%" }}
    >
      <Image
        loader={localLoader}
        src={`/photos/${name}`}
        alt={alt ?? photos[name]}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        onLoad={(e) => e.currentTarget.setAttribute("data-loaded", "")}
        className={cn(
          "object-cover",
          // the first screen's photo paints as it arrives; the rest wait for a full decode, then fade in
          !eager && "opacity-0 transition-opacity duration-700 ease-out data-loaded:opacity-100 motion-reduce:transition-none",
          imgClassName,
        )}
        style={position ? { objectPosition: position } : undefined}
      />
    </span>
  );
}

/** A photo with a tiny circular crop, for list rows. */
export function PhotoDot({ name, className }: { name: PhotoName; className?: string }) {
  return (
    <span className={cn("relative block size-8 shrink-0 overflow-hidden rounded-full bg-sand-3", className)}>
      <Photo name={name} sizes="48px" alt="" />
    </span>
  );
}
