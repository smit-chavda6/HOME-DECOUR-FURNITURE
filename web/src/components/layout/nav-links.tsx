"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

const linkStyles =
  "relative block py-2 text-[0.9375rem] font-medium transition-colors hover:text-accent";

/** Is this header link the page being shown? Category links also look at ?category=. */
function isActive(href: string, pathname: string, category: string | null) {
  const [path, query] = href.split("?");
  if (query) {
    return pathname === path && new URLSearchParams(query).get("category") === category;
  }
  return pathname === path || pathname.startsWith(`${path}/`);
}

/** Desktop navigation. The current section gets a short teak underline. */
export function NavLinks() {
  const pathname = usePathname();
  const category = useSearchParams().get("category");

  return (
    <ul className="flex items-center gap-7">
      {mainNav.map((item) => {
        const active = isActive(item.href, pathname, category);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                linkStyles,
                active
                  ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-teak"
                  : "text-ink/80",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Same links without highlighting, shown while the real ones load. */
export function NavLinksFallback() {
  return (
    <ul className="flex items-center gap-7">
      {mainNav.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={cn(linkStyles, "text-ink/80")}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
