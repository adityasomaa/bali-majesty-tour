import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { PreviewShell } from "@/components/shared/PreviewShell";
import { Header } from "@/previews/p1/Header";
import { Footer } from "@/previews/p1/Footer";
import "./theme.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Bali Majesty Tour — Private Bali Tours", template: "%s — Bali Majesty Tour" },
  description:
    "Private Bali day tours, multi-day packages, honeymoon trips, Nusa Penida tours, ATV rides and car hire with an English-speaking driver.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <PreviewShell theme="p1" base="/preview-1" className={jakarta.variable}>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </PreviewShell>
  );
}
