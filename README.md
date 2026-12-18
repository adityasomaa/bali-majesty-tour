# Bali Majesty Tour — redesign

A redesign of [balimajestytour.com](https://balimajestytour.com) in three design directions, each a faithful
rebuild of a Framer template with the client's own content, photos, logo and colours (gold `#F2B81A` on black).

**Live:** https://bali-majesty-tour.vercel.app/preview-1 · /preview-2 · /preview-3 (the bare root is a 404).

| Preview | After | Fonts |
|---|---|---|
| `/preview-1` | [Tourvexa](https://tourvexa.framer.website/) | Plus Jakarta Sans |
| `/preview-2` | [Marwa Travel](https://marwa-travel.framer.website/) | Satoshi |
| `/preview-3` | [Veltravel](https://veltravel.framer.website/) | General Sans + Inter |

The previous redesign (June 2026, Indonesian) is kept under the git tag `june-2026-redesign`.

## Pages (each preview)

Home · Tours (all, with filters) · 8 category pages · tour detail for every tour (51 from the current site + 10 Nusa
Penida packages translated from Indonesian) · Car hire · Destinations · About · Contact (enquiry) · Blog + posts ·
Terms & Conditions · Privacy Policy (with cookie settings) · 404. Template 2 and 3 also have a Gallery.

## How it is put together

- `src/content/` — the only content source. `source/*.json` is the verbatim crawl of the current site;
  `data/*.json` is the cleaned English content all three previews read (`index.ts` is the API).
  `scripts/build-content.mjs` rebuilds `data/tours.json`; `scripts/optimise-photos.mjs` rebuilds the WebP photos in
  `public/img` and `images.json`.
- `src/components/shared/` — shared by all previews: page transitions + the two loaders (`Transition.tsx`,
  `IntroLoader.tsx`: page closes → page changes → scrolls to top → page opens), Lenis (`SmoothScroll.tsx`: on at
  desktop with a fine pointer, off on tablet/phone and while any popup is open), cookie settings (`CookieBanner.tsx`,
  `lib/consent.ts`: declining deletes what was stored), WhatsApp button, `Photo`.
- `src/components/form/` — custom dropdown (`Listbox`) and calendar (`DateField`, opens from a click anywhere on the
  field); no native `<select>` or date input. `useEnquiry` sends the enquiry to WhatsApp or email, as the current
  site does (enquiries, not payments).
- `src/app/preview-N/` + `src/previews/pN/` — each direction's routes, theme (`theme.css`) and components.
- `research/` — the template specs and screenshots the previews were built from, and the crawl report.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000/preview-1
npm run typecheck
npm run build
node scripts/audit.mjs http://localhost:3000   # every route × 1440/810/390
```

`scripts/audit.mjs` checks status codes, one h1, alt text, no native select/date, no horizontal overflow, no console
errors, real 404s, and that Lenis is on at desktop and off on tablet/phone.

## Content decisions to confirm with the client

- The current /contact page still shows theme demo details; the footer's phone, email and address are used instead.
- Years of experience differ between pages (7, 8, 10) — not stated on the new site until confirmed.
- Two vehicle photos were dropped because their file names carry another company's name and number.
