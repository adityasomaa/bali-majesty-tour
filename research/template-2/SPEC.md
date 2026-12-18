# Template 2: Marwa Travel (marwa-travel.framer.website) → `/preview-2`

Extracted 2026-12-18 with Playwright + `getComputedStyle` (Chrome, DPR 1). Raw data: `computed.json` (same folder). Screenshots: `research/shots/template-2/` (`<page>-1440|810|390.png`, plus `mobile-menu-closed/open-390.png`, `home-faq-open-1440.png`, `tours-sticky-stack-1440.png`, `hover-button-1440.png`, `home-1920-fold.png`).
Ignore in all screenshots: the floating "Marwa Template $79" and "Made in Framer" badges (bottom-right, fixed). They are template-marketplace chrome, not part of the design. The same goes for the "Google Sans" font (it is used only by that badge).

Overall character: a quiet, light, editorial "travel studio" look. White page, near-black `#121212` ink, everything grey-on-grey (`#FAFAFA` cards), one big full-bleed photo hero with rounded corners inset 8px from the viewport, and very large tight-tracked Satoshi headings (-6% tracking). The only "colour" comes from photography. No accent colour is used anywhere in the UI. The token `#ff5436` exists but does not render on any page. All CTAs are black pills paired with a separate black arrow circle.

---

## 1. Pages

| Route | Type | Height @1440 | Sections (in order) |
|---|---|---|---|
| `/` | Home | 9265 | Header, Hero, Explore, Tours, Experience, Video Tour, Plan Your Visit, Testimonials, Team, Blog, FAQ, CTA Block, Footer |
| `/tours` | Tours list | 4587 | Header, Page hero (eyebrow + H1 + side para + wide image), Tours list (alternating rows), CTA Block, Footer |
| `/tours/[slug]` (e.g. `/tours/desert-journey`) | Tour detail (CMS, 4 items) | 3883 | Header, H1, 2-col (content left / sticky pricing card right), More Experiences, CTA, Footer |
| `/about` | About | 6239 | Header, About hero (H1 + image + founder quote + image strip), Experience (3 cards + stats), Why Choose Us (bento), The Story, Tours (2×2), CTA, Footer |
| `/blog` | Blog list | 2638 | Header, page hero + featured post + 3-up grid, CTA, Footer |
| `/blog/[slug]` | Blog post (CMS, 4 items) | 3226 | Header, H1, 2-col (article left / sticky meta + newsletter card right), More to Explore, CTA, Footer |
| `/gallery` | Gallery | 3494 | Header, page hero, masonry-ish image grid (10 imgs), CTA, Footer |
| `/contact` | Contact | 2428 | Header, page hero, form + image, 3 contact info columns, CTA, Footer |
| `/legal/[slug]` (privacy-policy, terms-of-service) | Legal (CMS) | 3729 | Header, single text column (H1 + date + H4 sections), CTA, Footer |
| `/404` | Not found | 1653 | Header, centred H1 + para + button, CTA, Footer |

Nav: Tours, About, Blog, Gallery (+ Home in footer/mobile menu). Footer nav: Home, Tours, About, Blog, Gallery | Legal: Privacy Policy, Terms of Service, 404.
Every page ends with the **same CTA Block + Footer**. Slugs like `/sunset-ride` at root are 404 (a broken relative link in the template).

---

## 2. Global tokens

### 2.1 Fonts

| Family | Weights used | Role | Source |
|---|---|---|---|
| **Satoshi** (static) | 400, 500 (700 and italics are loaded but unused) | All headings, nav, eyebrows, most UI text | Fontshare (free, ITF FFL). Framer mirrors it at `framerusercontent.com/third-party-assets/fontshare/wf/...`. 400: `.../TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2`; 500: `.../P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2`. **Rebuild: download Satoshi from fontshare.com and self-host with `next/font/local`.** |
| **Satoshi Variable** | 400 | Body text in cards, button labels, prices, quotes, card titles (h6) | Fontshare variable: `.../NWBQYJIM7GCZ5XWD7D26ARB3VDY55ZRT/K63EV2KZIGKLE7RANQ2U42S6SVHU5RJ7/X6XYTKIVDUW7GZTZPZNN4EUM5KH54KHF.woff2`. In practice it renders the same as Satoshi 400, so one self-hosted Satoshi (variable) file covers both. |
| **Inter Display** | 500 | Only two places: the giant "95%" stat (80px) and the 12px chat-bubble text in the phone mockup | Framer-hosted Inter Display (`framerusercontent.com/assets/*.woff2`, URLs in `computed.json → fontFaces`). Rebuild: Google Fonts `Inter` (variable, `opsz` axis; it shows Display at large sizes) or simply use Satoshi. |

