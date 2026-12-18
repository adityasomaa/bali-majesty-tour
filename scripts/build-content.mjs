#!/usr/bin/env node
/**
 * src/content/source/tours.json (crawled, verbatim) → src/content/data/tours.json
 * in the shape of `Tour` (src/content/types.ts). Mechanical clean-up only:
 * categories mapped, CAPS-LOCK highlights sentence-cased, price tables turned
 * into rows, images limited to ones we actually have locally.
 */
import { readFileSync, writeFileSync } from "node:fs";

const src = JSON.parse(readFileSync("src/content/source/tours.json", "utf8")).tours;
const images = JSON.parse(readFileSync("src/content/images.json", "utf8"));
const has = (u) => !!u && !!images[u];

const clean = (s) =>
  String(s ?? "")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s+\n/g, "\n")
    .trim();
const decaps = (s) => {
  const t = clean(s);
  const letters = t.replace(/[^A-Za-z]/g, "");
  if (letters.length > 8 && letters === letters.toUpperCase()) {
    const l = t.toLowerCase();
    return l.charAt(0).toUpperCase() + l.slice(1);
  }
  return t;
};

function categories(t) {
  const c = new Set();
  const s = t.slug;
  const cats = t.categories;
  if (cats.includes("rates-vehicles")) c.add("car-hire");
  if (cats.includes("bali-tour-packages")) c.add("bali-tour-packages");
  if (cats.includes("multi-day-tour-tickets")) c.add("multi-day");
  if (cats.includes("bali-honeymoon-tour-packages")) c.add("honeymoon");
  if (cats.includes("bali-atv-tour") || /atv/.test(s)) c.add("atv");
  if (/nusa-penida|lembongan/.test(s)) c.add("nusa-penida");
  if (cats.includes("bali-activity")) c.add("activities");
  if (/car-charter/.test(s)) c.add("car-hire");
  if (c.size === 0 || cats.includes("popular-tour-in-bali")) c.add("day-tours");
  // primary category first, in a fixed priority order
  const order = ["car-hire", "honeymoon", "bali-tour-packages", "multi-day", "nusa-penida", "atv", "activities", "day-tours"];
  return order.filter((k) => c.has(k));
}

function price(p) {
  let unit = p.unit ? String(p.unit).replace(/\s*\(.*\)\s*/, "").trim() : null;
  const table = Array.isArray(p.table)
    ? p.table.slice(1).map(([label, value]) => ({ label: clean(label), price: clean(value).replace(/\./g, ",") }))
    : undefined;
  return { amount: p.amount ?? p.fromTableMin ?? null, currency: "IDR", unit, ...(table?.length ? { table } : {}) };
}

const out = src.map((t) => {
  const pickup = (t.logistics || []).map((l) => `${clean(l.label)}: ${clean(l.text)}`).join("\n") || null;
  const gallery = [...new Set([t.heroImage, ...(t.gallery || [])])].filter(has);
  return {
    slug: t.slug,
    title: clean(t.title),
    categories: categories(t),
    destinations: (t.destinations || []).map((d) => clean(d.name ?? d)),
    summary: clean(t.shortDescription || t.metaDescription || (t.overview || [])[0] || ""),
    overview: (t.overview || []).map(clean).filter(Boolean),
    highlights: (t.highlights || []).map(decaps).filter(Boolean),
    itinerary: (t.itinerary || []).map((s) => ({ title: clean(s.title), ...(s.time ? { time: clean(s.time) } : {}), text: clean(s.text) })),
    included: (t.included || []).map(clean).filter(Boolean),
    excluded: (t.excluded || []).map(clean).filter(Boolean),
    whatToBring: (t.whatToBring || []).map(clean).filter(Boolean),
    faq: (t.faq || []).map((f) => ({ q: clean(f.q), a: clean(f.a) })),
    notes: (t.notes || []).map((n) => ({ heading: clean(n.heading), items: (n.items || []).map(clean).filter(Boolean) })),
    pickup,
    duration: t.duration ? clean(t.duration) : null,
    groupSize: t.maxPeople ? clean(t.maxPeople).replace(/^Max People\s*:\s*/i, "Up to ") : null,
    minAge: t.minAge ? clean(t.minAge).replace(/^Min Age\s*:\s*/i, "") : null,
    price: price(t.price),
    image: has(t.heroImage) ? t.heroImage : gallery[0] ?? null,
    gallery,
    related: t.related || [],
    reviews: (t.reviews || []).map((r) => ({ name: clean(r.name), date: r.date, rating: r.stars, text: clean(r.text) })),
    sourceUrl: t.url,
  };
});
writeFileSync("src/content/data/tours.json", JSON.stringify(out, null, 1));
const count = {};
for (const t of out) for (const c of t.categories) count[c] = (count[c] || 0) + 1;
console.log(out.length, count, "no image:", out.filter((t) => !t.image).map((t) => t.slug));
