import type { ReactNode } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { PreviewShell } from "@/components/shared/PreviewShell";
import { Header } from "@/previews/p2/Header";
import { Footer } from "@/previews/p2/Footer";
import { CtaBlock } from "@/previews/p2/CtaBlock";
import "./theme.css";

const satoshi = localFont({
  src: "../../fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Bali Majesty Tour — Private Bali tours", template: "%s — Bali Majesty Tour" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <PreviewShell theme="p2" base="/preview-2" className={satoshi.variable}>
      <Header />
      <main id="main">{children}</main>
      <CtaBlock />
      <Footer />
    </PreviewShell>
  );
}
