import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Young_Serif } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/layout/preloader";
import { preloaderSkipScript, themeInitScript } from "@/lib/inline-scripts";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

/*
 * Typography ("Made in Ahmedabad"):
 *  - Young Serif: a sturdy, slightly hand-cut serif for headings and big
 *    product names. One weight only; hierarchy comes from size.
 *  - Hanken Grotesk: plain, legible grotesque for everything else.
 */
const display = Young_Serif({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  openGraph: { siteName: site.name, locale: "en_IN", type: "website" },
  title: {
    default: `${site.name} — furniture you can place in your room`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#eeeae0",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <head>
        {/* Both run before the first paint: saved theme, and skip the intro for returning visitors. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + ";" + preloaderSkipScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Preloader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <ChatWidget />
      </body>
    </html>
  );
}
