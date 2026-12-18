import type { Metadata } from "next";
import { getLegal } from "@/content";
import { LegalPage } from "@/previews/p2/LegalPage";

export const metadata: Metadata = { title: getLegal("terms").title, description: getLegal("terms").intro.slice(0, 160) };

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
