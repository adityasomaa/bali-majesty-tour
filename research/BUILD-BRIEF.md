# Build brief — Bali Majesty Tour redesign, one preview per template

Project: `C:/Claude/BALI MAJESTY TOUR` — Next.js 16 (App Router, React 19), Tailwind v4, TypeScript strict
(`noUncheckedIndexedAccess`). A dev server is ALREADY running at http://localhost:3000 (do not start another,
do not run `next build` — it would clash with the other builders). Check your work with `npx tsc --noEmit`
(only errors in YOUR files matter; another builder may be mid-edit) and with Playwright screenshots against
localhost:3000 (`chromium.launch({ channel: "chrome" })`; Playwright is in node_modules — run scripts from the
project root).

**Next.js 16 differs from what you remember** (see `AGENTS.md`). Before writing route files, read the relevant
guides in `node_modules/next/dist/docs/` (e.g. `app/` → layouts, pages, dynamic routes / `generateStaticParams`,
`params` is a Promise, metadata, not-found). Heed deprecation notices.

The client is **Bali Majesty Tour** (balimajestytour.com), a Bali tour operator: private day tours, multi-day
packages, honeymoon packages, Nusa Penida trips, activities/ATV, car hire with driver. Three previews are being
built in parallel, each a faithful rebuild of one Framer template with the client's content:

| Preview | Template | Spec |
|---|---|---|
| `/preview-1` | tourvexa.framer.website | `research/template-1/SPEC.md` + `research/shots/template-1/*.png` |
| `/preview-2` | marwa-travel.framer.website | `research/template-2/SPEC.md` + `research/shots/template-2/*.png` |
| `/preview-3` | veltravel.framer.website | `research/template-3/SPEC.md` + `research/shots/template-3/*.png` |

## The client's non-negotiables

1. **Fonts and layout identical to the template.** Same font families, type scale, spacing, radii, section order,
   component shapes and motion as the spec says. Only the content, photos, logo and palette change. When the
   template has no page of a given kind, design it from the template's own components so it looks native.
2. **Palette = the client's brand**: gold `#F2B81A`, black, white (remap the template's tokens using the spec's remap
   table). Gold on white is 1.7:1 → never gold text on light grounds; gold is a fill (black text on it), an icon, a
   rule, or text on black. Keep body text ≥ 4.5:1.
3. **Logo**: `/brand/logo-black.png` (light grounds), `/brand/logo-white.png` and `/brand/logo-gold.png` (dark
   grounds), mark-only `/brand/mark-gold.png`, `/brand/mark-black.png`. All are 1436×428 (marks ~385×428). Use
   the full logo in header and footer.
4. **Responsive** at desktop, tablet (768–1023) and phone (≥360) — check 1440, 810 and 390 at least. No horizontal
   overflow anywhere.
5. **No native `<select>` and no `<input type="date">`.** Use the shared `Listbox` and `DateField`
   (`src/components/form/`). The calendar opens when ANY part of the date field is clicked (already built in).
6. **Lenis, loaders, cookie settings, legal pages**: Lenis + both loaders + cookie banner are already wired by
   `PreviewShell` — do not add another smooth-scroll, loader or page transition. Use `TLink` for every internal link
   (it runs the page-close → change → scroll-top → page-open transition). Any popup/menu you build that should stop
   the page scrolling must call `useUI().openOverlay()/closeOverlay()` (or `setMenuOpen`) so Lenis stops.
7. Everything in English. Never invent facts, prices, ratings, review counts, awards or stats. If the template has a
   stats row, use only true numbers derivable from the data (e.g. number of tours = `tours.length`, number of
   Nusa Penida trips, "24/7 WhatsApp"); otherwise replace the stats with true facts (e.g. "English-speaking drivers",
   "Hotel pick-up included"). Reviews: only those in the data (`tour.reviews`, `nusaHub.reviews`).

## Shared foundation (read-only for you — don't edit; if something there blocks you, say so in your report)

- `src/content/index.ts` — ALL content: `tours`, `getTour`, `categories`, `getCategory`, `toursIn(key)`,
  `relatedTours`, `featuredTours`, `priceLabel`, `priceShort`, `posts`, `getPost`, `getLegal("terms"|"privacy")`,
  `pages` (keys: home, about-us, destinations, activities, best-atv-adventure-in-bali, popular-tour-in-bali,
  multi-day-tour-tickets, bali-tour-packages, bali-honeymoon-tour-packages, rates-vehicles, bali-activity,
  bali-atv-tour, ticket), `carHire`, `nusaHub`, `business`, `whatsappLink`, `img(url)`, `allImages`.
  Types in `src/content/types.ts`. Data in `src/content/data/*.json` (open them to see real copy lengths).
- `src/content/nav.ts` — `mainNav`, `contactNav`, `footerNav` (paths relative to the preview root).
- `src/components/shared/Photo.tsx` — `<Photo src={originalUrl} sizes=".." priority className=".." />`. Images are
  referenced by their ORIGINAL balimajestytour.com URL (as in the data); Photo fills its parent (give the parent a
  size / aspect ratio). Use `priority` for the hero only.
- `src/components/shared/Transition.tsx` — `TLink` (use for all internal links), `useNavigate`.
- `src/components/shared/PreviewBase.tsx` — `useHref()` → `href("/tours")` = `/preview-N/tours` (client components).
  In server components, just prefix with the constant `BASE = "/preview-N"`.
