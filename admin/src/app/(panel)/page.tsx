import type { Metadata } from "next";
import Link from "next/link";
import { Greeting, RevenueChart, StatusBars } from "@/components/panel/charts";
import { OrderStatus } from "@/components/panel/order-status";
import { StatStrip } from "@/components/panel/ui";
import { requireAdmin } from "@/lib/auth";
import { getDailySeries, getDashboardStats, getLowStock, getOrders } from "@/lib/data/shop";
import { ORDER_STATUSES, orderStatusLabel } from "@/lib/order-status";
import { formatDate, formatPrice, orderNumber, shopUrl } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

const panel = "rounded border border-line bg-surface p-5 sm:p-6";
const link = "text-sm font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2";

export default async function DashboardPage() {
  const admin = await requireAdmin();
  const [stats, recent, series, low] = await Promise.all([
    getDashboardStats(),
    getOrders({ limit: 6 }),
    getDailySeries(30),
    getLowStock(5),
  ]);

  const toShip = (stats.byStatus.placed ?? 0) + (stats.byStatus.confirmed ?? 0);
  const statusRows = ORDER_STATUSES.map((s) => ({
    label: orderStatusLabel[s],
    value: stats.byStatus[s] ?? 0,
    href: `/orders?status=${s}`,
  }));

  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6">
        <Greeting name={admin.name.split(" ")[0]}>
          {toShip > 0 ? (
            <Link href="/orders?status=placed" className="font-semibold text-accent underline underline-offset-4">
              {toShip} {toShip === 1 ? "order is" : "orders are"} waiting to ship.
            </Link>
          ) : (
            "Nothing is waiting to ship."
          )}
        </Greeting>
        <div className="flex flex-wrap gap-2">
          <a
            href={shopUrl("/")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded border-[1.5px] border-accent px-4 text-[0.9375rem] font-semibold text-accent hover:bg-accent/[0.06]"
          >
            View the shop
          </a>
          <Link
            href="/products/new"
            className="inline-flex h-11 items-center rounded bg-accent px-4 text-[0.9375rem] font-semibold text-accent-ink hover:bg-accent-2"
          >
            Add a product
          </Link>
        </div>
      </header>

      <StatStrip
        items={[
          { label: "Sales, last 30 days", value: formatPrice(stats.revenue30d) },
          { label: "Orders, last 30 days", value: stats.orders30d },
          { label: "Running low", value: `${stats.lowStock} ${stats.lowStock === 1 ? "piece" : "pieces"}`, tone: stats.lowStock > 0 ? "warn" : "default" },
          { label: "Customers", value: stats.users },
        ]}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <section className={panel}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-sans text-lg font-bold tracking-normal">Sales per day</h2>
            <p className="text-sm text-muted">Last 30 days, cancelled orders left out</p>
          </div>
          <div className="mt-5">
            <RevenueChart data={series} />
          </div>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted hover:text-ink">Show as a table</summary>
            <div className="mt-3 max-h-64 overflow-auto rounded border border-line">
              <table className="w-full text-left text-sm">
                <thead className="sticky top-0 bg-surface-2 text-muted">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Day</th>
                    <th className="px-3 py-2 text-right font-semibold">Orders</th>
                    <th className="px-3 py-2 text-right font-semibold">Sales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {[...series].reverse().map((d) => (
                    <tr key={d.date}>
                      <td className="px-3 py-1.5">{formatDate(`${d.date}T00:00:00Z`)}</td>
                      <td className="px-3 py-1.5 text-right tabular-nums">{d.orders}</td>
                      <td className="px-3 py-1.5 text-right tabular-nums">{formatPrice(d.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <div className="space-y-6">
          <section className={panel}>
            <div className="flex items-baseline justify-between">
              <h2 className="font-sans text-lg font-bold tracking-normal">Running low</h2>
              <Link href="/products" className={link}>Update stock</Link>
            </div>
            {low.length === 0 ? (
              <p className="mt-3 text-sm text-muted">Every active piece has more than 3 in stock.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {low.map((p) => (
                  <li key={p.id} className="flex justify-between gap-4 py-2.5 text-[0.9375rem]">
                    <Link href={`/products/${p.id}`} className="truncate hover:underline">{p.name}</Link>
                    <span className="font-bold text-danger tabular-nums">{p.stock}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className={panel}>
            <h2 className="font-sans text-lg font-bold tracking-normal">Orders by status</h2>
            <p className="mt-1 text-sm text-muted">All time. Select a row to see those orders.</p>
            <div className="mt-5">
              <StatusBars rows={statusRows} />
            </div>
          </section>
        </div>
      </div>

      <section className={panel}>
        <div className="flex items-baseline justify-between">
          <h2 className="font-sans text-lg font-bold tracking-normal">Latest orders</h2>
          <Link href="/orders" className={link}>All orders</Link>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-[0.9375rem]">
            <thead className="text-sm text-muted">
              <tr className="border-b border-line">
                <th className="py-3 pr-4 font-semibold">Order</th>
                <th className="py-3 pr-4 font-semibold">Customer</th>
                <th className="py-3 pr-4 font-semibold">Date</th>
                <th className="py-3 pr-4 font-semibold">Total</th>
                <th className="py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {recent.map((order) => (
                <tr key={order.id} className="hover:bg-surface-2">
                  <td className="py-3 pr-4 font-semibold">
                    {orderNumber(order.id)}
                  </td>
                  <td className="py-3 pr-4">{order.fullName}</td>
                  <td className="py-3 pr-4 text-muted">{formatDate(order.createdAt)}</td>
                  <td className="py-3 pr-4 tabular-nums">{formatPrice(order.total)}</td>
                  <td className="py-3">
                    <OrderStatus status={order.status} />
                  </td>
                </tr>
              ))}
              {recent.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-muted">
                    No orders yet. They will appear here as soon as someone buys.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
