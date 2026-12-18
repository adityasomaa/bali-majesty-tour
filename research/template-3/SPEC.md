# Template 3 — VELTRAVEL (veltravel.framer.website) → `/preview-3`

Extracted 2026-12-18 with Playwright (Chrome) + `getComputedStyle`. Raw data: `computed.json` (same folder). Screenshots: `research/shots/template-3/<page>-<1440|810|390>.png` (+ `home-390-menu-open.png`, `home-390-nav-closed.png`, `about-faq-open-1440.png`, `gallery-click-1440.png`).
Scripts live in `scratch/t3/`. Values below are measured, not eyeballed, unless marked "≈".

Character in one line: **calm sage-green "eco-luxury villa" site — warm off-white canvas, floating dark pill nav, pill eyebrows with a dot, 22 px-radius cards, photo cards with dark bottom gradients + frosted-glass chips, a full-bleed landscape behind a dark rounded footer card with a giant wordmark.** No marquees, no parallax, no sliders — motion is restrained (fade-up reveals + small hover scales).

---

## 1. Pages

| Slug (template) | Path | Type | Status | Height @1440 |
|---|---|---|---|---|
| home | `/` | landing | 200 | 8449 |
| about | `/about` | static | 200 | 6392 |
| villas | `/villas` | CMS index (6 items) | 200 | 4217 |
| villa-detail | `/villas/the-coastal-residence` (+5 more) | CMS detail | 200 | 3892 |
| activities | `/activities` | CMS index (8 items) | 200 | 4058 |
| activity-detail | `/activities/private-boat-trips` (+7) | CMS detail | 200 | 3880 |
| facilities | `/facilities` | static (6 items, no detail pages) | 200 | 3571 |
| vouchers | `/vouchers` | static (3 vouchers, no detail pages) | 200 | 3820 |
| journal | `/journal` | CMS index (6 posts) | 200 | 3457 |
| journal-detail | `/journal/the-art-of-traveling-slowly` (+5) | CMS detail | 200 | 4036 |
| gallery | `/gallery` (`?category=<Name>` filter) | static grid w/ filter | 200 | 3656 |
| contact | `/contact` | form | 200 | 3970 |
| booking | `/booking` | form | 200 | 2747 |
| 404 | any unknown path | utility | 404 | 1822 |

Nav order: About · Villas · Activities · Facilities · Vouchers · Journal · Gallery · Contact + CTA "Book Your Stay" (→ /booking). Footer columns: Explore (Home, About, Villas, Activities, Facilities) · Stay (Vouchers, Gallery, Journal, Book Your Stay, Contact) · Contact (email, phone, address, hours). Socials: Instagram, Facebook, LinkedIn.

**Bali remap suggestion:** villas → Tours (CMS), activities → Activities/Experiences (CMS), facilities → Why Us / Inclusions, vouchers → Packages / Gift vouchers, journal → Blog, gallery, contact, booking (tour booking request form). Keep the same page types & section order.

---

## 2. Global tokens

### 2.1 Fonts

| Role | Family | Weights used | Source |
|---|---|---|---|
| Display / headings / buttons / logo | **General Sans** (Indian Type Foundry, via Fontshare — free; not a Google Font) | 500 (all headings, buttons), 600 (logo wordmark) | Framer-hosted Fontshare copies: 500 → `https://framerusercontent.com/third-party-assets/fontshare/wf/3RZHWSNONLLWJK3RLPEKUZOMM56GO4LJ/BPDRY7AHVI3MCDXXVXTQQ76H3UXA63S3/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN.woff2` · 600 → `https://framerusercontent.com/third-party-assets/fontshare/wf/K46YRH762FH3QJ25IQM3VAXAKCHEXXW4/ISLWQPUZHZF33LRIOTBMFOJL57GBGQ4B/3ZLMEXZEQPLTEPMHTQDAUXP5ZZXCZAEN.woff2`. For our build: self-host from fontshare.com (`api.fontshare.com/v2/css?f[]=general-sans@500,600`) with `next/font/local`. |
| Body / UI / eyebrows / nav links | **Inter** (Google Font) | 400, 500 (+ 400 italic, 700 loaded but unused) | Framer-hosted Inter (latin 400: `framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`, latin 500: `.../UjlFhCnUjxhNfep4oYBPqnEssyo.woff2`). Use `next/font/google` Inter. |

Fallback stacks are Framer's `"General Sans Placeholder"` / `"Inter Placeholder"` (metric fallbacks) — use `sans-serif`.

### 2.2 Type scale (measured; 1440 / 810 / 390)