### 2.2 Type scale (computed; size / line-height / letter-spacing / weight)

Rule of thumb: display headings use lh 1.1 and tracking **-6%**. 30px and below use -4%. Body uses lh 1.3 and -3%. No uppercase anywhere (text-transform none site-wide).

| Role | Element | 1440 | 810 | 390 | Colour |
|---|---|---|---|---|---|
| Hero H1 | h1, Satoshi **400** | 96 / 105.6 / -5.76px | 72 / 79.2 / -4.32 | 60 / 66 / -3.6 | `#FAFAFA` @90% |
| Page H1 (inner pages) | h1, Satoshi 500 | ~96 (visually the same as the hero; "Desert Tours", "Contact Us") | ~72 | ~60 | `#121212` |
| Section H2 | h2, Satoshi 500 | 60 / 66 / -3.6 | 48 / 52.8 / -2.88 | 38 / 41.8 / -2.28 | `#121212` |
| Statement H3 (two-tone paragraph heading) | h3, Satoshi 500 | 42 / 46.2 / -2.52 | 34 / 37.4 / -2.04 | 27 / 29.7 / -1.62 | first clause `#121212`, rest `#404040` |
| Small statement H4 (Explore, CTA) | h4/h3, Satoshi 500 | 30 / 36 / -1.2 | 24 / 28.8 / -0.96 | 22 / 26.4 / -0.88 | `#121212` + `#404040` |
| Rating number "4.9" | h3 | 42 / 46.2 | 42 | 42 | `#121212` |
| Big stat "95%" | Inter Display 500 | 80 / 80 / +0.8 | 80 | (hidden) | white |
| Card title (tour, image card) | h6, Satoshi Variable 400 | 20 / 24 / -0.8 | 20 | 22 / 26.4 / -0.88 | white |
| Team card title | p, Satoshi Variable 400 | 22 / 26.4 / 0 | 22 | 22 | `#121212` |
| Mobile menu links / footer links | p, Satoshi 500 | 20 / 24 / 0 | 20 | 20 | white (footer) / `#121212` (menu) |
| Lead / body L | p, Satoshi 500 | 18 / 23.4 / -0.54 | 18 | 18 | `#404040` or `#121212` |
| Body M | p, Satoshi 500 **or** Satoshi Variable 400 | 16 / 20.8 / -0.48 | 16 | 16 | `#404040`, `#121212`, white |
| Nav link | p, Satoshi Variable 400 | 16 / 20.8 / -0.48 | n/a (burger) | n/a | `#121212` |
| Button label | p, Satoshi Variable 400 | 16 / 20.8 / -0.48 | 16 | 16 | white |
| Eyebrow pill | p, Satoshi 500 | 14 / 18.2 / -0.42 | 14 | 14 | `#121212` |
| Small UI (glass chips, form labels, inputs, "/ per person", person credit) | p, Satoshi 500 | 14 / 16.8 / 0 | 14 | 14 | white / `#404040` |
| Price number | Satoshi Variable 400 | 18 / 23.4 (with a 14px "$" before it and 14px "/ per person" after) | | | white |

Headings mix two tones inside one sentence: the first clause is `#121212` and the continuation is `#404040` (e.g. "With a love for nature and exploration, *we create meaningful routes…*"). Use `<span class="text-ink-2">` for the second part.

### 2.3 Colour palette (Framer tokens → usage → suggested remap)

| Token value | Used for | Remap for Bali Majesty (gold `#F2B81A` / black / white) |
|---|---|---|
| `#121212` | Primary ink (headings, body), button pill bg, arrow-circle bg, FAQ arrow, menu-button bars, blur strip under testimonial quote | black `#0F0F0F`/`#121212` (keep) |
| `#404040` | Secondary ink (2nd clause of headings, paragraphs) | keep |
| `#595959`, `#969696`, `#A6A6A6` | Tertiary text, placeholders, select chevron | keep |
| `#FFFFFF` | Page bg, text on photos, image-card arrow circle | keep |
| `#FAFAFA` | **Card surface**: eyebrow pill, Left Card, CTA block bg, FAQ rows, tour info cards, pricing card, form card, contact icon circles, mobile menu panel | keep (or a warm off-white `#FAF8F2` to sit better with gold) |
| `#FAFAFA` @90% (`#fafafae6`) | Hero H1, footer divider | keep |
| `#FAFAFA` @60% | Muted text on dark (footer column labels) | keep |
| `#F2F2F2` | Form input fill | keep |
| `#EDEDED`, `#EBEBEB`, `#F0F0F0`, `#F8F8F8` | Social icon circles (42px), dividers in info cards, inner grey surfaces | keep |
| `#1C1C1C`, `#171717`, `#0A0A0A` | Footer image dark overlay (`#0A0A0A` @80%), dark tags | keep |
| `rgba(255,255,255,.10)` + `backdrop-filter: blur(10px)` | Glass chips on the hero ("Private Trips"), icon cluster (blur 6px) | keep |
| `rgba(255,255,255,.30)` | 1px hero stroke line | keep |
| `rgba(255,255,255,.96)` | Nav bar bg (effectively white) | keep |
| `#FF5436` (token, unused) | nothing visible | **gold `#F2B81A`**. Introduce gold sparingly where Marwa uses `#121212` accents: the arrow-circle bg on hover, the eyebrow dot, active nav underline, price numbers, the "95%" stat. Keep the pills black, which is on-brand for black + gold. |

