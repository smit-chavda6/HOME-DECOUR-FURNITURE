import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Young_Serif } from "next/font/google";
import "./globals.css";

// Same type as the shop: Young Serif headings, Hanken Grotesk for everything else.
const display = Young_Serif({ variable: "--font-display-face", subsets: ["latin"], weight: "400" });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"] });

// Every page is rendered per request, so each one gets the fresh CSP nonce
// from proxy.ts (static HTML could not carry it) and is never cached.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · HD Admin" },
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
