import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { PreviewShell } from "@/components/shared/PreviewShell";
import { Header } from "@/previews/p3/Header";
import { Footer } from "@/previews/p3/Footer";
import "./theme.css";

const general = localFont({
  src: "../../fonts/GeneralSans-Variable.woff2",
  variable: "--font-general",
  weight: "200 700",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Bali Majesty Tour — Private Bali Tours", template: "%s — Bali Majesty Tour" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <PreviewShell theme="p3" base="/preview-3" className={`${general.variable} ${inter.variable}`}>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </PreviewShell>
  );
}
