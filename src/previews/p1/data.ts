import {
  business,
  carHire,
  getLegal,
  getTour,
  nusaHub,
  pages,
  tours,
  toursIn,
  type Tour,
} from "@/content";

/** An image of a tour by position: 0 = cover, 1.. = gallery. */
export function pic(slug: string, i = 0): string | null {
  const t = getTour(slug);
  if (!t) return null;
  const all = [t.image, ...t.gallery].filter((x): x is string => !!x);
  return all[i] ?? all[0] ?? null;
}

export const HERO = "https://balimajestytour.com/wp-content/uploads/2022/04/99bde200-fe7f-46b9-bcb7-071aeacb95c7.jpg";
export const BANNER = "https://balimajestytour.com/wp-content/uploads/2019/05/pura-ulun-danu-bratan-temple-hindu-temple-sunset-lake-bali.jpg";
export const CTA_IMG = "https://balimajestytour.com/wp-content/uploads/2020/12/Romantic-Getaway-to-Bali_-5-days-in-Paradise-JustWravel-1683633336-scaled.jpg";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type Destination = { slug: string; name: string; image: string | null; tours: Tour[] };

/** The destinations page of the current site: each area and its tours. */
export const destinations: Destination[] = (pages.destinations?.sections ?? []).map((s) => {
  const list = (s.tours ?? []).map(getTour).filter((t): t is Tour => !!t);
  return {
    slug: slugify(s.heading),
    name: s.heading,
    image: s.image ?? list[0]?.image ?? list[0]?.gallery[0] ?? null,
    tours: list,
  };
});

export function destinationBlurb(d: Destination): string {
  const names = d.tours.slice(0, 2).map((t) => t.title.replace(/\s*\(.*?\)\s*/g, " ").trim());
  if (names.length === 0) return "";
  return d.tours.length > 2 ? `Including ${names.join(", ")} and more.` : `Including ${names.join(" and ")}.`;
}

/** Real reviews only, as published on the current site. */
export function allReviews(): { name: string; meta: string; text: string; rating?: number }[] {
  const out: { name: string; meta: string; text: string; rating?: number }[] = [];
  for (const t of tours)
    for (const r of t.reviews) out.push({ name: r.name, meta: [t.title, r.date].filter(Boolean).join(" · "), text: r.text, rating: r.rating });
  for (const r of nusaHub.reviews) out.push({ name: r.name, meta: ["Nusa Penida tour", r.date].filter(Boolean).join(" · "), text: r.text });
  return out;
}

/** Three short, rated reviews for the home page. */
export function homeReviews() {
  const all = allReviews().filter((r) => r.text.length < 420 && /^[A-Z"“]/.test(r.text.trim()));
  const rated = all.filter((r) => r.rating);
  const rest = all.filter((r) => !r.rating);
  return [...rated, ...rest].slice(0, 3);
}

const terms = getLegal("terms");
const termsItems = (heading: string) => terms.sections.find((s) => s.heading.startsWith(heading))?.items ?? [];

const pickupAreas = (carHire as unknown as { pickupAreas?: string }).pickupAreas;
const fmt = (n: number) => `IDR ${n.toLocaleString("en-US")}`;
const minPrice = (list: Tour[]) => Math.min(...list.map((t) => t.price.amount ?? Infinity));

/** Home FAQ: every answer is taken from the site's own data. */
export function homeFaq(): { q: string; a: string }[] {
  const np = toursIn("nusa-penida");
  const cancel = termsItems("Cancellations");
  const deposit = terms.sections.find((s) => s.heading.startsWith("Deposit"));
  return [
    {
      q: "Is hotel pick-up included?",
      a: `Yes. Day tours start with pick-up from your hotel lobby, and car hire includes hotel pick-up and drop-off. Pick-up areas: ${pickupAreas ?? "ask us about your area."}`,
    },
    {
      q: "How do I pay for my tour?",
      a: `${deposit?.paragraphs[0] ?? ""} We accept ${business.payment.join(", ").replace(/, ([^,]*)$/, " and $1")}.`.trim(),
    },
    {
      q: "Are your tours private?",
      a: "Yes. You travel in a private, air-conditioned car with your own English-speaking driver, and every trip can be adjusted to what you want to see.",
    },
    {
      q: "What is your cancellation policy?",
      a: cancel.join(" "),
    },
    {
      q: "Do you run trips to Nusa Penida?",
      a: `Yes, ${np.length} of them: day tours of the west and east coasts, snorkelling trips and stays of up to three days, from ${fmt(minPrice(np))} per person.`,
    },
    {
      q: "Can I hire a car with a driver for the day?",
      a: `Yes. We have ${carHire.vehicles.length} types of vehicle, from small cars to 45-seat buses, by the full day or half day, with fuel and driver included. Full-day hire starts at IDR 650,000 per car.`,
    },
  ];
}