| Token | Family / weight | Size | Line-height | Letter-spacing | Transform | Default colour |
|---|---|---|---|---|---|---|
| display-404 | GS 500 | 160 / – / – | ≈1.0 | – | – | #f4f6f1 |
| h1 (hero & page heroes) | GS 500 | **64 / 52 / 40** | 1.05 (67.2 / 54.6 / 42) | −0.04em (−2.56 / −2.08 / −1.6) | none | #f4f6f1 |
| h2 (section titles, stat values) | GS 500 | **44 / 38 / 30** | 1.10 (48.4 / 41.8 / 33) | −0.03em (−1.32 / −1.14 / −0.9) | none | #1a1d18 (light bg) / #f4f6f1 (dark bg) |
| h3 (card titles) | GS 500 | **24 / 22 / 20** | 1.25 | −0.02em (−0.48 / −0.44 / −0.4) | none | #1a1d18 / #f4f6f1 on photo cards |
| h4 (small card titles, FAQ question, footer newsletter line, gallery captions) | GS 500 | **18 / 18 / 17** | 1.30 | −0.01em | none | #1a1d18 / #f4f6f1 |
| logo wordmark (nav) | GS 600 | 18 | 1.0 | **+2.52px (0.14em)** | uppercase text | #f4f6f1 |
| button label | GS 500 | **15 / 15 / 14** | 1.0 | −0.01em | none | per variant |
| body-lg (intros, section paras, article body) | Inter 400 | **18 / 17 / 16** | 1.6 (28.8) | −0.01em | none | #5c6557 (light) / rgba(244,246,241,.85) on hero |
| body (FAQ answers, form intros, article small) | Inter 400 | 16 | 1.6 (25.6) | 0 | none | #5c6557 |
| small (card descriptions, nav links, footer links, stat labels) | Inter 400 | **14 / 14 / 13** | 1.55 (21.7) | normal | none | #5c6557 / rgba(244,246,241,.62–.8) |
| input text | Inter 400 | 15 | – | – | – | #1a1d18; placeholder rgba(92,101,87,.8) |
| form label | Inter 400 | 14 | – | normal | none | #1a1d18 |
| eyebrow / chip / meta | Inter 500 | **12 / 12 / 11** | 1.2 | **+0.08em (0.96px)** | **UPPERCASE** | #5c6557 on sage pill, #f4f6f1 on glass pill, #2f3a2c for numbers, #8a9b7c accent label, rgba(244,246,241,.5) footer column headings |

Headline wrapping: h1 max-width 920 (home) / 860 (page hero) / 820 (detail hero); h2 centered headers max 760; left headers 576 (or 420 in Glimpse).

### 2.3 Colour palette (Framer tokens, exact)

