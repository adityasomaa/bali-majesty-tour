import type { Metadata } from "next";
import { getLegal } from "@/content";
import { Legal } from "@/previews/p1/Legal";
import { CookieSettingsButton } from "@/previews/p1/client";
import { pic } from "@/previews/p1/data";

const doc = getLegal("privacy");

export const metadata: Metadata = { title: doc.title, description: doc.intro.slice(0, 160) };

export default function PrivacyPage() {
  return (
    <Legal doc={doc} image={pic("lovina-wild-dolphin-tour", 0)}>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[var(--p1-alt)] p-6">
        <p className="text-[15px] font-semibold">Change what this site may store on your device.</p>
        <CookieSettingsButton className="p1-btn p1-btn--dark">Cookie settings</CookieSettingsButton>
      </div>
    </Legal>
  );
}
