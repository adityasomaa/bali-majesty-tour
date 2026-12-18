import type { Metadata } from "next";
import { LegalPage } from "@/previews/p3/Legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Bali Majesty Tour uses your information, and your cookie settings.",
};

export default function PrivacyPage() {
  return <LegalPage slug="privacy" />;
}
