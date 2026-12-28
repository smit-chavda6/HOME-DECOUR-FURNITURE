"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  HelpCircle,
  Home,
  LayoutDashboard,
  Mail,
  Megaphone,
  Package,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const groups = [
  {
    label: "Shop",
    links: [
      { href: "/", label: "Dashboard", icon: LayoutDashboard },
      { href: "/products", label: "Products", icon: Package },
      { href: "/orders", label: "Orders", icon: ShoppingCart },
      { href: "/customers", label: "Customers", icon: Users },
      { href: "/messages", label: "Messages", icon: Mail },
    ],
  },
  {
    label: "Website",
    links: [
      { href: "/content/home", label: "Home page", icon: Home },
      { href: "/content/banner", label: "Announcement", icon: Megaphone },
      { href: "/content/blog", label: "Blog", icon: FileText },
      { href: "/content/faq", label: "FAQ", icon: HelpCircle },
      { href: "/settings", label: "Store settings", icon: Settings },
    ],
  },
  {
    label: "Security",
    links: [{ href: "/admins", label: "Admins & log", icon: ShieldCheck }],
  },
];

export function SideNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-6 lg:overflow-y-auto lg:pb-4">
      {groups.map((group) => (
        <div key={group.label} className="contents lg:block">
          <p className="hidden px-3 pb-1.5 text-[0.8125rem] font-medium text-accent-ink/55 lg:block">{group.label}</p>
          <ul className="contents lg:block lg:space-y-0.5">
            {group.links.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <li key={href} className="shrink-0">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded px-3 py-2.5 text-[0.9375rem] whitespace-nowrap transition-colors",
                      active
                        ? "bg-accent-ink font-semibold text-accent"
                        : "text-accent-ink/85 hover:bg-accent-ink/10 hover:text-accent-ink",
                    )}
                  >
                    <Icon className="size-4 shrink-0 opacity-80" aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