Overlays (on photos):
- Hero: `linear-gradient(180deg, rgba(18,18,18,0) 50%, rgba(18,18,18,.72) 100%)`.
- Image cards: `linear-gradient(180deg, rgba(84,84,84,0) 16%, rgba(0,0,0,.65) 100%)` (tour cards) or the softer `… 22–32% → rgba(0,0,0,.32)`.
- Blog cards: bottom `linear-gradient(rgba(10,10,10,0) 0%, rgba(10,10,10,.95) 100%)` panel.
- Testimonial and FAQ image cards: a `#121212` panel, 225px tall, at the bottom with `backdrop-filter: blur(10px)` and `mask: linear-gradient(transparent 0%, #000 100%)`. This produces the **progressive blur** under the text.

### 2.4 Layout & spacing

| | 1440 | 810 | 390 |
|---|---|---|---|
| Section max-width | **1520px** (centred; at 1920 the content runs 236 → 1684) | n/a | n/a |
| Section side padding | **36px** | **30px** | **20px** |
| Section vertical padding | **96px** top/bottom (About "Experience" uses 120) | **64px** | **48px** |
| Heading-block → content gap | 42px | 42px | 32px |
| Eyebrow → heading gap | 24px | 24 | 24 |
| Row/column gaps | cards 8px (tour row), 12px (Explore, FAQ), 64–72px between big columns | 8–12 | 8–12 |
| Header height | 66 (pad 20px 36px) | 61 | 61 (pad 20px) |
| Hero | full-bleed, 8px inset (`padding: 0 8px 8px`), inner pad 50px 42px, height ≈ 100vh − header (829 at 900vh) | inner 50/42, 810 tall | inner 48/24, 752 tall |
| CTA block | section `padding: 0 36px 96px`; inner card `padding: 96px 42px`, gap 42, bg `#FAFAFA`, r24 | inner 64/42 | inner 48/32 |
| Footer | top card inset 8px, inner `padding: 120px 40px 96px`, r24, height 427; bottom bar `padding: 32px 36px` | | |

Signature heading layout ("split heading"): eyebrow pill on its own line at x=36. The **H2 block is indented 64px** (`padding-left: 64px` on the Text Block row). On the same row, right-aligned and bottom-aligned (`justify-content: space-between; align-items: flex-end`), sits either a short right-aligned para (~15 words, 18px `#404040`, max-w ~335) or the pill+arrow button. Used in Tours, Video Tour, Testimonials, Blog, and every inner page hero (with an H1 instead of an H2).

Second signature ("offset statement"): eyebrow at left, and the H3 statement (42px, two-tone) starts at ~x=574 (FAQ, Plan Your Visit: `justify-content: space-between` with H3 max-width 830) or at x≈200 (Experience: the content column starts after the eyebrow).

### 2.5 Radii, shadows, effects

- **24px**: all large cards and images (hero inner, tour cards, CTA block, footer, blog cards, image cards, form card).
- **18px**: testimonial Left Card, some figures. **16px**: image wrappers, FAQ outer. **12px**: FAQ row content, form inputs, small inner panels. **10px**: testimonial ticker viewport. **8px**: newsletter input/button, gallery thumbs.
- **100px / 50px**: pills, eyebrows, glass chips, arrow circles. **100%**: avatars.
- Shadows: almost none. The play button uses a 3-step soft shadow (`0 .6px 1.8px -.8px rgba(0,0,0,.1), 0 2.3px 6.9px -1.7px rgba(0,0,0,.1), 0 10px 30px -2.5px rgba(0,0,0,.1)`). There are no borders on cards (border width 0 everywhere).
- Backdrop blur 10px (glass chips, blur strips), 6px (hero icon cluster). `filter: blur(3px)` on one decorative element.

### 2.6 Image aspect ratios (1440)

