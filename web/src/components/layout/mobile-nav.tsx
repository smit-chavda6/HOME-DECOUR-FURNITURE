"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { mainNav } from "@/lib/site";

const extraLinks = [
  { label: "All furniture", href: "/shop" },
  { label: "About us", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Saved pieces", href: "/wishlist" },
  { label: "Account", href: "/account" },
  { label: "FAQ", href: "/faq" },
];

/** Slide-in menu for small screens. Hidden from lg upwards, where the header shows the links. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className={buttonStyles({
          variant: "ghost",
          size: "icon",
          className: "-ml-2 lg:hidden",
        })}
      >
        <Menu aria-hidden />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 flex w-[min(21rem,88vw)] flex-col overflow-y-auto bg-bg p-6"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-xl">
              Home Decor
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className={buttonStyles({ variant: "ghost", size: "icon" })}
            >
              <X aria-hidden />
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile" className="mt-8">
            <ul className="divide-y divide-line border-y border-line">
              {[...mainNav, ...extraLinks].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-lg font-medium transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-auto pt-8 text-sm text-muted">Furniture from our Ahmedabad workshop. Place any piece in your room before you buy.</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
