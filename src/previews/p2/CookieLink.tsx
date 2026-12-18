"use client";

import { useConsent } from "@/components/shared/ConsentProvider";

export function CookieLink({ className, label = "Cookie settings" }: { className?: string; label?: string }) {
  const { reopen } = useConsent();
  return (
    <button type="button" onClick={reopen} className={`cursor-pointer text-left ${className ?? ""}`}>
      {label}
    </button>
  );
}
