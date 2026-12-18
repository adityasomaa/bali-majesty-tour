/**
 * The shared content model. All three previews read the same data; only the
 * design changes. Source of truth: src/content/source/*.json (crawled from the
 * current balimajestytour.com), normalised by scripts/build-content.mjs into
 * src/content/data/*.json.
 */

export type CategoryKey =
  | "bali-tour-packages"
  | "multi-day"
  | "honeymoon"
  | "nusa-penida"
  | "activities"
  | "atv"
  | "day-tours"
  | "car-hire";

export type Category = {
  key: CategoryKey;
  title: string;
  /** One sentence, shown under the title on cards and filter chips. */
  blurb: string;
};

export type PriceRow = { label: string; price: string };

export type Price = {
  /** Lowest price as a number, in `currency`, or null when quoted on request. */
  amount: number | null;
  currency: "IDR";
  /** "per person", "per car", "per couple" … or null when the site never says. */
  unit: string | null;
  /** Optional price table (per pax tiers, half/full day …). */
  table?: PriceRow[];
};

export type ItineraryStep = { title: string; time?: string; text: string };

export type Tour = {
  slug: string;
  title: string;
  /** The first category is the primary one, used for breadcrumbs and URLs. */
  categories: CategoryKey[];
  destinations: string[];
  summary: string;
  overview: string[];
  highlights: string[];
  itinerary: ItineraryStep[];
  included: string[];
  excluded: string[];
  whatToBring: string[];
  faq: { q: string; a: string }[];
  notes: { heading: string; items: string[] }[];
  pickup: string | null;
  duration: string | null;
  groupSize: string | null;
  minAge: string | null;
  price: Price;
  /** Original image URL on balimajestytour.com — resolved through images.json. */
  image: string | null;
  gallery: string[];
  related: string[];
  reviews: { name: string; date?: string; rating?: number; text: string }[];
  /** Where the content came from on the current site. */
  sourceUrl: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string | null;
  /** Paragraphs; a string starting with "## " is a subheading. */
  body: string[];
  sourceUrl: string;
};

export type LegalDoc = {
  slug: "terms" | "privacy";
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; items?: string[] }[];
};
