import type { Metadata } from "next";
import { LegalPage } from "@/previews/p3/Legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Booking, payment, cancellation and car hire terms of Bali Majesty Tour.",
};

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