| Token (Framer) | Hex | Role / where | Remap → Bali Majesty (gold #F2B81A + black + white) |
|---|---|---|---|
| `--token-KNfAeDWV3` | **#eef0ea** | page/body background (warm off-white with green tint); footer top fade start | warm off-white e.g. #F6F4EE |
| `--token-aEJrqnkWQ` | **#e2e8dc** | alternate section bg (Experiences, Find Your Escape, Mission, FAQ, article pages); eyebrow pill bg; image placeholder; outline-button hover; FAQ icon bg | light warm grey #ECE9E1 |
| `--token-YVpeyYhs7` | **#f7f8f4** | card surface (all light cards, stats, FAQ rows, form cards, outline buttons, number chips) | #FBFAF7 / white |
| `--token-rL0n4aq16` | #ffffff | inputs, Team section bg, article-card hover bg | #fff |
| `--token-tm9lPaRWU` | **#1d231b** | nav pill bg, dark section (Difference), photo-card base, footer card; primary-button hover | near-black #111111 |
| (no token) | #262e24 | dark cards inside dark section | #1C1C1C |
| (no token) | #2a3228 | newsletter field bg in footer | #222 |
| `--token-m0f_q_Gl2` | **#2f3a2c** | PRIMARY button bg, reserve/help cards, active gallery filter, link colour in articles, number text, dot on sage button | black #0E0E0E (or keep near-black) |
| `--token-OyfjefGUp` | **#c8d3bd** | SECONDARY (sage) button bg on dark/photo (nav CTA, hero CTA), dots on glass chips, open-FAQ icon bg | **gold #F2B81A** (this is the accent slot) |
| `--token-TVht7alxr` | **#8a9b7c** | dots inside light eyebrow pills, "Visit us" label, difference-card dots | gold-dark #C9940A |
| `--token-lNE0htEoT` | **#1a1d18** | primary text on light | #111 |
| `--token-JXQYd9dSC` | **#5c6557** | secondary text on light (paras, descriptions) | #5A5A5A |
| `--token-zqIFIWQOA` | **#f4f6f1** | text on dark/photo (used at alphas .5/.55/.62/.7/.72/.8/.85/.92) | #FFFFFF at same alphas |
| `--token-STuCFtagl` | #1a1d181a (10%) | dividers on light | rgba(17,17,17,.1) |
| hairline borders | rgba(26,29,24,.06) cards · .18 outline buttons · .10 filter chips / #1a1d180f inputs | | same alphas on black |
| dark hairlines | rgba(255,255,255,.08) dark cards · .10 footer · .12 nav · .25 glass chips · .30 glass button | | same |
| glass chip | bg rgba(20,24,19,.38) + `backdrop-filter: blur(10px)` + 1px rgba(255,255,255,.25) | | rgba(0,0,0,.38) |
| glass button | bg rgba(255,255,255,.14) + blur(12px) + 1px rgba(255,255,255,.3) | | same |

Overlays/gradients (all based on rgb(20,24,19) — remap to black):
- Home hero overlay: `linear-gradient(180deg, rgba(20,24,19,.55) 0%, rgba(20,24,19,.25) 45%, rgba(20,24,19,.7) 100%)`
- Page hero overlay: `(.6 0%, .3 45%, .75 100%)`; detail hero `(.5 0%, .15 40%, .8 100%)`; 404 `(.55, .45 50%, .75)`
- CTA banner overlay: flat rgba(20,24,19,.45) (.48 on some pages)
- Villa/photo card shade: `linear-gradient(180deg, rgba(20,24,19,.15) 0%, rgba(20,24,19,0) 35%, rgba(20,24,19,.82) 100%)`
- Gallery card shade: `linear-gradient(180deg, rgba(20,24,19,0) 45%, rgba(20,24,19,.8) 100%)`
- Footer top fade: `linear-gradient(180deg, #eef0ea 0%, rgba(238,240,234,0) 100%)`, 240 px tall, over the footer landscape photo.

No box-shadows anywhere in the design (only the Framer badge). Depth comes from hairline borders + bg steps.

### 2.4 Spacing & layout

| | 1440 (≥1200) | 810 (810–1199) | 390 (<810) |
|---|---|---|---|
| Container max-width | **1200** (centered) | fluid (746) | fluid (350) |
| Section side padding | **40** | **32** | **20** |
| Section vertical padding | **120** | **96** | **72** |
| Header→content gap in a section | 56 (48 on FAQ / More / Journal) | 56 | 56 |
| Card grid gap | 24 (gallery-page 20, Glimpse 16) | 24 | 20 (stacked) |
| Grid columns: 3-col lists (activities, villas, journal, vouchers, facilities, stories) | 3 × 384 | 2 × 361 | 1 |
| 4-col lists (difference, values, team) | 4 × 282 | 2 × 361 | 1 |
| 2-col split rows (Welcome, Who We Are, Location, Contact) | 576 + 48 gap + 576 | 2 cols, wrap | stacked, gap 48 |
| Framer breakpoints | `(min-width:1200px)` | `(min-width:810px) and (max-width:1199.98px)` | `(max-width:809.98px)` |

Section header block: eyebrow pill → 18 px → h2 → 18 px → para (max 760 centered, or 576 left).

### 2.5 Radii

`100px` pills (nav, all buttons, chips, eyebrows, dots, newsletter form) · **28** large surfaces (CTA banner card, footer card, form cards, reserve/help cards, article banner, contact/side images) · **24** split-row images (Welcome/Who/Location/Comfort) · **22** cards (activity, villa, journal, voucher, facility, story, difference, value, info, gallery) · **18** small tiles (stats, fact tiles, address box, FAQ rows) · **16** media inside padded cards (10 px inset) · **14** inputs/selects/textarea · 26 mobile nav pill · 5 checkbox. Nav pill on mobile 26 (not 100).

### 2.6 Image aspect ratios (1440)

Home hero 1440×900 (full-bleed, 100vh) · page hero 1440×640 · detail hero 1440×738 · activity/experience card media 364×250 (≈1.46:1) · villa card 384×460 (home, ≈0.83) / 384×480 (villas page, 0.8) / 384×440 (more villas) · journal card media 364×240 (≈1.52) · voucher media 364×230 · facility media 364×280 (1.3) · team portrait 282×340 (≈0.83) · Glimpse gallery tile 358×300 (1.19) · gallery page tile 387×420 (≈0.92) · Welcome image 576×480 (1.2) · Who image 576×520 · Location image 576×460 · contact image 544×640 · booking side image 360×280 · article banner 1200×560 · CTA banner bg 1240×485 (or 457/505) · footer bg photo 1440×922 (landscape, full-bleed).

---

## 3. Global components

### 3.1 Header / nav (`Nav Wrapper`)
- `position: fixed; top:0; z-index:10`, wrapper padding `16px 24px 0`, transparent. **No scroll state change** (same look at top, scrolled, scrolled-up — verified). Floats over hero and over light sections alike.
- Desktop pill (`nav`): width 1120 (max 100%), height 61, bg #1d231b, radius 100, padding `8px 8px 8px 26px`, 1px border rgba(255,255,255,.12), `justify-content: space-between`.
  - Left: logo text "VELTRAVEL" GS 600 18px, +2.52px tracking, #f4f6f1.
  - Center: 8 links, gap 26, Inter 14/21.7 rgba(244,246,241,.72); hover → #f4f6f1 (`transition: color .2s cubic-bezier(.44,0,.56,1)`); **active page = full #f4f6f1**.
  - Right: Secondary (sage) button "Book Your Stay" 166×45.
- Tablet (810) AND mobile (390) use the **Phone** variant: pill width = viewport − 24/48, height 60, radius **26**, padding `0 20px`; logo left, 26×26 hamburger (3 lines) right.
  - Open: the same dark card grows downward (dropdown inside the pill, not full-screen): links stacked left, Inter 13px rgba(244,246,241,.62), ≈38 px row pitch, then an Actions row with the "Book Your Stay" secondary button (x 32, y 393). Hamburger morphs to **X**. Open is near-instant (<70 ms measured; Framer variant swap) — use ~0.25 s height/opacity ease.

### 3.2 Buttons (all: height 45, padding `15px 24px`, gap 10, radius 100, `overflow: clip`, label GS 500 15px −0.15px, **trailing 6×6 dot** radius 100)
| Variant | Bg | Label | Border | Dot | Hover (≈0.2–0.3 s ease) |
|---|---|---|---|---|---|
| Primary (dark) | #2f3a2c | #f4f6f1 | none | #c8d3bd | bg → #1d231b; dot scale 1 → **1.7** |
| Secondary (sage) | #c8d3bd | #1a1d18 | none | #2f3a2c | bg → #d6e0cb; dot scale 1.7 |
| Light (glass, on photos) | rgba(255,255,255,.14) + blur(12px) | #f4f6f1 | 1px rgba(255,255,255,.3) | #f4f6f1 | bg → rgba(255,255,255,.26); dot scale 1.7 |
| Outline (on light) | #f7f8f4 | #1a1d18 | 1px rgba(26,29,24,.18) | #2f3a2c | bg → #e2e8dc; dot scale 1.7 |
| Form submit (`button`) | #2f3a2c, full width, height 47, padding `16px 24px` | #f4f6f1 | – | sage dot | bg → #1d231b |
Mobile: label 14px, same height.

### 3.3 Eyebrow pill / chips
- Light: bg #e2e8dc, 1px rgba(26,29,24,.06), padding `7px 14px`, gap 8, radius 100, height 28; 6×6 dot #8a9b7c; label Inter 500 12px uppercase +0.96px #5c6557.
- Glass ("Light"): bg rgba(20,24,19,.38) + blur(10px), border rgba(255,255,255,.25); dot #c8d3bd; label #f4f6f1. Used for hero eyebrow, hero highlight chips (4 in a row, gap 10), location chips on villa/gallery cards, dark-section eyebrow.
- Number chip (on card media): bg #f7f8f4, padding `6px 12px`, radius 100, absolute top/left 14; text "01" Inter 500 12 #2f3a2c.
- Price chip (voucher): same, padding `8px 14px`.
- Category chip (journal): bg #e2e8dc, padding `6px 12px`.

### 3.4 Cards
1. **Activity / Experience card** (384×≈486): outer bg #f7f8f4, 1px rgba(26,29,24,.06), radius 22, **padding 10**; media 364×250 radius 16 with number chip; body padding `20px 12px 12px`, gap 12: h3 24 → description Inter 14 #5c6557 (≈20 w) → 8 px spacer → Outline button "Discover Experience"/"View Details". No hover on the card itself (only the button).
2. **Villa / photo card** (384×460/480, `<a>`): bg #1d231b, radius 22, padding 22, `justify-content: space-between`; full-bleed image + shade gradient; top: glass location chip (uppercase, e.g. "MALIBU COAST, CALIFORNIA"); bottom: h3 24 #f4f6f1 → Inter 14 rgba(244,246,241,.8) (≈12 w) → "VIEW VILLA" Inter 500 12 uppercase + dot. **Hover: image scale 1 → 1.06, dot scale 1.8** (≈0.3–0.4 s ease-out).
3. **Journal card** (`<a>`, 384×468): like activity card (pad 10, media 364×240 r16); body `18px 12px 14px` gap 12: meta row (category chip + read time "5 Min" + date, Inter 14 #5c6557) → h3 24 (2 lines) → excerpt Inter 14, clipped ~3 lines. **Hover: card bg → #ffffff, image scale 1.06.**
4. **Voucher card** (384×≈610): pad 10, media 364×230 + price chip "FROM $XXX"; body `22px 14px 14px` gap 14: h3 → para (≈14 w) → divider rgba(26,29,24,.1) → "INCLUDED" eyebrow + bullet list (4 items, Inter 14) → Primary button "Explore Voucher".
5. **Facility card** (384×437): pad 10, media 364×280; body is a **row**: number "01" (h3 size 24, muted) + [h3 title + description 14]. 
6. **Feature/value card** (light 282×240 or dark 282×240): padding 28, gap 40, radius 22; top row: 8×8 dot + number "01" Inter 12; body: h4 18 + description 14 (≈10–16 w). Dark variant bg #262e24, border rgba(255,255,255,.08), dot #8a9b7c, text rgba(244,246,241,.7). Mission/Vision = same card, 2-col 588 wide.
7. **Testimonial (Story) card** (384×≈420): bg #f7f8f4, padding 32, gap 28, radius 22; 30×30 quote-mark SVG → quote Inter 18/28.8 #1a1d18 (≈15–25 w, in quotes) → divider → name h4 18 / location Inter 14 / "STAYED AT …" eyebrow 12.
8. **Team card**: no box (bg white on white section), gap 18: portrait 282×340 radius 22 → name h4 18 → role eyebrow 12 uppercase → bio Inter 14 (≈9 w).
9. **Gallery tile** (358×300 home / 387×420 page): radius 22, padding 20, space-between; glass category chip top-left; bottom h4 18 #f4f6f1 + caption Inter 14 rgba(.8) (≈7 w). No hover change measured; **no lightbox** (click does nothing).
10. **Stat tile** (184×120): bg #f7f8f4, 1px #1a1d180f, radius 18, padding 22, gap 6: value h2-size 44 ("6", "8", "24/7") + label Inter 14 #5c6557.
11. **Fact tile** (detail pages, 256×84): radius 18, padding `20px 22px`, gap 6: eyebrow label ("GUESTS") + h4 value ("Up to 8 guests").
12. **Info card** (contact, 288×≈180): radius 22, padding 28, gap 14: top row (icon/dot + eyebrow "EMAIL US") → h4 value → Inter 14 note (≈10 w). **Hover: translateY(−8px).**
13. **Reserve card** (detail pages): bg #2f3a2c, radius 28, padding 32, gap 16, **`position: sticky; top: 110px`**: eyebrow "RESERVE THIS VILLA" → price h3 ("From $890 / night") → para rgba(.7) (≈26 w) → Secondary "Book Your Stay" + Light "Ask a Question" (stacked, gap 10).

### 3.5 FAQ accordion
- List max-width 820, gap 12. Row (closed): bg #f7f8f4, 1px rgba(26,29,24,.06), radius 18, padding `22px 24px`; question h4 18; right 32×32 circle icon bg #e2e8dc with "+" (stroke #2f3a2c, 1.5).
- Open: icon rotates **45°** (+ → ×) and bg → #c8d3bd; answer Inter 16/25.6 #5c6557 (≈20 w) appears below. **Multiple rows can be open at once** (independent toggles). Below list: "Have More Questions?" h4 + Primary "Contact Us" centered (gap 16).
- 7 Qs on About, 4 on Vouchers.

### 3.6 Forms (contact & booking)
- Form card: bg #f7f8f4, 1px #1a1d180f, radius 28, padding 40 (24 on tablet), gap 28. Header: eyebrow pill → h2 44 → Inter 16 intro (≈15 w).
- Fields in 2-col rows (gap 16, row gap 18); label Inter 14 #1a1d18, 8 px above field. Input wrapper: bg #fff, 1px #1a1d180f, radius 14, padding `14px 16px`, height 52; text Inter 15. Native `<select>` (same box, right padding 16, custom chevron) and native `type=date`. Textarea height 150. Checkbox 18×18 radius 5. **No visible focus style change** (add our own gold ring).
- Contact fields: Full Name, Email Address, Phone Number (Optional), Subject (select), Your Message, privacy checkbox, submit "Send Message".
- Booking fields: Full Name, Email, Phone, Number of Guests (select), Check-in Date, Check-out Date, Accommodation Preference (select), Interested Experiences (select), Special Requests (textarea), privacy note (Inter 14, ≈22 w), submit "Send Booking Request".
- Hidden honeypot inputs exist (website, company, …) — Framer form spam protection; replicate with one hidden field.

### 3.7 CTA banner (`Final CTA` / `CTA Banner`)
Section padding `40px 24px 0` (no bottom padding — it overlaps into the footer's fade). Card max 1240, radius 28, padding `120px 40px` (80/20 mobile), full-bleed photo + flat overlay rgba(20,24,19,.45); centered content max 720, gap 22: glass eyebrow → h2 44 #f4f6f1 → Inter 18 rgba(.85) (≈12–20 w) → buttons (Secondary + Light, gap 12). Height ≈485.

### 3.8 Footer (signature element)
- Section: full-bleed **landscape photo** (1440×922) background; padding `220px 24px 24px` (tablet 220/24, mobile `140px 12px 12px`); a 240 px fade from page bg (#eef0ea) to transparent at the top so the photo emerges from the page.
- Footer card: max 1240, bg #1d231b, radius 28 (24 mobile), padding `56px 56px 32px` (mobile `36px 22px 24px`), gap 56 (40 mobile).
  - Top row (wrap, gap 48/64): **Newsletter** (max 440): h4 18 #f4f6f1 (≈12 w) → pill form bg #2a3228, 1px rgba(255,255,255,.1), radius 100, padding `6px 6px 6px 20px`: email input (placeholder "Enter your email") + "Subscribe" dark button (#2f3a2c, sage dot, hover #1d231b). **Columns** (right-aligned, gap 64): Explore / Stay / Contact — heading Inter 500 12 uppercase rgba(.5), 14 px gap, links Inter 14 rgba(.62) → hover #f4f6f1 (.2 s), current page white; contact column rgba(.7).
  - **Giant wordmark**: SVG of the brand name, full card width (1128×207 at 1440; 650×119 tablet; 322×59 mobile), colour ≈#e6e9e1. → Replace with "BALI MAJESTY" wordmark SVG (fit-to-width).
  - Divider 1px rgba(255,255,255,.1) → bottom row: © line Inter 14 rgba(.55) left, socials (gap 24, Inter 14 rgba(.62)) right.

---

## 4. Per-page section breakdown (1440)

Shared hero patterns:
- **Home hero** (100vh, 1440×900): full-bleed photo + overlay; padding `160px 40px 56px`; content column centered (max 920, gap 24): glass eyebrow (3–4 w) → h1 64 (8 w, 2 lines) → intro Inter 18 rgba(.85) (≈19 w, max 640) → buttons row (Secondary "Explore Our Villas" + Light "Book Your Stay", gap 12) ; pinned at bottom (y≈816): **4 glass highlight chips** (2–3 w each, e.g. "6 PRIVATE VILLAS").
- **Page hero** (inner pages, 640 tall; 540 mobile): photo + overlay; padding `190px 40px 96px`, content **bottom-aligned & centered** (max 860, gap 22): glass eyebrow (2–4 w) → h1 64 (5–8 w, 2 lines) → Inter 18 para (≈13–27 w).
- **Detail hero** (738 tall): padding `180px 40px 72px`, content bottom-**left** aligned in the 1200 container: glass location chip → h1 64 (2–4 w, max 820) → summary Inter 18 (≈11–16 w, max 620).

### 4.1 Home (`/`)
| # | Section | Bg | Layout & elements | Copy length | Images | Motion |
|---|---|---|---|---|---|---|
| 1 | Hero | photo | see above | eyebrow 4 w, H1 8 w, para 19 w, 2 btns, 4 chips | 1 (16:10 full-bleed) | load stagger (see §5) |
| 2 | Welcome | #eef0ea | centered header (eyebrow 3 w + H2 8 w, 2 lines, max 760) → row: image 576×480 r24 left / text right (para 40 w, 3 stat tiles in a row, Primary btn) | | 1 | reveal |
| 3 | Experiences | #e2e8dc | header row: left (eyebrow + H2 7 w, 2 lines) / right (para 17 w + Outline "View All Activities"), aligned bottom → 3-col grid of 5 activity cards (row 2 has 2, left-aligned) | card: title 2–4 w, desc 13–23 w | 5 | reveal per card |
| 4 | Villas | #eef0ea | centered header (eyebrow 2 w, H2 6 w, para 24 w) → 3×2 grid of villa photo cards (384×460) → centered Primary "Explore All Villas" | card desc 9–14 w | 6 | reveal |
| 5 | Difference | #1d231b | centered header (glass eyebrow 3 w, H2 9 w white) → 4-col dark feature cards | card title 2 w, desc 9–16 w | 0 | reveal |
| 6 | Glimpse of Paradise | #eef0ea | row: left text column (max 420: eyebrow 1 w, H2 4 w on 2 lines, para 13 w, Primary "Explore Gallery"), vertically centered / right 2×2 grid of gallery tiles 358×300 (gap 16) | tile: title 2–4 w, caption 6–8 w | 4 | reveal |
| 7 | Find Your Escape (location) | #e2e8dc | row: left (eyebrow "LOCATION", H2 3 w, para 21 w, address box r18 [label "VISIT US" in #8a9b7c + h4 address], Primary "Get Directions" → maps) / right image 576×460 r24 (aerial) | | 1 | reveal |
| 8 | Final CTA | #eef0ea | CTA banner card (§3.7): eyebrow "FINAL CALL", H2 6 w, para 20 w, Secondary "Book Your Stay" + Light "Contact Our Team" | | 1 | reveal |
| 9 | Footer | photo | §3.8 | | 1 | – |

### 4.2 About
1. Page hero (eyebrow 2 w, H1 6 w, para 27 w).
2. Who We Are — #eef0ea, row: image 576×520 r24 left / right: eyebrow + H2 6 w (2 lines) + 2 paras (29 w, 21 w).
3. Mission & Vision — #e2e8dc, centered header (H2 5 w) → 2-col light feature cards (label "MISSION"/"VISION", h4, desc 13–15 w).
4. Values — #eef0ea, centered header (H2 5 w) → 4-col light feature cards (01–04, desc 11–14 w).
5. Team — **#ffffff**, centered header (H2 3 w + para 9 w) → 4-col team cards (portraits 282×340).
6. Guest Stories — #eef0ea, centered header (H2 4 w) → 3 testimonial cards.
7. FAQ — #e2e8dc, centered header (H2 3 w) → accordion (7 rows) → "Have More Questions?" + Primary "Contact Us".
8. Footer.

### 4.3 Villas (index)
Page hero (H1 6 w, para 24 w) → Villas grid section (#eef0ea; centered header eyebrow 3 w, H2 3 w, para 23 w; 3×2 villa photo cards 384×480) → Difference (identical to home #5) → CTA banner (H2 6 w, 2 btns) → Footer.

### 4.4 Villa detail
1. Detail hero (location chip, H1 3 w, summary 11 w).
2. Details — #eef0ea, padding `96px 40px 120px`; row: **Main 792** (gap 40): 3 fact tiles (Guests / Bedrooms / Rate) → rich text: H2 "About the residence" + 2 paras (43 w, 30 w) + H3 "What's included" + bullet list (4 items, 5–6 w) + closing para (26 w). **Right 360: sticky Reserve card** (top 110).
3. More Villas to Discover — #e2e8dc, centered header (eyebrow "KEEP EXPLORING", H2 4 w) → 3 villa photo cards (384×440).
4. CTA banner → Footer.

### 4.5 Activities (index)
Page hero (H1 8 w, para 23 w) → Activities section (#eef0ea, centered header H2 6 w on 2 lines + para 20 w; 3-col grid of 8 activity cards, button "View Details") → CTA banner (H2 5 w, para 12 w, 1 Secondary btn "Plan Your Experience"; card height 457) → Footer.

### 4.6 Activity detail
Detail hero (glass eyebrow "CURATED EXPERIENCE", H1 3 w, summary 16 w) → Details (fact tiles: Experience # / Duration "Half day, 4 hours" / Best Time "Morning"; rich text: H2 "The experience" + 2 paras 36–37 w + H3 "Good to know" + 4 bullets; sticky Reserve card "Plan Your Experience" + "Ask a Question") → More (#e2e8dc, H2 7 w, 3 activity cards) → CTA banner → Footer.

### 4.7 Facilities
Page hero (H1 7 w, para 19 w) → Facilities (#eef0ea, centered header H2 4 w + para 12 w; 3×2 facility cards with number + title + desc 11–13 w) → "Made for Your Comfort" (#e2e8dc; row: text left [eyebrow 4 w, H2 4 w 2 lines, para 16 w, Primary "Book Your Stay"] / image 576×480 right) → Footer.

### 4.8 Vouchers
Page hero (H1 6 w, para 20 w) → Vouchers (#eef0ea, H2 5 w, 3 voucher cards) → CTA banner (H2 6 w, para 13 w, 1 btn) → Voucher FAQs (#eef0ea, max 820, 4 rows) → Footer.

### 4.9 Journal (index)
Page hero (H1 8 w, para 16 w) → Articles (#eef0ea, centered header H2 4 w; 3×2 journal cards) → CTA banner (H2 6 w 2 lines, para 11 w, 1 btn; card 505 tall) → Footer.

### 4.10 Journal detail
1. Article header — **#e2e8dc, no photo hero** (nav floats on light bg); padding `180px 40px 56px`, centered max 880: meta row (category chip + "5 Min read" + date, gap 12) → H1 64 (5 w) → excerpt Inter 18 (18 w, max 640).
2. Article — #e2e8dc: banner image 1200×560 r28 → full-width divider (1px rgba(26,29,24,.12)) → body max 720, padding-top 64, gap 48: rich text (P Inter 18/28.8 #1a1d18; H2 44 & H3 24 with margin-top 20; UL bullets Inter 18; paragraph spacing 20) → Post navigation: "Previous: …" / "Next: …" links (Inter 16, #2f3a2c, underline).
3. More From the Journal — #e2e8dc, 3 journal cards.
4. CTA banner (2 btns) → Footer.

### 4.11 Gallery
Page hero (H1 8 w, para 13 w) → Gallery (#eef0ea, padding `100px 40px 120px`, gap 40): **filter chip row** (8 chips: All Photos, Villas & Suites, Swimming Pool, Coastal Views, Nature & Gardens, Dining Experiences, Activities, Guest Moments; chip padding `11px 18px`, r100, bg #f7f8f4, 1px rgba(26,29,24,.1), Inter 500 12 uppercase; active = bg/border #2f3a2c + light text; hover → #e2e8dc). Clicking sets `?category=…` and filters the grid (no animation measured). Grid 3 × 387, gap 20, tiles 387×420 → CTA banner (H2 3 w, para 6 w, 1 btn) → Footer.

### 4.12 Contact
Page hero (H1 5 w, para 18 w) → Contact Info (padding `100px 40px 40px`; row of 4 info cards, gap 16: Email / Call / Visit / Hours) → Message (padding `40px 40px 120px`; row gap 32: form card 624 left / image 544×640 r28 right) → Find Your Way (#e2e8dc; same as home location section: H2 5 w, para 15 w, address box, "Get Directions") → CTA banner (H2 6 w, para 8 w, 1 btn) → Footer.

### 4.13 Booking
Page hero (H1 8 w, para 20 w) → Booking (padding `100px 40px 120px`; row gap 32: form card 808 left / Assistance column 360 right: dark Help card r28 [H3 "Need Assistance?" + para 15 w] → 2 info cards (email, phone) → side image 360×280 r28) → Footer (no CTA banner).

### 4.14 404
Full-height photo hero (900): overlay, content max 760 centered: glass eyebrow ("ERROR 404") → "404" 160px GS 500 → H2 7 w (2 lines) → para 28 w → Secondary "Back to Homepage" + Light "Explore Our Destinations" → small support line (8 w) → Footer.

---

## 5. Motion catalogue

| Effect | Where | Spec |
|---|---|---|
| **Load/appear stagger** (Framer appear, runs on page load) | Hero content on every page | from `opacity: 0.001, y: 30` → `opacity 1, y 0`; **duration 1 s, ease cubic-bezier(0.22, 1, 0.36, 1)** (easeOutQuint-ish), tween. Delays — home: eyebrow 0.1, headline 0.2, intro 0.35, buttons 0.5, highlight chips 0.7. Page heroes: eyebrow 0.1, title 0.2, para 0.35. Detail: chip 0.1, title 0.2, summary 0.3. Journal detail: meta 0.1, title 0.2, excerpt 0.3, banner 0.35. 404: 0.1→0.6 in 0.1 steps. The hero background image does NOT animate. |
| **Scroll reveal** (whileInView, once) | Section headers, header-side blocks, split-row image & text, every card/grid item, CTA banner content, forms, reserve card, FAQ rows | from `opacity 0, translateY(40px)` → `1, 0`. Measured ≈ 0.8–0.9 s total, fast ease-out (34 % at 130 ms, 94 % at 400 ms) → use `duration 0.8, ease [0.22,1,0.36,1]`. **No stagger** — items in the same row fire together; each row fires when it enters the viewport (threshold ≈ entering bottom). |
| Button hover | all buttons | bg colour shift + trailing dot `scale 1 → 1.7` (≈0.25 s ease). |
| Photo card hover | villa cards, journal cards | image `scale 1 → 1.06` (≈0.4 s ease-out, clipped by radius); villa dot `scale 1.8`; journal card bg → #fff. |
| Info card hover | contact info cards | `translateY(-8px)` ≈0.3 s. |
| Link hover | nav + footer links | colour alpha → 1, `color .2s cubic-bezier(.44,0,.56,1)`. |
| Filter chip hover | gallery | bg #f7f8f4 → #e2e8dc. |
| FAQ | accordion | icon rotate 45° + bg → #c8d3bd; answer expands (height auto) — use ≈0.3 s ease. |
| Mobile menu | phone nav | pill expands to dropdown; hamburger → X; links fade in. |
| Sticky | detail pages | Reserve card `position: sticky; top: 110px`. Nav is `position: fixed`. |
| None | – | **No** scroll-linked parallax, no marquee/ticker, no carousels/sliders, no loader, no page transitions (route change is instant), no cursor effects, no counters. |

Implementation note: the project already has `lenis` installed — optional smooth scroll; reveals via IntersectionObserver + CSS transitions or `motion` (not installed; CSS is enough).

---

## 6. Responsive notes

**810 (tablet, 810–1199):**
- Nav switches to the Phone (hamburger) variant at tablet already (pill 762 wide, radius 26).
- Type: h1 52, h2 38, h3 22, body-lg 17; small 14; eyebrow 12.
- Section padding 96 / 32. Home hero = 100vh (1080 at that viewport), content still centered; highlight chips wrap to 2 rows.
- 3-col and 4-col grids → **2 cols** (361 each, gap 24). Split rows stay 2-col (≈349 each) for Welcome / Glimpse (Glimpse gallery becomes 2 × 166). Stats wrap (2 + 1).
- Detail pages: Main and Reserve card wrap — facts become a narrow column (320) beside the reserve card (378), content below; reserve card no longer sticky-beside text.
- Booking: form card and Assistance column split 389 / 341 (form padding 24).
- Footer: padding-top 220; card 762, columns wrap under newsletter; wordmark 650 wide.
- CTA card 762 wide, same 120/40 padding.

**390 (mobile, <810):**
- Type: h1 40, h2 30, h3 20, h4 17, body-lg 16, small/nav 13, eyebrow 11, button 14.
- Section padding 72 / 20. Home hero ≈776 (content height, not 100vh) with padding `160px 20px 40px`; buttons side by side (fit 350); highlight chips stack centered (4 rows).
- All grids → **1 column**, gap 20. Split rows stack (image first, then text) with gap 48. Stats stack vertically (full-width tiles). Experiences header row stacks (title, then para + button).
- Page hero 540 tall, padding `150px 20px 64px`.
- CTA card padding `80px 20px`, buttons wrap to 2 rows (gap 12), radius 28.
- Footer: padding `140px 12px 12px`, card radius 24, padding `36px 22px 24px`, gap 40; newsletter full width, columns wrap in 2–3 per row (gap 32/40), wordmark 322 wide; bottom row wraps.
- Nav: pill 366×60 at 12 px inset; dropdown menu as described.

---

## 7. Could not extract / caveats
- Exact hover transition durations/easings for buttons & cards are inferred from 2 samples (120 ms, 900 ms) — Framer sets them in JS, not CSS `transition`.
- Scroll-reveal duration/ease inferred from sampling (~130 ms resolution); the appear (load) config is exact.
- Mobile menu open transition: Framer swaps variants almost instantly; a short height/opacity tween is a safe choice.
- FAQ answer expand easing not measurable (height reported via Framer variants); multi-open confirmed.
- Footer wordmark is an SVG (outlined text) — need our own SVG for "BALI MAJESTY".
- Template copy/images were not copied into the project (only reference screenshots).
