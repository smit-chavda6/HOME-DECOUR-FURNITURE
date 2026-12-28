"use client";

import { Plus } from "lucide-react";
import type { ProductSummary } from "@/lib/data/products";
import { useCart } from "@/stores/cart";

/** Small square quick-add button shown on product cards. */
export function AddToCartButton({ product }: { product: ProductSummary }) {
  const add = useCart((state) => state.add);

  return (
    <button
      type="button"
      disabled={!product.inStock}
      aria-label={`Add ${product.name} to cart`}
      onClick={() =>
        add({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
        })
      }
      className="grid size-10 place-items-center rounded bg-accent text-accent-ink transition-colors hover:bg-accent-hover disabled:pointer-events-none disabled:opacity-40"
    >
      <Plus className="size-5" aria-hidden />
    </button>
  );
}
