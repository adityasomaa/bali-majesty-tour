#!/usr/bin/env node
/**
 * Crawls every route of the three previews in a real browser and fails loudly:
 *   - HTTP status (200 for pages, 404 for the bare root and junk paths)
 *   - exactly one <h1>, every <img> has an alt attribute
 *   - no native <select> and no <input type="date"> anywhere
 *   - no horizontal overflow at 1440 / 810 / 390
 *   - no console errors or page errors
 *   - Lenis on at desktop, off at tablet/phone
 * Usage: node scripts/audit.mjs http://localhost:3000 [--quick]
 */
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const ORIGIN = process.argv[2] ?? "http://localhost:3000";
const QUICK = process.argv.includes("--quick");

const tours = JSON.parse(readFileSync("src/content/data/tours.json", "utf8"));
const np = JSON.parse(readFileSync("src/content/data/nusa-penida.json", "utf8"));
const posts = JSON.parse(readFileSync("src/content/data/posts.json", "utf8"));
const cats = ["bali-tour-packages", "multi-day", "honeymoon", "nusa-penida", "day-tours", "activities", "atv", "car-hire"];

const allTours = [...tours, ...np].map((t) => t.slug);
const sampleTours = QUICK ? [allTours[0], "ubud-kintamani-tour", np[0].slug] : allTours;

function routes(n) {
  const b = `/preview-${n}`;
  const r = [b, `${b}/tours`, `${b}/car-hire`, `${b}/destinations`, `${b}/about`, `${b}/contact`, `${b}/blog`, `${b}/terms`, `${b}/privacy`];
  for (const c of QUICK ? cats.slice(0, 2) : cats) r.push(`${b}/tours/category/${c}`);
  for (const s of sampleTours) r.push(`${b}/tours/${s}`);
  for (const p of posts) r.push(`${b}/blog/${p.slug}`);
  if (n !== 1) r.push(`${b}/gallery`);
  return r;
}

const WIDTHS = [
  { w: 1440, h: 900 },
  { w: 810, h: 1080 },
  { w: 390, h: 844 },
];

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
const failures = [];
let checked = 0;

for (const n of [1, 2, 3]) {
  for (const route of routes(n)) {
    for (const vp of route.includes("/tours/") && !QUICK ? [WIDTHS[2]] : WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, reducedMotion: "reduce" });
      const page = await ctx.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 160)));
      page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
      const res = await page.goto(ORIGIN + route, { waitUntil: "networkidle", timeout: 60000 }).catch((e) => ({ status: () => `ERR ${e.message.slice(0, 60)}` }));
      const status = res?.status();
      const facts = await page.evaluate(() => ({
        h1: document.querySelectorAll("h1").length,
        noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
        select: document.querySelectorAll("select").length,
        date: document.querySelectorAll('input[type="date"]').length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        lenis: document.documentElement.classList.contains("lenis"),
      })).catch(() => null);
      const tag = `${route} @${vp.w}`;
      const fail = (m) => failures.push(`${tag}: ${m}`);
      if (status !== 200) fail(`status ${status}`);
      if (facts) {
        if (facts.h1 !== 1) fail(`${facts.h1} h1`);
        if (facts.noAlt) fail(`${facts.noAlt} img without alt`);
        if (facts.select) fail("native <select>");
        if (facts.date) fail('native <input type="date">');
        if (facts.overflow > 1) fail(`horizontal overflow ${facts.overflow}px`);
      }
      for (const e of errors) fail(`console: ${e}`);
      checked++;
      await ctx.close();
    }
  }
}

// 404s
for (const path of ["/", "/preview-1/nope", "/preview-2/tours/nope", "/preview-3/blog/nope", "/preview-4"]) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const res = await page.goto(ORIGIN + path, { waitUntil: "domcontentloaded" });
  if (res?.status() !== 404) failures.push(`${path}: expected 404, got ${res?.status()}`);
  await ctx.close();
}

// Lenis gate
for (const [w, want] of [[1440, true], [810, false], [390, false]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, hasTouch: w < 1024 });
  const page = await ctx.newPage();
  await page.goto(ORIGIN + "/preview-1", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  const on = await page.evaluate(() => document.documentElement.classList.contains("lenis"));
  if (on !== want) failures.push(`lenis @${w}: expected ${want ? "on" : "off"}, got ${on ? "on" : "off"}`);
  await ctx.close();
}

await browser.close();
console.log(`checked ${checked} page-views`);
if (failures.length) {
  console.log(`${failures.length} FAILURES`);
  for (const f of failures) console.log(" -", f);
  process.exit(1);
}
console.log("ALL PASS");