Hero 1424×829 (≈1.72, 390: 0.50 portrait) · Tour card 336×461 (**0.73 portrait**; 390: 1.41 landscape) · Explore cards 341×292 (1.17) and 443×233 (1.90) · Experience strip 3× 397×237 (1.67) · Video 1368×700 (1.95; 390: 1.07) · Plan card 414×360 (1.15) · Testimonial main 536×540 (1.0) · Team 290×304 / founder 310×313 (≈1.0) · Blog featured 907×520 (1.74) + 453×520 (0.87) · FAQ card 452×389 (1.16) · CTA 347×378 (0.92) + 347×315 (1.10) · Tours page rows 694×480 (1.45) · page-hero banner 1368×500 (2.74, about 2.51, blog 2.85) · Gallery 909×450 (2.02) + 451×450 (1.0) · Contact image 436×521 (0.84) · Detail hero image 841×450 (1.87) · About strip 155×158 (≈1.0) · Avatars 45×45, 48×48.

---

## 3. Global components

### Header (not sticky)
- `nav`, position relative (scrolls away; **not fixed and not transparent over the hero**). Height 66, bg white @96%, `padding: 20px 36px`, z 5.
- 3 zones, flex `justify-between`. **Left**: logo (mountain-glyph icon + wordmark "Marwa", 16px Satoshi Variable `#121212`). **Center**: "Based in: **Amber Valley**" ("Based in:" Satoshi 500 `#404040` and value 400 `#121212`, gap 4). **Right**: links Tours · About · Blog · Gallery, gap 20, 16px.
- Link hover: a 1px `#000` underline bar (r50) grows from 1px width at opacity 0 to the full text width at opacity 1 (spring). No colour change.
- 810 and 390: logo left, centre location still shown at 810 (hidden at 390), and a burger at right (34×20, three 2px `#121212` bars of 24/34/24px, right-aligned). Open state = full-screen panel `#FAFAFA` (896 tall), logo + X close at top, centred links Home/Tours/About/Blog/Gallery in Satoshi 500 20px `#121212`, 52px apart. See `mobile-menu-open-390.png`.

### Buttons
1. **Primary pill + arrow** (the main CTA everywhere): an `<a>` 206×50 holding two siblings, gap 4px.
   - Pill "Text Wrapper": bg `#121212`, r50, `padding: 14px 28px`, label 16px Satoshi Variable white.
   - Separate circle "Icon": 50×50, bg `#121212`, r50, white ↗ arrow svg 22px.
   - **Hover**: the label does a **text roll**, i.e. two stacked copies of the label slide up (translateY) so a new copy rolls in. The arrow rotates 45° (↗ to →) and grows 22 → 31px. Spring, ~0.4–0.6s.
   - 390: the arrow circle is dropped in some places; only the pill shows ("Start your trip", "See All Tours").
2. **Eyebrow pill** (label, not clickable): bg `#FAFAFA`, r100, `padding: 8px 16px`, 14/18.2 Satoshi 500 `#121212`, height 34. One or two words ("Explore", "Our Tours", "Video Tour", "Ready", "Testimonials", "Blog", "FAQ", "Start now"). Inside the CTA block it uses `#F0F0F0`.
3. **Glass chip** (hero): bg white @10%, backdrop blur 10px, r50, `padding: 12px 16px`, gap 6, 16px icon + 14px Satoshi 500 white text. Height 41.
4. **Image-card arrow**: white circle 42×42 (r50) with a dark ↗ 18px, top-right of the card. On card hover it grows to 59px and rotates 45°.
5. **Outline tag on image** ("Nature Path", "Your Journey"): transparent, 1px white border, r100, 14px white.
6. **Social icon buttons**: 42×42 `#EDEDED` circles (Instagram, Threads, LinkedIn).
7. Form submit (newsletter): full-width, h44, bg `#121212`, r8, 16px white.

