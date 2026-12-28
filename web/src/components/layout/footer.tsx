import Link from "next/link";
import { getSettings } from "@/lib/data/content";
import { Logo } from "./header";
import { categories } from "@/lib/site";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All furniture", href: "/shop" },
      ...categories.map((c) => ({ label: c.label, href: `/shop?category=${c.slug}` })),
    ],
  },
  {
    title: "In your room",
    links: [
      { label: "Pieces you can place", href: "/ar" },
      { label: "Open the AR room", href: "/ar/live" },
      { label: "Saved pieces", href: "/wishlist" },
      { label: "Your account", href: "/account" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Journal", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export async function Footer() {
  const settings = await getSettings();
  const social = [
    { label: "Instagram", href: settings.instagram },
    { label: "Facebook", href: settings.facebook },
    { label: "YouTube", href: settings.youtube },
    { label: "Pinterest", href: settings.pinterest },
    { label: "WhatsApp", href: settings.whatsapp ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}` : "" },
  ].filter((s) => s.href);
  return (
    <footer className="mt-24 border-t border-line bg-surface lg:mt-32">
      <div className="container-page pt-14 pb-8 lg:pt-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              Furniture from our Ahmedabad workshop since 2014. Place any piece in your own room before you buy.
            </p>
            <address className="mt-6 space-y-1.5 text-[0.9375rem] not-italic">
              <p>{settings.address}</p>
              <p>
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-accent hover:underline">
                  {settings.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${settings.email}`} className="break-all hover:text-accent hover:underline">
                  {settings.email}
                </a>
              </p>
            </address>
            {social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem] font-semibold">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-sans text-[0.9375rem] font-bold tracking-normal">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[0.9375rem] text-ink/85 hover:text-accent hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {settings.name}. Made in Ahmedabad.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="hover:text-ink hover:underline">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-ink hover:underline">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
