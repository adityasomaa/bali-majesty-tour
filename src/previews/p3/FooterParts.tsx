"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { TLink } from "@/components/shared/Transition";
import { useConsent } from "@/components/shared/ConsentProvider";
import { whatsappLink } from "@/content/site";

export function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <TLink href={href} className="p3-flink" aria-current={pathname === href ? "page" : undefined}>
      {children}
    </TLink>
  );
}

export function CookieLink() {
  const { reopen } = useConsent();
  return (
    <button type="button" onClick={reopen} className="p3-flink text-left">
      Cookie settings
    </button>
  );
}

export function AskForm() {
  const [q, setQ] = useState("");
  const onAsk = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(q.trim() || undefined), "_blank", "noopener");
  };
  return (
    <form onSubmit={onAsk} className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-[var(--p3-dark3)] py-1.5 pl-5 pr-1.5">
      <label htmlFor="p3-ask" className="sr-only">
        Your question
      </label>
      <input
        id="p3-ask"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Type your question"
        className="min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder:text-white/50 focus:outline-none"
      />
      <button type="submit" className="p3-btn p3-btn--primary h-[40px] !px-5">
        <span>Ask</span>
        <span className="p3-dot" aria-hidden="true" />
      </button>
    </form>
  );
}
