import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { ProductSummary } from "@/lib/data/products";
import { categories } from "@/lib/site";
import { cn, formatPrice } from "@/lib/utils";
import { AddToCartButton } from "./add-to-cart-button";
import { WishlistButton } from "./wishlist-button";

type ProductCardProps = {
  product: ProductSummary;
  /** Passed to next/image so the browser downloads the right width. */
  sizes?: string;
  className?: string;
};

const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.label.replace(/s$/, "") ?? slug;

/**
 * A product in a grid: picture on a concrete-tinted ground, then name,
 * one plain line about it, and the price in teak. No card box around it.
 */
export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw",
  className,
}: ProductCardProps) {
  const href = `/shop/${product.slug}`;
  const lowNote = !product.inStock ? "Sold out" : product.badge;

  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded bg-surface-2">
        {product.image && (
          <Image
            src={product.image}
            alt=""
            fill
            sizes={sizes}
            className={cn("object-cover", !product.inStock && "opacity-50 grayscale")}
          />
        )}

        {lowNote && (
          <span
            className={cn(
              "absolute top-3 left-3 rounded-sm px-2.5 py-1 text-[0.8125rem] font-semibold",
              product.inStock ? "bg-surface text-ink" : "bg-ink text-bg",
            )}
          >
            {lowNote}
          </span>
        )}

        {/* These sit above the stretched link so they stay clickable. */}
        <div className="absolute top-3 right-3 z-10">
          <WishlistButton product={product} />
        </div>
        {product.inStock && (
          <div className="absolute right-3 bottom-3 z-10">
            <AddToCartButton product={product} />
          </div>
        )}
      </div>

      <h3 className="mt-3.5 text-[1.0625rem] leading-snug font-semibold">
        {/* The ::after pseudo-element stretches this link over the whole card. */}
        <Link href={href} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 text-[0.9375rem] text-muted">
        <span>{categoryName(product.category)}</span>
        {product.has3d && <span>Place it in your room</span>}
        {product.ratingCount > 0 && (
          <span className="inline-flex items-center gap-1 tabular-nums" aria-label={`Rated ${product.rating.toFixed(1)} out of 5`}>
            <Star className="size-3.5 fill-teak text-teak" aria-hidden />
            {product.rating.toFixed(1)}
          </span>
        )}
      </p>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 tabular-nums">
        <span className="text-[1.0625rem] font-bold text-teak">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <span className="text-sm text-muted line-through">
            <span className="sr-only">was </span>
            {formatPrice(product.originalPrice)}
          </span>
        )}
      </p>
    </article>
  );
}

/** Placeholder shown while a grid of cards is loading. */
export function ProductCardSkeleton() {
  return (
    <div aria-hidden>
      <div className="aspect-[4/5] animate-pulse rounded bg-surface-2" />
      <div className="mt-4 h-5 w-3/4 animate-pulse rounded-sm bg-surface-2" />
      <div className="mt-2 h-4 w-1/2 animate-pulse rounded-sm bg-surface-2" />
      <div className="mt-3 h-4 w-20 animate-pulse rounded-sm bg-surface-2" />
    </div>
  );
}
