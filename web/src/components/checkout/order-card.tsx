import Image from "next/image";
import type { Totals } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/stores/cart";

type OrderCardProps = {
  items: CartItem[];
  totals: Totals;
  /** On the review step the delivery address is shown too. */
  flipped: boolean;
  address: { name: string; lines: string } | null;
};

/** The order summary beside checkout, laid out like a workshop receipt. */
export function OrderCard({ items, totals, flipped, address }: OrderCardProps) {
  const count = items.reduce((n, i) => n + i.quantity, 0);

  return (
    <section aria-label="Order summary" className="rounded border border-line bg-surface">
      <div className="flex items-baseline justify-between border-b border-line px-6 py-4">
        <h2 className="font-sans text-[0.9375rem] font-bold tracking-normal">Your order</h2>
        <p className="text-sm text-muted">
          {count} {count === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <ul className="max-h-64 divide-y divide-line overflow-y-auto px-6">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-3">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-sm bg-surface-2">
              {item.image && <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />}
            </span>
            <span className="min-w-0 flex-1 text-[0.9375rem]">
              <span className="line-clamp-1">{item.name}</span>
              {item.quantity > 1 && <span className="text-sm text-muted">{item.quantity} × {formatPrice(item.price)}</span>}
            </span>
            <span className="text-[0.9375rem] tabular-nums">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <dl className="space-y-1.5 border-t border-line px-6 py-4 text-[0.9375rem] tabular-nums">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">GST (18%)</dt>
          <dd>{formatPrice(totals.tax)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-dashed border-line pt-3">
          <dt className="font-semibold">Total</dt>
          <dd className="text-2xl font-bold text-teak">{formatPrice(totals.total)}</dd>
        </div>
      </dl>

      {flipped && address && (
        <div className="border-t border-line px-6 py-4 text-[0.9375rem]">
          <p className="font-semibold">Delivering to {address.name}</p>
          <p className="mt-1 leading-relaxed text-muted">{address.lines}</p>
          <p className="mt-2 text-sm text-muted">Arrives in 7 to 14 business days, assembled by our team.</p>
        </div>
      )}
    </section>
  );
}
