import Link from "next/link";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  title: React.ReactNode;
  /** Kept for older callers; not shown. Labels above headings are not part of this design. */
  eyebrow?: string;
  description?: string;
  crumbs?: Crumb[];
  align?: "left" | "center";
  children?: React.ReactNode;
};

/** The heading block at the top of every inner page: crumbs, title, one sentence, a rule. */
export function PageHeader({ title, description, crumbs, align = "left", children }: PageHeaderProps) {
  return (
    <header className={cn("container-page pt-10 sm:pt-14", align === "center" && "text-center")}>
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className={cn("flex flex-wrap items-center gap-2 text-sm text-muted", align === "center" && "justify-center")}>
            <li>
              <Link href="/" className="hover:text-ink hover:underline">Home</Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden className="text-line">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-ink hover:underline">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="text-ink">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1
        className={cn(
          "text-[clamp(2.5rem,5vw,4rem)] leading-[1.04]",
          align === "center" && "mx-auto max-w-4xl",
        )}
      >
        {title}
      </h1>
      {description && (
        <p className={cn("mt-4 max-w-2xl text-lg leading-relaxed text-muted", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
      {children}
      <div aria-hidden className="mt-10 mb-10 h-px bg-line" />
    </header>
  );
}