- `src/components/shared/PreviewShell.tsx` — wrap your layout in it (see the layout below).
- `src/components/shared/UIProvider.tsx` — `useUI()` (menuOpen/setMenuOpen, openOverlay/closeOverlay).
- `src/components/shared/useMobileMenu.ts`, `src/components/shared/Reveal.tsx` (simple scroll reveal; you may build
  your own reveal/word-split components inside your preview folder to match the template's motion).
- `src/components/form/Listbox.tsx`, `DateField.tsx`, `useEnquiry.ts` (values/set/errors/sendWhatsApp/sendEmail;
  `travelerOptions`). Build the enquiry/booking form UI in your preview's style on top of these.
- Tokens: `src/app/globals.css` defines token NAMES (`--c-canvas, --c-surface, --c-raised, --c-line, --c-ink,
  --c-muted, --c-subtle, --c-field, --c-accent, --c-onaccent, --c-gold, --c-ongold, --c-deep, --c-ondeep, --r-sm,
  --r-md, --r-pill, --f-display, --f-body`) → Tailwind classes `bg-canvas text-ink border-line` etc. The shared
  cookie banner, calendar, dropdown and loaders use these names, so SET ALL OF THEM for your theme in your own
  `src/app/preview-N/theme.css` under `[data-theme="pN"] { … }`. `--c-deep` is the loader curtain colour (keep it
  black `#0a0a0a`-ish so the gold logo shows). You may add any extra variables/classes you need, scoped to
  `[data-theme="pN"]`.
- Fonts: self-hosted variable fonts in `src/fonts/` (`Satoshi-Variable.woff2`, `GeneralSans-Variable.woff2`), load with
  `next/font/local`; Google fonts via `next/font/google`. Set `--f-display` / `--f-body` from the next/font
  `variable`s in your theme.css.

## Routes you must build (all under `src/app/preview-N/`)

Same page set as the current site, for every preview:

| Route | Content |
|---|---|
| `/preview-N` | Home — the template's home, section by section, filled with: hero (a strong landscape photo from a tour gallery), featured tours (`featuredTours`), categories, why-us facts, destinations, reviews (real ones only), blog, FAQ (write 5–6 factual Q&As from the data: pick-up, payment methods from `business.payment`, private tours, cancellation from terms, Nusa Penida, car hire), CTA. |
| `/preview-N/tours` | All tours, with category filter chips (client-side filter, chip links also go to the category pages). |
| `/preview-N/tours/category/[key]` | One per `categories[].key` (`generateStaticParams`), intro from `getCategory` + matching `pages[...]` copy where it exists (nusa-penida also shows `nusaHub` sections + reviews; atv shows `pages["best-atv-adventure-in-bali"]`). |
| `/preview-N/tours/[slug]` | Tour detail for every tour (`generateStaticParams` over `tours`): hero/gallery, price (+ `price.table` if present), duration/group/min age/pickup, overview, highlights, itinerary, included/excluded, what to bring, notes, FAQ, reviews, related tours, and an enquiry card (sticky where the template has it) with the tour preselected → `useEnquiry`. |
| `/preview-N/car-hire` | `carHire`: intro, vehicles with rates (cards/table in template style), included, terms. Link vehicles with `tourSlug` to their tour page. |
| `/preview-N/destinations` | `pages.destinations` sections (each destination + its tours). |
| `/preview-N/about` | `pages["about-us"]` + business facts (licence, address) + why-us. |
| `/preview-N/contact` | Enquiry form (all fields: name, email, phone, tour Listbox over all tours, DateField, travellers Listbox, message) + contact details (phone/WhatsApp, email, address with maps link, hours, socials). |
| `/preview-N/blog`, `/preview-N/blog/[slug]` | `posts`. |
| `/preview-N/terms`, `/preview-N/privacy` | `getLegal(...)`; add a "Cookie settings" button on privacy that calls `useConsent().reopen()`. Footer also gets a "Cookie settings" link that reopens the banner. |
| `src/app/preview-N/not-found.tsx` | The template's 404 in your style. |

Every page exports `metadata` (title + description). Use `generateStaticParams` + `dynamicParams = false` on dynamic
routes; `notFound()` for unknown slugs.

## Layout skeleton (adapt)

```tsx
// src/app/preview-2/layout.tsx
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { PreviewShell } from "@/components/shared/PreviewShell";
import { Header } from "@/previews/p2/Header";
import { Footer } from "@/previews/p2/Footer";
import "./theme.css";

const satoshi = localFont({ src: "../../fonts/Satoshi-Variable.woff2", variable: "--font-satoshi", weight: "300 900", display: "swap" });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <PreviewShell theme="p2" base="/preview-2" className={satoshi.variable}>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </PreviewShell>
  );
}
```

Put your components in `src/previews/pN/` (create it). Your files: `src/app/preview-N/**` and `src/previews/pN/**`
ONLY. Do not edit anything else (shared files, other previews, package.json — no new dependencies; CSS
transitions/keyframes, IntersectionObserver and requestAnimationFrame are enough for the motion).

## Quality bar

- Match the template screenshots closely at all three widths — compare side by side (take your own screenshots
  into `scratch/pN-shots/` and look at them next to `research/shots/template-N/`).
- Semantic HTML: one `h1` per page, no skipped heading levels, alt text, buttons are `<button>`, links are links.
- Accessible names on icon buttons; keyboard-operable menus and accordions; visible focus.
- `prefers-reduced-motion` respected.
- No console errors, no hydration warnings (check `page.on("console")` in Playwright).
- Images: use the tour photos (every tour has `image` + `gallery`). Avoid the car/bus PNG cut-outs anywhere except
  the car-hire page. Pick hero photos that are landscape and high-res (`img(url).w >= 1600`).
