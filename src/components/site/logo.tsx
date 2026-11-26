import { cn } from "@/lib/cn";

/**
 * The Cyborg mark: a human profile on the left, three machine bars on
 * the right. Traced from the official mark (cyborg7.com/assets/cyborg-mark.png)
 * so it stays crisp at any size and takes `currentColor`.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="18 5 92 118" className={cn("h-5 w-auto", className)} aria-hidden fill="currentColor">
      <path d="M67 7L62.5 7.5L48.5 9.5L42.3 11.5L38.3 13.5L35.4 15.5L33.0 17.5L31.2 19.5L29.9 21.5L28.5 23.5L27.5 25.5L26.8 27.5L26.0 29.5L25.2 31.5L25.0 33.5L24.5 35.5L24.1 37.5L24.0 39.5L23.9 41.5L23.9 43.5L23.9 45.5L23.9 47.5L23.9 49.5L24.0 51.5L24.1 53.5L24.4 55.5L24.8 57.5L25.0 59.5L21.8 61.5L20.1 63.5L19.9 65.5L20.0 67.5L20.2 69.5L20.7 71.5L21.0 73.5L21.2 75.5L21.8 77.5L22.1 79.5L22.9 81.5L23.5 83.5L24.7 85.5L26.7 87.5L30.8 89.5L31.4 91.5L32.1 93.5L33.0 95.5L33.9 97.5L34.9 99.5L35.9 101.5L37.0 103.5L38.1 105.5L39.6 107.5L41.0 109.5L42.9 111.5L44.9 113.5L47.2 115.5L50.5 117.5L55.2 119.5L55.2 121L67 121Z" />
      <rect x="79" y="9" width="9" height="109" />
      <rect x="99" y="25" width="9" height="78" />
    </svg>
  );
}

/** The mark on a rounded ink tile, as it appears in the app. */
export function LogoTile({ className }: { className?: string }) {
  return (
    <span className={cn("inline-grid size-6 shrink-0 place-items-center rounded-[7px] bg-ink text-white", className)}>
      <LogoMark className="h-[62%]" />
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)}>
      <LogoMark />
      <span className="font-display text-[19px] leading-none font-semibold tracking-[-0.03em]">Cyborg</span>
    </span>
  );
}
