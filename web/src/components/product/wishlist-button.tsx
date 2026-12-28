"use client";

import { Heart } from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import type { ProductSummary } from "@/lib/data/products";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/stores/wishlist";

type WishlistButtonProps = {
  product: ProductSummary;
  /** "icon" is the round button on cards; "full" is the labelled button on the product page. */
  variant?: "icon" | "full";
  className?: string;
};

export function WishlistButton({ product, variant = "icon", className }: WishlistButtonProps) {
  const hydrated = useHydrated();
  const saved = useWishlist((state) => state.items.some((i) => i.id === product.id));
  const toggle = useWishlist((state) => state.toggle);
  const active = hydrated && saved;

  if (variant === "full") {
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => toggle(product)}
        className={cn(
          "inline-flex h-[3.25rem] items-center justify-center gap-2 rounded border-[1.5px] border-line px-6 text-base font-semibold transition-colors hover:border-ink",
          className,
        )}
      >
        <Heart className={cn("size-4 transition-transform", active && "fill-madder text-madder")} aria-hidden />
        {active ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from saved pieces` : `Save ${product.name}`}
      onClick={() => toggle(product)}
      className={cn(
        "grid size-10 place-items-center rounded bg-surface/90 text-ink transition-colors hover:bg-surface",
        className,
      )}
    >
      <Heart className={cn("size-[1.125rem]", active && "fill-madder text-madder")} aria-hidden />
    </button>
  );
}
