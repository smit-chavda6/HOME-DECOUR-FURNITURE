import { orderStatusLabel } from "@/lib/order-status";
import { cn } from "@/lib/utils";

// Calm, print-like tags: teak while it is with us, indigo on the road, green when done, madder for problems.
const tone: Record<string, string> = {
  pending_payment: "bg-[#f3e3c3] text-[#6b4510]",
  placed: "bg-teak-soft text-[#5a3415]",
  confirmed: "bg-teak-soft text-[#5a3415]",
  shipped: "bg-accent-soft text-accent",
  delivered: "bg-[#dcebd9] text-sage",
  cancelled: "bg-[#f3d9d5] text-danger",
};

/** A small tag showing where an order is. */
export function OrderStatus({ status }: { status: string }) {
  return (
    <span className={cn("inline-flex rounded-sm px-2.5 py-1 text-[0.8125rem] font-semibold", tone[status] ?? "bg-surface-2 text-ink")}>
      {orderStatusLabel[status] ?? status}
    </span>
  );
}

const paymentLabels: Record<string, string> = {
  cod: "Cash on delivery",
  razorpay: "Paid online",
  upi: "UPI",
  card: "Card",
  netbanking: "Net banking",
  crypto: "Crypto",
};

export function paymentLabel(method: string) {
  return paymentLabels[method] ?? (method || "—");
}
