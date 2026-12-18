import {
  business,
  categories,
  getTour,
  nusaHub,
  pages,
  toursIn,
  tours,
  type CategoryKey,
  type Tour,
} from "@/content";

import { PHOTO as BASE_PHOTO } from "./base";

export { BASE, href } from "./base";
export const PHOTO = {
  ...BASE_PHOTO,
  about: (pages["about-us"] as unknown as { image?: string }).image ?? null,
} as const;

/** Card titles drop the parenthetical ("(Include All Tickets Entrance)"). */
export function shortTitle(t: Tour | string): string {
  const s = typeof t === "string" ? t : t.title;
  return s.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

export function catTitle(key: CategoryKey): string {
  return categories.find((c) => c.key === key)?.title ?? key;
}

/** The glass chip on a tour photo card: where it goes. */
export function placeChip(t: Tour): string {
  const d = t.destinations.slice(0, 2).join(", ");
  return d || catTitle(t.categories[0] ?? "day-tours");
}

/** "From IDR 400K" style for chips. */
export function priceChip(t: Tour): string {
  const a = t.price.amount;
  if (a == null) return "Price on request";
  const v = a >= 1_000_000 ? `${(a / 1_000_000).toFixed(a % 1_000_000 ? 2 : 0).replace(/0$/, "")}M` : `${Math.round(a / 1000)}K`;
  return `From IDR ${v}`;
}

/** First image of the first tour in a category (category cards). */
export function categoryImage(key: CategoryKey): string | null {
  const list = toursIn(key);
  const pick: Record<string, string> = {
    "bali-tour-packages": "bali-tour-package-5days-4nights",
    honeymoon: "bali-honeymoon-6-days-5-nights",
    "nusa-penida": "west-nusa-penida-tour",
    "day-tours": "ubud-kintamani-tour",
    activities: "mount-batur-sunrise-trekking",
    atv: "bali-atv-ride",
    "multi-day": "bali-tour-package-4-days",
    "car-hire": "bali-private-car-hire",
  };
  return (getTour(pick[key] ?? "") ?? list[0])?.image ?? null;
}

/** Category → the matching page copy on the current site. */
export const categoryPage: Partial<Record<CategoryKey, string>> = {
  "bali-tour-packages": "bali-tour-packages",
  "multi-day": "multi-day-tour-tickets",
  honeymoon: "bali-honeymoon-tour-packages",
  "day-tours": "popular-tour-in-bali",
  activities: "bali-activity",
  atv: "best-atv-adventure-in-bali",
  "car-hire": "rates-vehicles",
};

/** Real reviews only, shortest-readable first. */
export type Review = { name: string; date?: string; text: string; tour?: string };
export function allReviews(): Review[] {
  const out: Review[] = [];
  for (const t of tours) for (const r of t.reviews) out.push({ name: r.name, date: r.date, text: r.text, tour: shortTitle(t) });
  for (const r of nusaHub.reviews) out.push({ name: r.name, date: r.date, text: r.text, tour: "Nusa Penida tour" });
  return out;
}
export function pickReviews(n: number, offset = 0): Review[] {
  return allReviews()
    .filter((r) => r.text.length >= 140 && r.text.length <= 340)
    .slice(offset, offset + n);
}

const cancellation =
  "If a confirmed booking is cancelled within one month before your arrival, a 50% cancellation fee applies. A no-show on the confirmed date is charged 100% of the tour price.";

export const homeFaq: { q: string; a: string }[] = [
  {
    q: "Do you pick me up from my hotel?",
    a: "Yes, for most tours. The driver collects you from your hotel or the airport in Kuta, Sanur, Seminyak, Legian, Canggu, Jimbaran, Nusa Dua, Ubud, Denpasar and nearby areas, and brings you back at the end of the day. Each tour page lists its own pick-up details; Nusa Penida trips meet at Sanur harbour.",
  },
  {
    q: "How can I pay?",
    a: `You can pay a 30% deposit or book now and pay when you arrive in Bali (bookings of more than 3 days need a 50% deposit). We accept ${business.payment.join(", ").toLowerCase()}.`,
  },
  {
    q: "Can I plan my own private day?",
    a: "Yes. Hire a car with an English-speaking driver and choose your own destinations for the day, without a fixed itinerary. Every tour can also be adjusted to what you want.",
  },
  { q: "What is your cancellation policy?", a: cancellation },
  {
    q: "How do the Nusa Penida trips work?",
    a: `We run ${toursIn("nusa-penida").length} Nusa Penida and Lembongan trips, from day tours to 3 days, 2 nights. Most include the return fast boat from Sanur, a private car with a driver who doubles as guide and photographer, entrance tickets and lunch.`,
  },
  {
    q: "What does car hire include?",
    a: "A private air-conditioned car, an English-speaking driver, fuel and parking, bottled water and up to 10 hours of service. Full-day hire with a driver starts at IDR 650,000 per car.",
  },
];

/** Read time from word count, rounded up. */
export function readTime(words: string[]): string {
  const n = words.join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.ceil(n / 220))} Min read`;
}

export function fmtDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/** Options for the enquiry form's tour Listbox (built on the server, passed down). */
export const tourOptions = tours.map((t) => ({ value: t.title, label: shortTitle(t) }));