### Cards
- **Tour card (image)**: `<a>` 336×461, r24, `padding: 24px`, overflow clip. The image is absolute and fills the card, with a dark gradient overlay. Content is `flex-col justify-between`: arrow circle at top-right; bottom-left title (20px white) + price row ("$" 14 + "49" 18 + "/ per person" 14, white). **Hover: image scales 1.1** and the arrow grows and rotates.
- **Image + caption card (Explore/Plan/FAQ "Variant 1")**: same shell, h6 caption bottom-left ("See real moments from our trips.") + white arrow circle bottom-right. The FAQ version has a 2-line title + 14px para and the progressive-blur strip.
- **Tour info row (Tours page)**: 2-col row, image 694×480 r24 + info card `#FAFAFA` r24 `padding ~32px`. The sides alternate each row (image L/R). The card holds: title 30px + index "01" top-right (14px grey); a ~20-word para; 3 icon rows (Duration / Meeting point / Group size, 16px icons, 14px text); a divider; a 2×2 spec grid (label 12–14px grey / value 14px ink: Tour Type, Schedule, Level / Difficulty, Languages); a divider; a bottom row with the price "$49 / per person" left and the pill button "Explore Tour" + arrow right. The info card has `position: sticky; top: 15px` but has no visible effect because the row height equals the card height.
- **Testimonial**: (a) Left Card `#FAFAFA` r18 pad 32, 440×540: a "4.9/5" + "Based on 280+ verified traveler reviews" header, 3 icon bullet lines (20px icon, 16px text, gap 12), and a bottom prompt + pill button. (b) Main Testimonial 536×540 r24: a full photo, quote 18px white bottom-left + "— Name, Tour, Month Year" 14px, with the blur strip behind. (c) **Vertical review ticker** 376×540 (see Motion): stacked review cards `#FAFAFA` r~18 ~217 tall holding 5 stars (★ `#121212`), a quote 16px, a 45px avatar + name + "Tour, Month Year".
- **Blog card**: r24, full image with a bottom gradient panel; date 14px white, title H3/H4 30px (featured) or ~24px white. Featured card is 2/3 width and the secondary is 1/3 width. Blog list: featured full-width 1368×480, then a 3-up grid at 451×480.
- **Team card**: `#FAFAFA` r24 pad 24, photo 290×304 r16 left, right side has title 22px + para 14–16px `#404040` + social circles at the bottom. Above it, a feature-chip cloud: 6 chips `#F8F8F8` r50 with an icon + 14px text, 2 rows.
- **Founder block**: photo 310×313 r24 + eyebrow "Founder" + quote 18px + "— Name, Role" 14px grey.
- **Contact info column**: centred 65px `#FAFAFA` circle with a 26px icon, title 20px Satoshi 500, 2 lines 14px `#404040`.

### FAQ accordion
- Rows: outer r16 + inner `#FAFAFA` r12 `padding: 24px`, gap 8 between rows. Question 16px Satoshi 500 `#121212`; a ↓ arrow 16px at the right.
- Open: the row grows 71 → 102px (answer revealed below, 14–16px `#404040`) and the arrow rotates 180°. Height animates (spring). Only one row is open at a time (Framer variant "Open"/"Close").
- Home layout: image contact card 452px on the left + 5 rows on the right (904px). On Tour detail it is a full-width list.

### Forms (Contact)
- `form` card `#FAFAFA` r24 pad 24, gap 24, width 920. Fields are in 2 columns (gap 10).
- Label 14px Satoshi 500 `#121212`. Field wrapper `#F2F2F2` r12 h40 pad 12; input 14px Satoshi 500, placeholder `#A6A6A6`, no border.
- Fields: Name, Email | Phone Number, Select Your Tour (native select with chevron) | Preferred Date (native date) , Number of Travelers | Message textarea (full width, h100).
- Submit: pill "Reserve Your Spot" + arrow.
- Next to the form: an image 436×521 r24 with an outline tag "Your Journey" top-right.
- Newsletter (blog post sidebar): "Stay Connected!" 16px + 14px para, white input h50 r8 pad 14, black submit h44 r8.

### CTA Block (every page)
- `#FAFAFA` r24 card, inner pad 96/42, 2 columns. Left 540px (`flex-col justify-between`): eyebrow "Start now", H3 30px two-tone "Discover your *next perfect desert escape*", para 16px (~12 words), then the pill button at the bottom.
- Right: 2 images side by side, 347×378 and 347×315 (different heights, top-aligned), gap 8, r24. 390: a single image, stacked under the text.

### Footer
- **Footer Top**: a card inset 8px, r24, 427 tall, with a full-bleed background photo under a `#0A0A0A` @80% overlay. Inner `padding: 120px 40px 96px`, 2 groups.
  - Left (880px): wordmark "Marwa" ~42px white, a 54×1 divider `#FAFAFA` @90%, then a 2-line tagline 16px white (360px wide, first line indented like the headings).
  - Right (400px): 2 link columns, 184px each, gap 32. Each has a label 14px @60% ("Navigation", "Legal") and links 20px Satoshi 500 white, gap 8.
- **Footer Bottom**: `padding: 32px 36px` on white. Left: "© 2025 Marwa. All rights reserved." 16px. Right: "Created by [avatar] Name • Built in Framer" with a 4px grey dot separator. Rebuild: "© 2026 Bali Majesty Tour" + small credit.

---

## 4. Per-page section breakdown

