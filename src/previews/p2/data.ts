import { business, carHire, categories, nusaHub, tours, toursIn, type Tour } from "@/content";

/** Photos picked once so every page uses the same strong landscapes. */
export const P = {
  hero: "https://balimajestytour.com/wp-content/uploads/2019/05/pura-ulun-danu-bratan-temple-hindu-temple-sunset-lake-bali.jpg",
  kelingking: "https://balimajestytour.com/wp-content/uploads/2019/01/Kelingking-Secret-Point-at-Penida-Island-1.jpg",
  kelingkingStairs: "https://balimajestytour.com/wp-content/uploads/2022/04/99bde200-fe7f-46b9-bcb7-071aeacb95c7.jpg",
  diamond: "https://balimajestytour.com/wp-content/uploads/2023/10/diamond-beach-stairs-nusa-penida.jpg",
  penidaCove: "https://balimajestytour.com/wp-content/uploads/2020/12/nusapenida-2.jpg",
  ricefield: "https://balimajestytour.com/wp-content/uploads/2019/04/D869_81_151_1200.jpg",
  tirtaEmpul: "https://balimajestytour.com/wp-content/uploads/2019/04/empul3.jpg",
  tanahLot: "https://balimajestytour.com/wp-content/uploads/2019/01/tanahlot.webp",
  swing: "https://balimajestytour.com/wp-content/uploads/2019/04/the-bali-swing.jpg",
  lempuyang: "https://balimajestytour.com/wp-content/uploads/2019/04/Lempuyang-Mireia-2-1200x800.jpg",
  baturLake: "https://balimajestytour.com/wp-content/uploads/2019/01/1200px-Mount_batur_and_lake.jpg",
  baturSunrise: "https://balimajestytour.com/wp-content/uploads/2019/04/amanecer-batur.jpg",
  kecak: "https://balimajestytour.com/wp-content/uploads/2019/01/uluwatu-kecak-fire-dance-sunset.jpg",
  honeymoon: "https://balimajestytour.com/wp-content/uploads/2020/12/Romantic-Getaway-to-Bali_-5-days-in-Paradise-JustWravel-1683633336-scaled.jpg",
  sunsetCouple: "https://balimajestytour.com/wp-content/uploads/2020/12/Islands-for-Your-Honeymoon-1.jpg",
  waterfall:
    "https://balimajestytour.com/wp-content/uploads/2019/11/Landsekap-air-terjun-Banyumala.-Pada-saat-saat-tertentu-pelangi-akan-muncul-di-dasar-air-terjun-menambah-keindahan..jpg",
  batuan: "https://balimajestytour.com/wp-content/uploads/2019/04/batuan1_1518417780.jpg",
  ulunDanu: "https://balimajestytour.com/wp-content/uploads/2019/04/2017_03_20_23739_1489984971._large.jpg",
  tirtaGangga: "https://balimajestytour.com/wp-content/uploads/2019/04/fixedw_large_4x-1.jpg",
  dolphins: "https://balimajestytour.com/wp-content/uploads/2019/04/large_27a5cb31ef72c241d8b27e41a53a571c.jpg",
  fleet: "https://balimajestytour.com/wp-content/uploads/2024/07/all-car.jpg",
} as const;

export type Review = { name: string; date?: string; rating?: number; text: string; tour?: string };

/** Every review on the site, once (the Nusa Penida hub repeats some tour reviews). */
export const allReviews: Review[] = (() => {
  const seen = new Set<string>();
  const out: Review[] = [];
  const push = (r: Review) => {
    const key = `${r.name}|${r.text.slice(0, 40)}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(r);
  };
  for (const t of tours) for (const r of t.reviews) push({ ...r, tour: shortTitle(t) });
  for (const r of nusaHub.reviews) push({ ...r });
  return out;
})();

export function shortTitle(t: Tour): string {
  return t.title.replace(/\s*\((?:[^)]*)\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

export function trimText(s: string, n: number): string {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Short reviews read well in the ticker. */
export const tickerReviews = allReviews.filter((r) => r.text.length <= 280).slice(0, 8);

export const nusaCount = toursIn("nusa-penida").length;

export const homeFaq: { q: string; a: string }[] = [
  {
    q: "Is hotel pick-up included?",
    a: "Yes, on our Bali day tours. We pick you up from your hotel or the airport in the main areas (Kuta, Sanur, Seminyak, Legian, Canggu, Jimbaran, Nusa Dua, Ubud, Denpasar and more) and bring you back at the end of the day. Nusa Penida trips meet at Sanur harbour.",
  },
  {
    q: "How do I pay?",
    a: `You can pay a 30% deposit or book now and pay when you arrive in Bali. We accept ${business.payment.join(", ").replace(/, ([^,]*)$/, " and $1")}. Bookings of more than 3 days need a 50% deposit.`,
  },
  {
    q: "Are the tours private?",
    a: "Yes. Every tour is in a private, fully air-conditioned car with an English-speaking driver, fuel and parking included. It is only you and your companions, and the route can be adjusted to what you want to see.",
  },
  {
    q: "What is the cancellation policy?",
    a: "For tours, cancelling a confirmed booking within one month before your arrival costs 50% of the total payment, and a no-show is charged 100%. Car hire cancelled 2 × 24 hours or more before the date is free of charge. The full rules are on our Terms page.",
  },
  {
    q: "How do Nusa Penida trips work?",
    a: `We meet at Sanur harbour at 07:30, take the fast boat across and explore the island by private car with a driver-guide; on the day tours, lunch and entrance tickets are included. There are ${nusaCount} Nusa Penida options, from day trips to 3 days and 2 nights, with or without snorkelling.`,
  },
  {
    q: "Can I hire a car with a driver?",
    a: `Yes. Car hire with an English-speaking driver starts from IDR 650,000 per car for a full day of 10 hours, with fuel and parking included. We have ${carHire.vehicles.length} vehicle types, from a 4-seat Toyota Avanza to a 45-seat bus.`,
  },
];

/* ------------------------------------------------------------ tour facts */

/** Duration from the data, or read from a package title ("5 Days 4 Nights"). */
export function durationOf(t: Tour): string | null {
  if (t.duration) return t.duration;
  const m = /(\d+)\s*Days?(?:\s*(\d+)\s*Nights?)?/i.exec(t.title);
  if (!m) return null;
  return m[2] ? `${m[1]} days, ${m[2]} nights` : `${m[1]} days`;
}

export function pickupOf(t: Tour): string | null {
  const p = t.pickup;
  if (!p) return null;
  if (/sanur harbour/i.test(p)) return "Sanur harbour";
  if (/padang bay/i.test(p)) return "Hotel, via Padang Bai";
  if (/hotel|air ?port/i.test(p)) return "Hotel or airport";
  return null;
}

export function departureOf(t: Tour): string | null {
  const m = /(?:Departure|Pick ?Up) Time:\s*(?:Padang Bay\s*)?([0-9.:]+\s*(?:am|pm)?)/i.exec(t.pickup ?? "");
  return m?.[1]?.replace(".", ":").trim() ?? null;
}

export function categoryTitle(t: Tour): string {
  const key = t.categories[0];
  return categories.find((c) => c.key === key)?.title ?? "Tour";
}

/** Category key → the current site's page that introduces it. */
export const categoryPage: Partial<Record<string, string>> = {
  "bali-tour-packages": "bali-tour-packages",
  "multi-day": "multi-day-tour-tickets",
  honeymoon: "bali-honeymoon-tour-packages",
  "day-tours": "popular-tour-in-bali",
  activities: "activities",
  atv: "best-atv-adventure-in-bali",
  "car-hire": "rates-vehicles",
};
