import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for every admin page in the "Made in Ahmedabad"
 * look: a page header, a strip of figures, initials, empty states and
 * section panels. Server-safe (no client JavaScript).
 */

/**
 * The header at the top of every page: a serif title, one sentence, and
 * actions on the right, over a hairline rule.
 */
export function PageHero({
  title,
  accent,
  description,
  children,
  className,
}: {
  /** Kept for older callers; not shown. */
  icon?: LucideIcon;
  /** Kept for older callers; not shown. Labels above titles are not part of this design. */
  eyebrow?: string;
  title: string;
  /** Extra words that finish the title. Shown in the same style as the title. */
  accent?: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6", className)}>
      <div className="min-w-0">
        <h1 className="text-[2rem] leading-[1.08] text-ink sm:text-[2.5rem]">
          {title}
          {accent && <> {accent}</>}
        </h1>
        {description && <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

/** One connected strip of figures under a page header. */
export function StatStrip({
  items,
}: {
  items: { label: string; value: React.ReactNode; tone?: "default" | "accent" | "good" | "warn" }[];
}) {
  const tone = { default: "text-ink", accent: "text-teak", good: "text-sage", warn: "text-danger" };
  return (
    <dl className="mb-7 grid grid-cols-2 rounded border border-line bg-surface sm:grid-cols-4">
      {items.map((it, i) => (
        <div
          key={it.label}
          className={cn(
            "px-5 py-4",
            i % 2 === 1 && "border-l border-line",
            i >= 2 && "border-t border-line sm:border-t-0",
            i === 2 && "sm:border-l",
          )}
        >
          <dt className="text-sm text-muted">{it.label}</dt>
          <dd className={cn("mt-1 font-display text-[1.75rem] leading-none tabular-nums", tone[it.tone ?? "default"])}>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const AVATAR_TONES = ["bg-[#1e2b5c] text-[#eeeae0]", "bg-[#7a4a26] text-[#eeeae0]", "bg-[#dfe3ee] text-[#1e2b5c]", "bg-[#eddcc4] text-[#5a3415]"];

/** Initials on a small indigo, teak or tinted square; the colour is stable per name. */
export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials =
    name
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?";
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded text-xs font-semibold",
        AVATAR_TONES[hash % AVATAR_TONES.length],
        className,
      )}
    >
      {initials}
    </span>
  );
}

/** Empty state with a small line drawing of a room: an arch, a sofa, a lamp. */
export function EmptyState({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
      <svg viewBox="0 0 160 100" className="h-24 w-auto" fill="none" aria-hidden>
        <path d="M40 86V44a26 26 0 0 1 52 0v42z" fill="#e2dcce" />
        <g stroke="#8e8b84" strokeWidth="1.4" strokeLinecap="round">
          <path d="M10 86h140" />
          <path d="M132 86V40c0-14-12-22-24-18" />
          <path d="M96 30a12 10 0 0 1 24 0z" />
        </g>
        <rect x="46" y="62" width="40" height="18" rx="4" fill="#7a4a26" />
        <rect x="50" y="54" width="32" height="12" rx="4" fill="#8b5a33" />
      </svg>
      <p className="mt-4 font-display text-xl">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

/** A titled panel used inside forms and detail pages. */
export function SectionCard({
  title,
  description,
  children,
  className,
}: {
  /** Kept for older callers; not shown. */
  icon?: LucideIcon;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded border border-line bg-surface p-5 sm:p-6", className)}>
      {title && (
        <div className="mb-5">
          <h2 className="font-sans text-base font-bold tracking-normal">{title}</h2>
          {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
