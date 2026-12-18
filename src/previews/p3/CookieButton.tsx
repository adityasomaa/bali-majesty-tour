"use client";

import { useConsent } from "@/components/shared/ConsentProvider";

export function CookieButton() {
  const { reopen } = useConsent();
  return (
    <button type="button" onClick={reopen} className="p3-btn p3-btn--primary">
      <span>Cookie settings</span>
      <span className="p3-dot" aria-hidden="true" />
    </button>
  );
}
