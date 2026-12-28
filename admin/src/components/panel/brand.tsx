import { cn } from "@/lib/utils";

/** The shop's h-chair mark (same geometry as web/src/components/layout/logo-mark.tsx). */
export function BrandMark({ className, tone = "indigo" }: { className?: string; tone?: "indigo" | "cotton" }) {
  return (
    <svg viewBox="4 4 40 40" className={cn("size-8 shrink-0", className)} aria-hidden>
      <path
        d="M11.5 5H15a1.5 1.5 0 0 1 1.5 1.5V25H37a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 37 43h-3.5a1.5 1.5 0 0 1-1.5-1.5v-10H16.5v10A1.5 1.5 0 0 1 15 43h-3.5a1.5 1.5 0 0 1-1.5-1.5v-35A1.5 1.5 0 0 1 11.5 5z"
        fill={tone === "indigo" ? "#1e2b5c" : "#eeeae0"}
      />
      <path d="M20.5 18.5H36a2.5 2.5 0 0 1 0 5H20.5a2.5 2.5 0 0 1 0-5z" fill={tone === "indigo" ? "#7a4a26" : "#d39b68"} />
    </svg>
  );
}

/** "Home Decor" in the heading serif, with an "Admin" line. */
export function BrandName({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className="font-display text-[1.2rem] whitespace-nowrap">Home Decor</span>
      <span className="mt-1 text-[0.72rem] font-medium opacity-70">Admin</span>
    </span>
  );
}
