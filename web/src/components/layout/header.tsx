import { Suspense } from "react";
import Link from "next/link";
import { User } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { site } from "@/lib/site";
import { CartButton } from "@/components/cart/cart-button";
import { LogoMark, Wordmark } from "./logo-mark";
import { MobileNav } from "./mobile-nav";
import { NavLinks, NavLinksFallback } from "./nav-links";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";
import { WishlistLink } from "./wishlist-link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={className ?? "flex items-center gap-3"}
    >
      <LogoMark className="size-9 text-ink" />
      <Wordmark />
    </Link>
  );
}

/** Full-width bar: logo, the five rooms, then search, theme, saved, account and cart. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          <MobileNav />
          <Logo />
        </div>

        <nav aria-label="Main" className="hidden lg:block">
          {/* The active link depends on the URL, which is only known per request. */}
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-0.5">
          <SearchDialog />
          <ThemeToggle />
          <WishlistLink />
          <Link
            href="/account"
            aria-label="Your account"
            className={buttonStyles({
              variant: "ghost",
              size: "icon",
              className: "hidden sm:inline-flex",
            })}
          >
            <User aria-hidden />
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
