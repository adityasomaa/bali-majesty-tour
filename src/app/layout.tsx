import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { UIProvider } from "@/components/shared/UIProvider";
import { ConsentProvider } from "@/components/shared/ConsentProvider";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { SITE_URL } from "@/lib/seo";

/**
 * The root only holds what every preview shares: the UI state (so Lenis can
 * stop while a popup is open), consent, and Lenis itself. Each preview's own
 * layout adds its fonts, palette, header, footer, loaders and cookie banner,
 * because those look different in each of the three directions.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Bali Majesty Tour", template: "%s — Bali Majesty Tour" },
  description:
    "Private Bali tours, honeymoon packages, Nusa Penida trips, ATV rides and car hire with an English-speaking driver.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <UIProvider>
          <ConsentProvider>
            <SmoothScroll />
            {children}
          </ConsentProvider>
        </UIProvider>
      </body>
    </html>
  );
}
