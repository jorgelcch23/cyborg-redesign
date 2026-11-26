"use client";

import Image, { type ImageLoader } from "next/image";
import { cutoutData } from "./photo-data";

/*
 * Art on a transparent background (the v6 cyborg head), cut by
 * `npm run images` into a few WebP widths in public/cutouts, trimmed to its
 * edges. Unlike Photo it does not fill a frame: it keeps its own shape and
 * sits straight on the page.
 */
export type CutoutName = keyof typeof cutoutData;

const PREFIX = "/cutouts/";

const loader: ImageLoader = ({ src, width }) => {
  const { widths } = cutoutData[src.slice(PREFIX.length) as CutoutName];
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return `${src}-${w}.webp`;
};

export function Cutout({
  name,
  alt,
  sizes,
  eager,
  className,
}: {
  name: CutoutName;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const { width, height } = cutoutData[name];
  return (
    <Image
      loader={loader}
      src={`${PREFIX}${name}`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={className}
    />
  );
}
