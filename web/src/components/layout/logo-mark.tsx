import { cn } from "@/lib/utils";

/**
 * The Home Decor mark: a lowercase "h" that is also a chair seen from the
 * side, with a teak cushion on the seat.
 *
 * The geometry is exported so the loader can draw it; the favicon and app
 * icons (scripts/brand/icons.mjs) and the admin panel's brand.tsx match it.
 */
export const MARK = {
  /** back post, seat and front leg: the h */
  frame: "M11.5 5H15a1.5 1.5 0 0 1 1.5 1.5V25H37a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 37 43h-3.5a1.5 1.5 0 0 1-1.5-1.5v-10H16.5v10A1.5 1.5 0 0 1 15 43h-3.5a1.5 1.5 0 0 1-1.5-1.5v-35A1.5 1.5 0 0 1 11.5 5z",
  cushion: "M20.5 18.5H36a2.5 2.5 0 0 1 0 5H20.5a2.5 2.5 0 0 1 0-5z",
} as const;

export function LogoMark({
  className,
  title,
  tone = "theme",
}: {
  className?: string;
  title?: string;
  /** "cotton" is for indigo panels, which are dark in both themes. */
  tone?: "theme" | "cotton";
}) {
  return (
    <svg
      viewBox="4 4 40 40"
      className={cn("size-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={MARK.frame} fill={tone === "cotton" ? "var(--on-indigo)" : "var(--accent)"} />
      <path d={MARK.cushion} fill={tone === "cotton" ? "#d39b68" : "var(--teak)"} />
    </svg>
  );
}

/** "Home Decor" in the heading serif, with a small "Furniture" line under it. */
export function Wordmark({
  className,
  sub = true,
  tone = "ink",
}: {
  className?: string;
  sub?: boolean;
  tone?: "ink" | "white";
}) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className={cn("font-display text-[1.3rem] tracking-[-0.01em] whitespace-nowrap", tone === "white" ? "text-white" : "text-ink")}>
        Home Decor
      </span>
      {sub && (
        <span className={cn("mt-1 hidden text-[0.72rem] font-medium whitespace-nowrap sm:block", tone === "white" ? "text-white/65" : "text-muted")}>
          Furniture, Ahmedabad
        </span>
      )}
    </span>
  );
}