### Home `/` (1440 tops/heights)
1. **Header** (0/66). See above.
2. **Hero** (66/837). A full-bleed rounded (r24) photo card inset 8px with the bottom dark gradient. Inner pad 50/42, content pinned to the bottom.
   - Row 1 (`space-between`, align-end): H1 2 lines "Explore the Best / Natural Places" (5 words, 96px, weight 400, w700) on the left; a 3-line para (~22 words, 16px white, w335) on the right.
   - Row 2 (h44, `space-between`, center): left has "20+ Scenic / Spots Included" (2 short lines) + a glass icon cluster (4 icons, 36px each, blur 6). Centre has a 241×1 white @30% stroke. Right has 3 glass chips ("Private Trips", "Transport Included", "Custom Route").
   - 1 image, no video.
   - Motion: the image scales 1.15 → 1 (tween 1s, ease `[0.12,0.23,0.5,1]`) on load. The text block and bottom row rise from y:170, opacity 0, as springs (stiffness 121, damping 27, mass .3) with delays .1/.2/.3s.
3. **Explore** (903/484). Flex row, centred, gap 42.
   - Left 530px: eyebrow, H4 30px two-tone (~11 words), pill button "Start your trip".
   - Right 796px: image card 341×292 (caption h6 "See real moments…" + arrow) + Right Card (image 443×233 with the outline tag "Nature Path" + an 18px `#404040` para of ~16 words below), gap 12.
4. **Tours** (1387/885). Split heading: eyebrow "Our Tours", H2 2 lines (5 words), right side pill "See All Tours". Below, **4 tour cards in a row** (336×461 each, gap 8). 810: 3 visible (245×340). 390: stacked full width (350×248), 3 cards shown.
5. **Experience** (2272/702). Row, gap 64: eyebrow in the left column; right column (starting at x≈200) holds the H3 42px two-tone (19 words, 3 lines), then **3 images** 397×237 r24 gap 8, then a bottom row: a 16px 2-line question (~16 words) left + pill "See Our Gallery" right.
6. **Video Tour** (2974/1124). Split heading (H2 "Experience the / desert in motion" + right para ~14 words). Then a 1368×700 r24 image (static photo, no real video element) with:
   - top-right stat "95%" (Inter Display 80px white) + 2-line caption 16px;
   - a centred **play button** (60px white circle, dark ▶, soft shadow) with a pulsing white ring;
   - bottom-left caption (2 lines, 16px white).
   - Scroll-linked: the image scales 1.0 → 1.1 while scrolling through.
   - 390: the stat is hidden and the image becomes 350×327.
7. **Plan Your Visit** (4098/686). Offset statement heading (eyebrow "Ready" left, H3 42px 17 words two-tone at x=574).
   - Content row: image card 414×360 (caption + arrow), a `#FAFAFA` r24 card holding a **phone mockup** (310×650 contain, cropped) with 3 chat bubbles (Inter Display 12px; dark bubbles `#121212` white text, light bubble white), and a text column: para 16px (~30 words) + 3 ✓ bullets (14px) + pill "View Tours".
8. **Testimonials** (4784/964). Split heading (H2 6 words + right para ~14 words). 3-column row 440 / 536 / 376, gap 8: Left Card, Main Testimonial photo card, vertical review ticker (5 reviews).
9. **Team** (5749/672). Row, gap 64.
   - Left Content: feature chip cloud (6 chips, 2 rows) + team card (photo + "Step inside a journey guided by passion and experience" 22px + para ~25 words + 3 social circles).
   - Right Content: H2 "Meet Your / Desert Guides" (4 words, 60px) + founder block (photo 310×313 + eyebrow "Founder" + quote ~22 words + attribution).
10. **Blog** (6421/944). Split heading (H2 5 words + pill "See All Articles"). 2 cards 907×520 + 453×520 (date + title, gradient bottom).
11. **FAQ** (7365/715). Offset statement heading (H3 16 words). Row: contact image card 452×389 ("Didn't see your question?" + para ~14 words + arrow) + 5 accordion rows.
12. **CTA Block** (8080/666). See above.
13. **Footer** (8746/519).

### Tours `/tours`
1. **Page hero** (pad 96/36, gap 64): eyebrow "Our Tours", H1 "Desert Tours" (2 words) indented 64px, right para ~10 words. Then a banner image 1368×500 r24.
2. **Tours list**: offset statement H3 (19 words, starts ~x=380). Then 4 alternating rows (image | info card, then info card | image …), each 480 tall, 42px apart.
3. CTA, Footer.

### Tour detail `/tours/[slug]`
- H1 (tour name, 2 words, ~96px) left-aligned at x=36 (no eyebrow, no indent).
- 2 columns: left content 841px, right **sticky pricing card** 485px (`position: sticky; top: 15px`, `#FAFAFA` r24) holding the 3 icon rows, a 2×2 spec grid, "$49 / per person" and pill "Book this tour" + arrow.
- Left column, in order:
  - image 841×450 r24;
  - "Overview" (H5 ~20px + 2 paras ~40 words);
  - hairline divider;
  - "Tour Schedule" (6 lines "08:00 — …", 14–16px);
  - divider;
  - "Why Travelers Love It": 3 feature tiles `#FAFAFA` r16 (icon 24px centred, title 18px, 3-line 14px desc);
  - divider;
  - "Additional Info" (2 lines);
  - "FAQ" (5 accordion rows, full width);
  - "More Experiences" (2 tour cards 417×255).
