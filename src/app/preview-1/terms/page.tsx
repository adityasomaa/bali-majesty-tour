import type { Metadata } from "next";
import { getLegal } from "@/content";
import { Legal } from "@/previews/p1/Legal";
import { pic } from "@/previews/p1/data";

const doc = getLegal("terms");

export const metadata: Metadata = { title: doc.title, description: doc.intro.slice(0, 160) };

export default function TermsPage() {
  return <Legal doc={doc} image={pic("tanah-lot-uluwatu-tour", 0)} />;
}
