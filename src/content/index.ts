/**
 * The one place the previews read content from. Every preview renders the
 * same tours, posts and pages; only the design differs.
 */
import toursEn from "./data/tours.json";
import nusaPenida from "./data/nusa-penida.json";
import postsData from "./data/posts.json";
import legalData from "./data/legal.json";
import pagesData from "./data/pages.json";
import carHireData from "./data/car-hire.json";
import nusaHubData from "./data/nusa-penida-hub.json";
import imagesData from "./images.json";
import type { Category, CategoryKey, LegalDoc, Post, Tour } from "./types";

export * from "./types";
export { business, whatsappLink } from "./site";

/* ------------------------------------------------------------------ images */

export type Img = { src: string; srcSet: string; w: number; h: number; alt: string; blur: string };

const images = imagesData as Record<
  string,
  { name: string; w: number; h: number; alt: string; sm: string; lg: string; blur: string }
>;

/** Resolve an original balimajestytour.com image URL to the local WebP set. */
export function img(url: string | null | undefined, alt?: string): Img | null {
  if (!url) return null;
  const i = images[url];
  if (!i) return null;
  return {
    src: i.lg,
    srcSet: `${i.sm} 800w, ${i.lg} 1600w`,
    w: i.w,
    h: i.h,
    alt: alt ?? humanAlt(i.alt),
    blur: i.blur,
  };
}

function humanAlt(a: string): string {
  return a && !/^(img|dsc|image|\d|[a-z0-9]{1,3}-?\d)/i.test(a) ? a.replace(/[-_]+/g, " ") : "";
}

/** Every photograph we have, for galleries. */
export const allImages: string[] = Object.keys(images);

/* ------------------------------------------------------------------ tours */

export const categories: Category[] = [
  { key: "bali-tour-packages", title: "Bali Tour Packages", blurb: "Three to seven days around the island, hotels and transfers arranged." },
  { key: "multi-day", title: "Multi-Day Tours", blurb: "Two to five days of day trips with your own driver and guide." },
  { key: "honeymoon", title: "Honeymoon Packages", blurb: "Private villas, candle-lit dinners and slow days for two." },
  { key: "nusa-penida", title: "Nusa Penida", blurb: "Day trips and overnight stays on Bali's wild sister island." },
  { key: "day-tours", title: "Day Tours", blurb: "Temples, rice terraces, waterfalls and sunsets in a single day." },
  { key: "activities", title: "Activities", blurb: "Rafting, trekking, cycling, sea walking and more." },
  { key: "atv", title: "ATV Rides", blurb: "Quad bikes through jungle, rivers, rice fields and mud tracks." },
  { key: "car-hire", title: "Car Hire with Driver", blurb: "A private car and English-speaking driver for the day." },
];

export const tours: Tour[] = [...(toursEn as Tour[]), ...(nusaPenida as Tour[])];

const bySlug = new Map(tours.map((t) => [t.slug, t]));

export function getTour(slug: string): Tour | undefined {
  return bySlug.get(slug);
}

export function getCategory(key: string): Category | undefined {
  return categories.find((c) => c.key === key);
}

export function toursIn(key: CategoryKey): Tour[] {
  return tours.filter((t) => t.categories.includes(key));
}

export function relatedTours(t: Tour, n = 3): Tour[] {
  const picked = t.related.map(getTour).filter((x): x is Tour => !!x && x.slug !== t.slug);
  for (const other of toursIn(t.categories[0] ?? "day-tours")) {
    if (picked.length >= n) break;
    if (other.slug !== t.slug && !picked.includes(other)) picked.push(other);
  }
  return picked.slice(0, n);
}

/** Hand-picked for home pages: one strong tour from each kind of trip. */
export const featuredSlugs = [
  "ubud-kintamani-tour",
  "mount-batur-sunrise-trekking",
  "west-nusa-penida-tour",
  "bali-atv-ride",
  "uluwatu-sunset-kecak-dance",
  "bali-tour-package-5days-4nights",
  "bali-honeymoon-5-days-4-nights",
  "lovina-wild-dolphin-tour",
];

export const featuredTours: Tour[] = featuredSlugs.map(getTour).filter((t): t is Tour => !!t);

/** "IDR 750,000" / "From IDR 400,000" / "On request". */
export function priceLabel(t: Tour, opts: { from?: boolean } = {}): string {
  const a = t.price.amount;
  if (a == null) return "On request";
  const v = `IDR ${a.toLocaleString("en-US")}`;
  return opts.from || t.price.table?.length ? `From ${v}` : v;
}

/** Short form for cards: "750K" / "1.2M". */
export function priceShort(t: Tour): string {
  const a = t.price.amount;
  if (a == null) return "—";
  return a >= 1_000_000 ? `${(a / 1_000_000).toFixed(a % 1_000_000 ? 1 : 0)}M` : `${Math.round(a / 1000)}K`;
}

/* ------------------------------------------------------------ everything else */

export const posts = postsData as Post[];
export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export const legal = legalData as LegalDoc[];
export function getLegal(slug: "terms" | "privacy"): LegalDoc {
  const d = legal.find((l) => l.slug === slug);
  if (!d) throw new Error(`missing legal doc ${slug}`);
  return d;
}

export type PageSection = { heading: string; paragraphs: string[]; items?: string[]; image?: string; tours?: string[] };
export type PageCopy = { title: string; metaDescription?: string; intro: string[]; sections: PageSection[] };
export const pages = pagesData as unknown as Record<string, PageCopy>;

export type Vehicle = {
  name: string;
  seats?: string | number;
  image?: string;
  rates: { label: string; price: string }[];
  notes?: string[];
  tourSlug?: string;
};
export const carHire = carHireData as unknown as {
  title: string;
  intro: string[];
  vehicles: Vehicle[];
  terms?: string[];
  included?: string[];
};

export const nusaHub = nusaHubData as unknown as {
  title: string;
  intro: string[];
  sections: PageSection[];
  reviews: { name: string; date?: string; text: string }[];
  image?: string;
};