- CTA, Footer.

### About `/about`
1. **About Us hero**:
   - eyebrow + H1 "Trusted Guides" + right para; image 1368×546 r24.
   - A centred quote H4 30px (24 words, two-tone, w830) + founder chip (48px avatar + name 16px + role 14px grey).
   - A **gallery strip** of 9 square-ish images 155×158 r16 in a single row bleeding off both edges, gap 8. The centre image is raised 20px (static).
2. **Experience** (pad 120):
   - offset statement H3 (20 words);
   - 3 cards in a row (`#FAFAFA` r24, gap 8): left = icon + para + 3 inline meta chips + pill "Contact Us"; middle = full image card with the title "Desert Explore" top-left in white; right = a fanned 3-photo collage (rotated cards ~ -10°/0/+10°) + caption;
   - then **4 stats** centred in a row ("5+ / 760+ / 30+ / 4.9", ~42px number + 14px label).
3. **Why Choose Us**: split heading (H2 4 words + para). Bento grid of 3 columns:
   - col 1 is a tall card with a dotted world-map graphic + "Local Expertise" + para;
   - col 2 is 2 stacked cards ("Certified Desert Guides", "Community & Partnerships" with a 5-avatar stack);
   - col 3 is a portrait image card with caption + arrow (435×375).
4. **The Story** (row, gap 72): image 648×387 r24 left; right side has H2 "The Story Behind Marwa" (60px), lead 18px two-tone (~30 words), and a 2-col grid "Our Mission:" / "Our Vision:" (16px label + 14px 3-line text).
5. **Tours**: split heading + pill; **2×2 grid** of tour cards 680×377.
6. CTA, Footer.

### Blog `/blog`
- Page hero (eyebrow "Blog", H1 "Marwa Journal", right para).
- Featured card 1368×480 (date + H3 30px title), then 3-up 451×480 (date + H4 ~24px title, 2 lines).
- CTA, Footer.

### Blog post `/blog/[slug]`
- H1 2 lines (6 words, ~96px).
- Left column 841px: image 841×450 r24, intro para, H4 ~28px subheads ("When the Desert Comes Alive", "Final Thoughts"), paras 16px `#404040` with **bold** inline phrases, a bulleted list, an "ℹ" note line, a divider, then "More to Explore" (2 blog cards 417×255).
- Right column: **sticky card** 485px `#FAFAFA` r24 (top 15) holding meta rows (Read time / Published date / Category, label left grey and value right, with dividers) + a white inner newsletter box (r16).
- CTA, Footer.

### Gallery `/gallery`
- Page hero (eyebrow "Our Stories", H1 "Photo Gallery", right para).
- Grid 3 columns × 450px rows, gap 8, r24, 10 images. Some images span 2 columns (909×450): row1 = [2-span][1]; row2 = [1][1][1]; row3 = [1][2-span]; row4 = [1][1][1].
- CTA, Footer.

### Contact `/contact`
- Page hero (eyebrow "Plan Trip", H1 "Contact Us", right para ~16 words).
- Form card (920) + image (436×521).
- 3 info columns (Call & WhatsApp / Working Hours / Write to Us).
- CTA, Footer.

### Legal `/legal/[slug]`
- Single column: H1 (2 words) + "Last updated" date, then ~12 H4 sub-sections (H4 + paragraphs, ~530 words total). Left-aligned, no sidebar.
- CTA, Footer.

### 404
- Centred H1 "Page Not Found!" (~60px), 2-line para 16px `#404040`, pill "Back to Home" + arrow. Section pad 96.
- CTA, Footer.

---

## 5. Motion catalogue

