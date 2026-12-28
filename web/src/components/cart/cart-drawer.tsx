"use client";

import Image from "next/image";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { Minus, Plus, X } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatPrice } from "@/lib/utils";
import { selectSubtotal, useCart } from "@/stores/cart";

/** Slide-in cart, mounted once in the root layout. */
export function CartDrawer() {
  const hydrated = useHydrated();
  const isOpen = useCart((state) => state.isOpen);
  const open = useCart((state) => state.open);
  const close = useCart((state) => state.close);
  const items = useCart((state) => state.items);
  const subtotal = useCart(selectSubtotal);
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);

  const visibleItems = hydrated ? items : [];

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(next) => (next ? open() : close())}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[min(27rem,100vw)] flex-col border-l border-line bg-bg"
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <Dialog.Title className="font-display text-2xl">
              Your cart
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close cart"
              className={buttonStyles({ variant: "ghost", size: "icon" })}
            >
              <X aria-hidden />
            </Dialog.Close>
          </div>

          {visibleItems.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="font-display text-2xl">Your cart is empty</p>
              <p className="max-w-xs text-sm text-muted">
                Add a piece you like and it will wait here until you are ready.
              </p>
              <Link
                href="/shop"
                onClick={close}
                className={buttonStyles({ className: "mt-2" })}
              >
                Browse furniture
              </Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                {visibleItems.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded bg-surface-2">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={close}
                        className="truncate font-semibold hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-[0.9375rem] font-bold text-teak tabular-nums">
                        {formatPrice(item.price)}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex h-9 items-center rounded border-[1.5px] border-line">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => setQuantity(item.id, item.quantity - 1)}
                            className="grid h-full w-8 place-items-center hover:bg-surface-2"
                          >
                            <Minus className="size-3.5" aria-hidden />
                          </button>
                          <span
                            className="w-7 text-center text-sm tabular-nums"
                            aria-label={`Quantity ${item.quantity}`}
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => setQuantity(item.id, item.quantity + 1)}
                            className="grid h-full w-8 place-items-center hover:bg-surface-2"
                          >
                            <Plus className="size-3.5" aria-hidden />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => remove(item.id)}
                          className="text-sm text-muted underline underline-offset-4 hover:text-madder"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-line px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">Subtotal</span>
                  <span className="text-2xl font-bold tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  Delivery and 18% GST are added at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={close}
                  className={buttonStyles({ size: "lg", className: "mt-4 w-full" })}
                >
                  Checkout
                </Link>
                <Button
                  variant="ghost"
                  onClick={close}
                  className="mt-2 w-full"
                >
                  Continue shopping
                </Button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
