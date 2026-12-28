"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductSummary } from "@/lib/data/products";
import { useCart } from "@/stores/cart";
import { WishlistButton } from "./wishlist-button";

/** Quantity picker with "Add to cart" and "Buy now" on the product page. */
export function PurchasePanel({ product, stock }: { product: ProductSummary; stock: number }) {
  const router = useRouter();
  const add = useCart((state) => state.add);
  const [quantity, setQuantity] = useState(1);
  const max = Math.min(stock, 10);

  const item = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.image,
  };

  if (stock <= 0) {
    return (
      <div className="space-y-4">
        <p className="rounded border-l-4 border-madder bg-surface px-4 py-3 text-[0.9375rem] font-medium">
          This piece is sold out right now.
        </p>
        <WishlistButton product={product} variant="full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex h-[3.25rem] items-center rounded border-[1.5px] border-line">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
            className="grid h-full w-12 place-items-center hover:bg-surface-2 disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="w-9 text-center font-semibold tabular-nums" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= max}
            onClick={() => setQuantity((q) => Math.min(q + 1, max))}
            className="grid h-full w-12 place-items-center hover:bg-surface-2 disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
        {stock <= 5 && (
          <p className="text-[0.9375rem] font-semibold text-madder">Only {stock} left</p>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button size="lg" className="min-w-48 flex-1" onClick={() => add(item, quantity)}>
          Add to cart
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="flex-1"
          onClick={() => {
            add(item, quantity, false);
            router.push("/checkout");
          }}
        >
          Buy now
        </Button>
        <WishlistButton product={product} variant="full" />
      </div>
    </div>
  );
}
