import type { Metadata } from "next";
import { getLegal } from "@/content";
import { LegalPage } from "@/previews/p2/LegalPage";

export const metadata: Metadata = { title: getLegal("privacy").title, description: getLegal("privacy").intro.slice(0, 160) };

export default function PrivacyPage() {
  return <LegalPage slug="privacy" />;
}