| # | Effect | Where | Spec (from Framer config / sampled values) |
|---|---|---|---|
| M1 | **Hero image zoom-out on load** | Hero image (home + page banners) | initial `scale 1.15`, animate `scale 1`; tween **1s**, ease `cubic-bezier(0.12,0.23,0.5,1)`, delay 0 |
| M2 | **Hero text rise** | Hero text block, bottom row (3 elements) | initial `opacity 0.001, y 170`; spring `stiffness 121, damping 27, mass 0.3`; delays **0.1 / 0.2 / 0.3s** |
| M3 | Generic appear | 1 element | initial `opacity 0, y 40`; spring `stiffness 235, damping 30, mass 1` |
| M4 | **Word-by-word heading reveal** (signature) | Every H1/H2/H3/H4 outside the hero | Each word is a `span{display:inline-block}`, initial `opacity 0.001, translateY(20px)`, animates to `opacity 1, y 0` when scrolled into view (once). Stagger per word ≈ 0.03–0.05s, each word ~0.4–0.6s ease-out (stagger/duration are estimates; Framer "text effect" defaults). Two-tone spans animate as one sequence. |
| M5 | Fade/slide-in of cards & buttons on scroll | Eyebrows, buttons, cards | opacity 0 → 1 with a small translateY (≈ -8 → 0 for lists, ~20px for blocks), triggered in view, once |
| M6 | **Vertical review ticker** | Testimonials right column | Framer Ticker, vertical, 5 cards, gap 8, viewport 540px `overflow-y: clip`. Content translates **downward at ≈50 px/s** (‑1072 → ‑847px over 4.5s), seamless loop. No edge mask. Pauses: none observed. |
| M7 | **Pulse ring** | Video play button | white circle behind the play button: `scale 1 → 1.8`, `opacity 0.3 → 0`, ~1s, linear, infinite |
| M8 | **Scroll-linked zoom** | Video Tour image | image wrapper scale **1.0 → 1.1** as the section scrolls through the viewport |
| M9 | Card hover | Tour/blog/image cards | image `scale 1 → 1.1` (≈0.4–0.6s ease); arrow circle 42 → 59px and rotates 45° |
| M10 | Button hover | Pill + arrow | label text-roll (two stacked copies slide up ~one line-height); arrow icon rotates 45° and grows ~1.4× (spring) |
| M11 | Nav link hover | Header links | 1px underline bar width 1px → 100%, opacity 0 → 1 |
| M12 | Accordion | FAQ | height auto (spring), arrow rotates 180° |
| M13 | Mobile menu | Burger | panel `#FAFAFA` covers the viewport; burger bars morph into an X (rotate ±45°); links fade in |
| M14 | Sticky sidebars | Tour detail pricing card, blog sidebar | `position: sticky; top: 15px` (plain CSS) |

Not present: no page transitions, no preloader, no horizontal marquee, no parallax beyond M8, no cursor effects, no smooth-scroll library (native scroll; Lenis is optional).

Rebuild suggestions: use `motion` (framer-motion) for M1–M5, M9–M13 (M4 via a `<SplitWords>` component with `whileInView` + `staggerChildren: 0.04`), CSS keyframes for M6/M7, `useScroll` + `useTransform` for M8.

---

## 6. Responsive notes

**810 (tablet)**
- Side pad 30, section pad 64.
- H1 72, H2 48, H3 34, H4 24.
- Header: burger replaces the links, centre location kept.
- Hero: H1 3 lines, para sits on the right.
- Explore stacks (heading above the 2 cards side by side, 369px each).
- Tours shows 3 cards (245×340). Experience shows 3 images 245×160.
- Video 750×700 (stat kept).
- Plan: image card + phone side by side, text below.
- Testimonials: Left Card + Main side by side, ticker below or hidden.
- Team stacks. Blog 2 cards 495/247 × 340.
- FAQ stacks (image 750×389 full width on top).
- CTA keeps 2 columns with 1 image (340×378).
- Footer columns wrap.

**390 (phone)**
- Side pad 20, section pad 48, heading gap 32.
- H1 60 (3 lines), H2 38, H3 27, H4 22, card titles 22.
- Header 61: logo + burger only.
- Hero 760 tall portrait: H1 then para (centred), stroke, chips wrap to 2 rows; the "20+ spots" text and icon cluster are hidden.
- Every multi-column row stacks to a single column at full width (350px).
- Tour cards are landscape 350×248 (3 shown).
- Experience images 350×218 stacked. Video 350×327 with the stat hidden.
- Testimonial photo 350×365.
- Pills show without the arrow circle in some places ("Start your trip", "See All Tours").
- The split-heading indent (64px) is removed (H2 is flush left). The right-side para/button drops below the heading.
- CTA: single image 286×242 under the text.
- Footer: logo/tagline, then the 2 link columns, then the bottom bar stacked.
- Gallery and blog grids become 1 column.

---

## 7. Could not extract / caveats
- Exact stagger and duration of the word-reveal (M4) and button text-roll (M10): Framer runs these from JS, outside the appear-config script. The values above are estimates from sampled frames.
- Accordion and mobile-menu transition curves were not sampled frame-by-frame (spring assumed).
- Inter Display latin woff2 URLs are listed in `computed.json → fontFaces` (Framer-hosted assets). Satoshi is better sourced from Fontshare directly.
- The play button opens nothing in the template (no video element). For Bali Majesty, wire it to a YouTube/MP4 modal.
