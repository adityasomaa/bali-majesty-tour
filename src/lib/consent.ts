/* =============================================================================
   COOKIE / STORAGE CONSENT — a working switch, not a notice.
     accepted  the enquiry form remembers what you typed, in this browser only.
     declined  nothing is written, and anything already written is deleted.
   There is no analytics or advertising pixel, so neither is offered.
   ========================================================================== */

export type ConsentValue = "accepted" | "declined";
export type ConsentState = ConsentValue | "unset";

const KEY = "bmt.consent.v1";
export const CONSENT_EVENT = "bmt:consent";

/** Wiped the moment consent is withdrawn. */
const OWNED_KEYS = ["bmt.enquiry-draft.v1"];

export function readConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw === "accepted" || raw === "declined" ? raw : "unset";
  } catch {
    // Private mode or blocked site data. "Not asked, and cannot store anyway."
    return "unset";
  }
}

export function writeConsent(value: ConsentValue): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, value);
    if (value === "declined") {
      for (const key of OWNED_KEYS) window.localStorage.removeItem(key);
      clearAnalyticsCookies();
    }
  } catch {
    /* nothing was stored either, which is consistent */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

/** _ga and _ga_<stream>, set by Google on the bare domain and on the host. */
function clearAnalyticsCookies(): void {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0]?.trim() ?? "")
    .filter((n) => n === "_ga" || n.startsWith("_ga_"));
  const host = window.location.hostname;
  for (const name of names) {
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

export function storageAllowed(): boolean {
  return readConsent() === "accepted";
}
