# Template 1 — Tourvexa (tourvexa.framer.website) → `/preview-1`

Rebuild spec for a Next.js copy of this template, with Bali Majesty Tour content.
Every value comes from `getComputedStyle` in Playwright (Chrome), measured at 1440, 810 and 390 px. Values marked *est.* were read off screenshots.
Raw data: `computed.json` (next to this file). Screenshots: `../shots/template-1/<page>-<width>.png`, plus `faq-open-1440.png`, `menu-open-810.png` and `menu-open-390.png`.

Overall character: a clean, light "agency" layout with a navy and orange palette. It is built on one sans-serif typeface, pill buttons and white cards (24px radius) with soft navy shadows. Full-bleed photo heroes sit under a navy gradient. The motion is calm: elements fade in and rise once as they enter the viewport. There is no parallax, no marquee, no loader and no page transition.

---

## 1. Pages

| Route | Type | Notes |
|---|---|---|
| `/` | Home | 13 sections (see §5.1) |
| `/about` | Static | inner hero + 6 sections |
| `/tours` | CMS index | inner hero, tour grid of 6, CTA card |
| `/tours/[slug]` | CMS detail | 6 items, e.g. `/tours/cherry-blossoms-of-kyoto-and-nara` |
| `/destinations` | CMS index | inner hero, destination grid of 6, CTA card |
| `/destinations/[slug]` | CMS detail | 6 items (japan, morocco, iceland, maldives, china, tanzania) |
| `/journal` | CMS index | inner hero, 3 article cards, CTA card |
| `/journal/[slug]` | CMS detail | 3 items; article layout |
| `/traveler-stories` | Static | inner hero, 6 testimonial cards on navy, CTA card |
| `/contact` | Static | inner hero, contact info + form, CTA card |
| `/faq` | Static | inner hero, accordion of 6, CTA card. Linked only from the sitemap, not from the nav. |
| `/privacy-policy`, `/terms` | Legal | inner hero (520px) + text block on `#F4F6FA` |
| `/404` | Utility | full-height navy hero with a huge "404" |

- **Main nav:** Home · About · Tours · Destinations · Journal · Contact, plus a "Plan Your Trip" CTA.
- **Footer links:** About Us, Tours, Destinations, Traveler Stories, Journal, Contact; one link per destination; Privacy Policy, Terms & Conditions.

**Page heights (px):**

| Page | 1440 | 810 | 390 |
|---|---|---|---|
| Home | 12288 | 14772 | 20963 |
| Tour detail | 5718 | 7088 | 8658 |
| Contact | 2633 | 3177 | 3867 |

---

## 2. Global tokens

### 2.1 Fonts

**Plus Jakarta Sans is the only typeface.** Weights used: 400, 500, 600, 700 and 800 (all normal style; no italics in use).

- **Source:** Framer self-hosts it from its Fontshare mirror, not Google Fonts:
  - 400: `https://framerusercontent.com/third-party-assets/fontshare/wf/TX2N2Q6ZO2LBO34H72H5RVJTBQFGU4GV/ZICVNTLTT4V7CCIJPWNY363N6LIP2AET/OUUAK2X2MEGEKC6ULA4CFSBY4PE5EGPV.woff2`
  - 500: `https://framerusercontent.com/third-party-assets/fontshare/wf/3U7D2WJULAFN5UCDE2DSKFPDTJNUSRPY/XTZGHUDFURQVBRVTOPX7XHP5YBIQJL2U/FVNNCZHGTHUOM3RCJDOO45QMBIJISVEG.woff2`
  - 600: `https://framerusercontent.com/third-party-assets/fontshare/wf/ZLH2B3SFZRQ3US4ZUYG2367OYUMTVTGK/RSOPFK2EORTGBCOBZRY42GDLXFFB4IQW/JZ35FM4UJSKC7X2PM65RH75Q5KLE552S.woff2`
  - 700: `https://framerusercontent.com/third-party-assets/fontshare/wf/AJVGEOXGB2ALQKAZEK2LDOLCVBCMCOIT/LDEP4R7SNNABDEG433DCQGM2A7YCBHLU/OWABOLGBAKFVLPZ756IYS6EKYKU54K3I.woff2`
  - 800: `https://framerusercontent.com/third-party-assets/fontshare/wf/XYQDC7JAGGEKCBFTJWJFLWLJYO67C7XN/RVU7P55XKD46CPRWMPRMGQG2XS5IZ3EH/RJHIBK2KTTRF4HQSD33LZE5P3HZAYGJ2.woff2`
- **For Next.js:** the same family is on Google Fonts. Use `next/font/google` → `Plus_Jakarta_Sans({ weight: ['400','500','600','700','800'] })`, so there's no need to hotlink Framer.
- Framer also registers Inter 400/700 (framerusercontent `/assets/…`), but only its own "Made in Framer" badge uses it. Ignore it.

### 2.2 Type scale

Values are size / line-height / letter-spacing / weight. Line-heights are multipliers, and letter-spacing scales with size (about −3% on display sizes, −2% on body).

| Role (Framer layer) | 1440 | 810 | 390 | Notes |
|---|---|---|---|---|
| Hero H1 (home and inner pages) | 64 / 1.08 / −1.92 (−0.03em) / 700 | 52 / 1.08 / −1.56 | 40 / 1.08 / −1.2 | white on photo; navy on the article page |
| 404 numeral | 120 / 1.0 / −6 (−0.05em) / 800 | — | — | orange |
| Editorial banner title (home "Whole world…") | 64 / 1.08 / −1.92 / 700 | — | — | centred, white |
| Stat number | 56 / 1.0 / −1.68 / 700 | 46 | 40 | navy |
| Section H2 | 44 / 1.15 / −1.1 (−0.025em) / 700 | 36 / 1.15 / −0.9 | 30 / 1.15 / −0.75 | navy, or white on dark |
| Step number "01" | 44 / 1.0 / −1.32 / 800 | 44 | 44 | orange |
| Tour price in the booking section | 36 / 1.0 / −0.72 / 800 | | | white |
| Destination card title (H3) | 28 / 1.2 / −0.56 / 700 | 28 | 28 | white on image |
| Article body H2 | 28 / 1.3 / −0.56 / 700 | | | navy |
| Category card title, contact form H3, card H3 on dark | 22 / 1.3 / −0.22 / 700 | 21 | 20 | |
| Tour card price | 22 / 1.0 / −0.44 / 800 | | | navy |
| Logo wordmark | 20 / 1.0 / +1.2 (0.06em) / 800, UPPERCASE | | | navy (white in footer) |
| Card title H3 (tour, journal, team) | 20 / 1.35 / −0.2 / 700 | 20 | 20 | navy → orange on hover |
| Feature/step title H4, itinerary day title, FAQ question | 18 / 1.35 / −0.18 / 600 | 18 | 18 | |
| Lead paragraph (hero, section intro) | 18 / 1.65 / −0.36 / 400 | 17 | 16 | `#5A6478`, or white at 0.72–0.8 |
| Article body paragraph | 18 / 1.8 / −0.36 / 400 | | | `#5A6478` |
| Testimonial quote | 17 / 1.65 / −0.34 / 500 | 17 | 17 | navy |
| Mobile menu link | — | 17 / 51px / 600 | 17 / 51px / 600 | |
| Button label | 15 / 1.0 / +0.15 / 700 | 15 | 15 | |
| Nav link | 15 / 1.0 / 0 / 600 | | | navy; active and hover orange |
| Body / card description | 15 / 1.6 / −0.3 / 400 | 15 | 15 | `#5A6478` |
| Footer links | 15 / 1.4 / 0 / 500 | | | white at 0.72 |
| Footer column heading | 16 / 1.2 / 0 / 700 | | | white |
| Small text / meta / card description on image | 14 / 1.5 / −0.28 / 500 | | | `#8A93A6`, or white at 0.78 |
| Link CTA ("Explore Destination", "Read Article") | 14 / 1.0 / 700 | | | orange or white, followed by a 28×2 orange line |
| **Eyebrow** | **13 / 1.4 / +1.82 (0.14em) / 700, UPPERCASE** | same | same | orange on light, white inside the hero pill |
| Field label, search label, small meta | 13 / 1.4 / −0.26 / 500 | | | `#8A93A6` (field labels navy) |
| Chip (tour category) | 12 / 1.0 / +0.24 / 700 | | | navy on a white pill |
| Region pill (destination card) | 12 / 1.0 / 600 | | | white on a 16% white pill |

### 2.3 Palette

These are the Framer tokens as extracted. The last column is a suggested remap to the client's brand (gold `#F2B81A`, black, white).

| Token | Hex | Where it's used | Bali Majesty remap |
|---|---|---|---|
| `--token-Xt_YLTMgD` **accent** | `#F26A2E` | primary buttons, eyebrow, accent lines, logo mark, active nav, step numbers, stars, icons, 404 numeral, card-title hover | **`#F2B81A`** |
| `--token-AIQR2MALn` accent-hover | `#D9541B` | primary button hover background | `#D9A00F` *(darkened gold)* |
| accent tint 10–12% | `rgba(242,106,46,.10/.12)` | icon tiles (44px/56px), check badges, quote icon | `rgba(242,184,26,.12)` |
| accent glow | `radial-gradient(50% 50%, rgba(242,106,46,.22) 0%, transparent 100%)` | 600px circles on navy sections and the newsletter card | gold at .22 |
| `--token-qzX8tw4HQ` / `--token-ffeQ7ZO1o` **ink / dark surface** | `#12223B` | headings, top bar, testimonial section, footer, step cards, newsletter card, dark button, overlays | **`#0E0E0E`** (black) |
| `--token-FWvzXbPAy` ink-2 | `#1B2E4D` | dark button and step card hover | `#1F1F1F` |
| `--token-GG0hUCYi_` body text | `#5A6478` | paragraphs | `#5C5C5C` |
| `--token-FqSVc4PIn` muted | `#8A93A6` | meta, labels, dots | `#8A8A8A` |
| `--token-uV0dbCnW2` **surface-alt** | `#F4F6FA` | alternating section background, input background, menu button, FAQ toggle | `#F6F5F1` *(warm off-white)* |
| `--token-P3G6MaDri` border | `#E3E7EE` | dividers in cards, stat card border (1px), header bottom hairline | `#E8E6E0` |
| `--token-FJKd0d2pQ` white | `#FFFFFF` | cards, header, base background | `#FFFFFF` |
| `--token-Z33f1Q4tv` | `#FFFFFFB8` | white text at 72% on dark | same |

**Opacity ladder for white text on dark:** 0.80 (hero lead), 0.78 (card description on image), 0.72 (footer links, newsletter copy), 0.68, 0.55 (copyright, consent).

**Glass pills (with `backdrop-filter`):**

| Element | Background | Blur |
|---|---|---|
| Eyebrow pill | `rgba(255,255,255,.10)` | 12px |
| Outline button | `rgba(255,255,255,.06)` | 8px; plus a 1.5px border at `rgba(255,255,255,.55)` |
| Chip | `rgba(255,255,255,.92)` | 8px |
| Region pill | `rgba(255,255,255,.16)` | 10px |

**Image overlays:**

| Where | Overlay |
|---|---|
| Home hero | `linear-gradient(100deg, rgba(18,34,59,0) 0%, rgba(18,34,59,.62) 42%, rgba(18,34,59,.15) 100%)` |
| Inner-page hero | `linear-gradient(100deg, rgba(18,34,59,.95) 0%, rgba(18,34,59,.75) 50%, rgba(18,34,59,.35) 100%)` |
| Editorial banner | `linear-gradient(180deg, rgba(18,34,59,.55), rgba(18,34,59,.85))` |
| 404 | `linear-gradient(180deg, rgba(18,34,59,.8), rgba(18,34,59,.92))` |
| Card shade (category/destination) | `linear-gradient(180deg, rgba(18,34,59,0) 30%, rgba(18,34,59,.92) 100%)` |

All of these become black-based when remapped.

> **Contrast warning for the remap:** white text on `#F2B81A` is about 1.9:1, which fails WCAG. Primary (gold) buttons should use **black labels**. Keep gold as the accent for lines, eyebrows and numbers on white or black backgrounds.

### 2.4 Layout and spacing

- **Container:** `max-width: 1200px`, centred. The section padding sets the side gutters:

| Section type | 1440 (top/bottom · sides) | 810 | 390 |
|---|---|---|---|
| Home and static sections | 112 · 40 | 88 · 32 | 72 · 20 |
| Detail-page sections (tour, destination) | 96 · 40 | 80 · 32 | 64 · 20 |
| Gap between section header and content | 56 | 56 | 40 |
| Gap on detail pages | 48 | 48 | 36 |

- Content width: 1200 → 746 → 350.
- **Section background rhythm:** white and `#F4F6FA` alternate. Navy is used as an accent band (testimonials, booking enquiry, footer).
- **Section header:** an eyebrow row (24×2 orange line, radius 2, then the eyebrow text, gap about 10), then the H2 (max width 720), then the lead paragraph.
  - Variant A, centred: text-align centre and the line still sits left of the eyebrow.
  - Variant B, "Header Row": the header on the left, max width 720, with a button aligned bottom-right (Dark or Outline Dark style). It is 1200 wide and 160 tall.
- **Grids:**

| Grid | 1440 | 810 | 390 |
|---|---|---|---|
| Card grids | 3 cols (381px), gap 28 | 2 cols, gap 24 | 1 col (flex stack), gap 20 (16 for testimonials and categories) |
| Category strip | 5 × 224, gap 20 | 3 cols (235px) | stacked, 350×320 |
| Feature grid | 2×2, 274px cards, gap about 16 | | |
| Stats | 2×2 cards of 276×171 | | |
| Steps | 4 × 285 | | |
| Footer | 4 cols, gap 48 (row) / 40 (column) | | |

- **Radii:** 100px (all buttons, pills, form pill); 32 (CTA card, newsletter card); 28 (media image in "Our Promise", enquiry form card); 24 (all cards, category/destination images, testimonial and feature cards, search bar, step and stat cards); 20 (tour-fact cards, itinerary rows, contact info cards); 16 (image inside tour/journal cards, search field hover area, icon badge 56px); 14 (inputs, 44px icon tile, Day pill); 12 (logo mark, menu button); 10/11 (small); 48 or full (avatars, social circles).
- **Shadows:**

| Name | Value |
|---|---|
| card-rest | `0 1px 2px rgba(18,34,59,.04), 0 8px 24px -12px rgba(18,34,59,.12)` |
| card-hover | `0 1px 2px rgba(18,34,59,.04), 0 30px 50px -24px rgba(18,34,59,.32)` |
| image-card-hover | `0 30px 50px -20px rgba(18,34,59,.5)` |
| search bar | `0 30px 60px -20px rgba(0,0,0,.45)` |
| btn-primary | `inset 0 1px 0 rgba(255,255,255,.28), 0 6px 16px -6px rgba(242,106,46,.55)`; hover `… 0 14px 28px -10px rgba(242,106,46,.7)` |
| btn-dark | `inset 0 1px 0 rgba(255,255,255,.14), 0 6px 16px -6px rgba(18,34,59,.45)`; hover `… 0 14px 28px -10px rgba(18,34,59,.6)` |
| header hairline | `0 1px 0 #E3E7EE` |
| step dot ring | `0 0 0 6px rgba(242,106,46,.18)`; hover `0 0 0 10px rgba(242,106,46,.22)` |
| logo mark | `inset 0 1px 0 rgba(255,255,255,.3)` |

- **Image aspect ratios:**

| Image | Size (ratio) |
|---|---|
| Home hero | 1440×820 (full-bleed, 16:9-ish) |
| Inner hero | 1440×541 (about 8:3); about 1440×600, legal 1440×520, 404 1440×760 |
| Category card | 224×380 (≈0.59, tall) |
| Destination card | 381×460 (≈0.83); 810: 361×420; 390: 350×400 |
| Tour card image | 361×250 (≈1.44) |
| Journal card image | 361×230 (≈1.57) |
| Team photo | 364×320 |
| "Our Promise" media | 564×640 |
| About "Who we are" | collage 274×560 + 2 × 274×272 |
| Gallery | 4-col grid of 288px columns, 260px rows, gap 16. The first tile spans 2×2 (592×536). |
| CTA card background | 1200×321 (or 270 / 240) |
| Article cover | 1040×560 |
| Destination detail image | 568×520 |
| Avatar | 48 circle |

---

## 3. Global components

### 3.1 Header (`nav`, Framer variants "Desktop" and "Phone")

**Desktop (1440): 124px total**, wrapped in `position: sticky; top: 0`. The **whole 124px block stays pinned**, top bar included. It is not transparent over the hero: it is solid white and the hero starts below it.

- **Top Bar:** 40px tall, background `#12223B`, padding 0 40.
  - Left: mail and phone, each a 13px icon + 13px/500 text in white at 0.8; gap 24 between items, 8 between icon and text.
  - Right: clock icon + opening hours.
- **Main:** 84px tall, background white, padding 0 40, `box-shadow: 0 1px 0 #E3E7EE`. Three groups:
  - Left, logo: 38px orange square (radius 12) with a white compass glyph, then the wordmark (gap 10).
  - Centre, links: gap 34, 15px/600, navy; the active page and hover turn orange; colour transition about 0.2s.
  - Right: Primary button, 158×54.
- **On scroll:** no change. The background, height and shadow stay the same.

**Tablet and mobile (810 / 390): 72px tall.** There is no top bar.

- The bar holds the logo (same size) and a 44×44 menu button (background `#F4F6FA`, radius 12, hamburger icon that becomes an X).
- **Menu open:** the nav itself grows from 72 to **414px** in a quick height animation (about 0.2–0.3s; at 150ms it measured 382–390). The panel is white with padding 0 20 28 and sits over the page.
  - Contents: a column of 6 links (17px/600, 51px line-height, active link orange), then a full-width Primary button (54 tall).
  - See `menu-open-390.png`.

### 3.2 Footer

- Background `#12223B`; 468 tall at 1440; top padding about 96 *(est.)*.
- **Columns:** a 4-column grid inside the 1200 container (gap 48/40):
  1. **Brand:** 270 wide. Logo (white wordmark), a 3-line blurb (15/400, white at 0.68), then 3 social circles (42px, `rgba(255,255,255,.08)`, white icons, gap about 10).
  2. **Explore:** 6 links.
  3. **Popular Destinations:** 6 links.
  4. **Contact:** 3 rows (map-pin, envelope, phone icons in orange, text 15/500 at 0.72).
- **Column headings:** 16/700 white, with a 28×3 orange accent bar underneath *(est. gap 12)*. Links are stacked with about 14 between them.
- **Bottom bar:** 28px top padding, a top hairline at `rgba(255,255,255,.1)` *(est.)*. Copyright on the left (14/500, white at 0.55); the right side holds Privacy Policy and Terms & Conditions (gap 24).
- **810:** 2 columns *(see screenshot)*. **390:** a single stacked column.

### 3.3 Buttons

All buttons share: height **54**, padding 0 30, radius 100, label 15/700 with +0.15 tracking, gap 10 (for an optional icon). Hover transition is about 0.2s, ease-out.

| Variant | Rest | Hover |
|---|---|---|
| **Primary** | background `#F26A2E`, white label, btn-primary shadow | background `#D9541B`, larger glow shadow |
| **Outline (on dark)** | background `rgba(255,255,255,.06)` + blur(8) + 1.5px border at `rgba(255,255,255,.55)`, white label | **fills white**, label turns navy |
| **Dark** | background `#12223B`, white label, btn-dark shadow | background `#1B2E4D`, deeper shadow |
| **Outline Dark (on light)** | transparent, 1px `#E3E7EE` border *(est.)*, navy label | *(not probed)* |
| **Text link CTA** | 14/700, orange or white label, followed by a 28×2 orange line | the line grows from 28 to 52 (from 36 to 72 on category cards) |

- The Primary button is 158–242 wide (hugs its label). It is full width in forms and on mobile.
- No button scales or moves on hover; only colour and shadow change.

### 3.4 Cards

| Card | Size @1440 | Anatomy | Hover |
|---|---|---|---|
| **Tour Card** | 381×513, white, radius 24, **padding 10**, card-rest | <ul><li>Image 361×250, radius 16, with a Chip top-left (white pill, 12/700 navy, padding 7 14).</li><li>Body (padding about 14 12): meta row (globe icon + location, clock icon + "7 days / 6 nights", 13/500 `#8A93A6`, orange icons, gap 18); H3 20/700; description 15/400, clamped to 2 lines.</li><li>1px divider in `#E3E7EE`.</li><li>Footer row: "From" (13px muted) above the price (22/800 navy) + "/ person" (13px), with a Primary "View Tour" button on the right (about 130×46 *(est.)*).</li></ul> | Shadow goes to card-hover; the H3 turns orange. The image does not zoom. |
| **Destination Card** | 381×460, radius 24, padding 20 | Full-bleed image with the Shade gradient. Region pill at the top-left. At the bottom: H3 28/700 white, description 14/500 white at 0.78 (2 lines), "Explore Destination" CTA with an orange line. | image-card-hover shadow; the CTA line grows from 28 to 52. |
| **Category Card** | 224×380, radius 24, padding 28 | Image + Shade. Bottom: title 22/700 white, description 14/500 at 0.78 (3 lines), a 36×3 orange accent bar. | Shadow; the accent grows from 36 to 72. |
| **Feature Card** | 274×258, white, radius 24, padding 28, card-rest | 56px icon badge (accent tint, radius 16, orange line icon), H4 18/600, description 15/400 (about 15 words). | card-hover shadow; the **icon badge fills solid orange** (icon turns white). |
| **Step Card** | 285×250, background `#12223B`, radius 24, padding 32 28 | Top row: "01" 44/800 orange on the left; a 10px orange dot with a 6px ring on the right. Then H4 18/600 white and description 14–15 white at 0.7 (about 12 words). | Background `#1B2E4D`, shadow `0 30px 50px -24px rgba(18,34,59,.6)`, the dot ring grows to 10px. |
| **Stat Card** ("Variant 1") | 276×171, white, radius 24, padding 32 28, 1px `#E3E7EE` border | Number 56/700, a 36×3 orange accent below it, label 13/500 muted. | none |
| **Testimonial Card** | 384×331, white, radius 24, padding 32 | Top row: 5 orange stars (102×18) on the left, an accent-tint quote icon on the right. Quote 17/500 (about 20 words, in curly quotes). Divider. Author: 48px avatar, name 15/600 navy, meta 13 muted ("Place · Month Year"). | Shadow `0 30px 50px -24px rgba(0,0,0,.35)` |
| **Journal Card** | 381×462, white, radius 24, padding 10, card-rest | Image 361×230, radius 16. Body: meta row (CATEGORY 12/700 uppercase orange, a dot, "5 min read" 13 muted); H3 20/700 (2 lines); description 15 (2 lines); "Read Article" CTA + line. | Shadow; the title turns orange; the line grows. |
| **Team Card** | 384×511, white, radius 24, padding 10 | Photo 364×320 radius 16, role eyebrow in orange, name H3 20, bio 15 (about 18 words). | (same family) |
| **Moment** (gallery tile) | 288×260 / 592×536 | Image only, radius about 16. | none |
| **CTA Card** | 1200×321 (or 270 / 240), radius 32, padding 72 64 | Background image + navy gradient overlay. Left: H2 44 white (2 lines) + para 15–16 white at 0.72 (about 16 words). Right: a Primary button, vertically centred. | — |
| **Newsletter Card** | 1200×332, `#12223B`, radius 32, padding 64 | Glow at the bottom-left. Left column: eyebrow with a mail icon, H2 white (2 lines), para (about 18 words). Right column: the Form pill (508×70, white, radius 100, padding 8) holding an email input (transparent, placeholder muted, 15px) and a Primary "Subscribe" button; consent line below (13px, white at 0.55). | — |

### 3.5 Hero search widget (home only, decorative)

- **Search bar:** 1200×92, white, radius 24, padding 12, gap 8, shadow `0 30px 60px -20px rgba(0,0,0,.45)`. It sits at the bottom of the hero content stack.
- **Three fields**, each 325×68, radius 16, padding 12 20 12 16, gap 14:
  - A 44×44 icon tile (accent tint, radius 14, orange icon).
  - A text stack (gap 4): label 13/500 `#8A93A6` ("Where do you want to go?" / "Travel style" / "Departure month"), value 15/600 navy, truncated with an ellipsis.
  - Fields are separated by 1px vertical dividers in `#E3E7EE`.
- **CTA:** a Primary "Find My Journey" button, 178×54.
- **There are no real inputs, dropdowns or date picker.** The fields are static text and the button is a link. For Bali, either keep it static or wire it to simple `<select>` elements.
- **390:** the bar becomes a stacked white card (radius 24, padding about 16): three rows separated by horizontal dividers, then a full-width CTA.

### 3.6 Forms (contact and tour enquiry)

- **Field:** label 13/500 navy above the control (gap 8). The control is 52 tall, background `#F4F6FA`, radius 14, padding 0 16, no border. Text 15/400 navy; placeholder muted. Textarea is 120–140 tall.
- **Contact form card:** white, radius 24 *(est.)*, padding about 32.
  - H3 "Start Planning Your Journey" (22/700), then a sub-line 13px muted ("Fields marked optional…").
  - 2-column field grid (gap about 16/20) with: name, email, phone (optional), destination, dates, number of travellers; a full-width budget field; a full-width message textarea.
  - Full-width Primary "Send My Enquiry" button, then a 12–13px disclaimer.
  - Hidden honeypot inputs are present (website, company…).
- **Tour enquiry:** the Enquiry Form card is 604×555, white, radius 28, padding 32, gap 14. It is a 2-column grid with name, email, phone, dates, travellers (full width), a questions textarea, and a full-width Primary submit button.
- **Newsletter:** the pill form described in §3.4.

### 3.7 FAQ accordion

- List width 860, centred, gap 12.
- **Closed item:** 80 tall, white, radius about 16 *(est.)*. Question H4 18/600 on the left; on the right a Toggle (36px circle, `#F4F6FA`, "+" icon).
- **Open:** height becomes about 152. The answer is 15/24, `#5A6478`, about 30 words.
  - The **toggle rotates 45° (+ becomes ×)** and its background tweens from `#F4F6FA` to orange over about 0.4s, ease-out.
  - The height change is effectively immediate (≤ 60ms).
- One item can be open at a time *(assumed; Framer's default variant behaviour)*.

### 3.8 Inner-page hero (used on every non-home page)

- Full-bleed image, 541 tall (about 600, legal 520), with the inner-hero overlay. The 1200 container is left-aligned and vertically centred, as a column with gap 20:
  1. Breadcrumb pill: `rgba(255,255,255,.1)`, radius 100, padding 8 16, "Home › Page", 12–13px white.
  2. Eyebrow: orange line + orange text.
  3. H1 64/700 white, 2 lines, max width about 700.
  4. Lead paragraph 15–16 white at 0.8 (15–40 words).
- An optional Primary button appears on some pages.
- Heights: 476 at 810; 433 at 390.

---

## 4. Motion catalogue

All motion is Framer "appear" (on load) or "in-view once". **There is no scroll-linked motion.** Transforms were compared at scroll offsets ±250px across the page and none changed. Also absent:

- parallax
- sticky stacks
- marquees (no element transforms without scrolling)
- image zoom on hover
- loader
- page transitions (Framer instant routing)

### 4.1 Easing

`cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint-like) everywhere. Use it as `--ease-out`.

### 4.2 Hero on load (home)

Values come from Framer's `__framer__appearAnimationsContent` JSON. Each element animates from `opacity: 0.001` and `translateY(y)` to `opacity: 1` and `translateY(0)`:

| Element | y | delay | duration |
|---|---|---|---|
| Eyebrow pill | 20 | 0.10s | 0.7s |
| H1 | 30 | 0.20s | 0.9s |
| Lead paragraph | 30 | 0.35s | 0.9s |
| Buttons row | 30 | 0.50s | 0.9s |
| Search bar | 40 | 0.65s | 1.0s |

The 404 page uses one block: y 30, delay 0.1, duration 0.9. Inner-page heroes have **no** load animation; they render immediately.

### 4.3 In-view reveal

Below the fold, on every page:

- **Initial state** (inline style): `opacity: 0; transform: translateY(40px); will-change: transform`.
  - Larger media and blocks use 50px: about-page Image, Copy and CTA Card.
  - The "Our Promise" media uses 60px.
- **Animates to** `opacity: 1; translateY(0)`.
- **Measured timing:** about 0.8s total. Opacity reaches 0.18 at 55ms, 0.65 at 170ms, 0.93 at 350ms, 0.99 at 580ms and 1.0 at 800ms. This is consistent with duration ≈ 0.8–0.9s and the ease above.
- **Trigger:** once, when the element enters the viewport (roughly when its top crosses the bottom edge minus a small margin). It does not replay.
- **Granularity:** these blocks animate independently:
  - Section Header
  - each grid **row** (cards in one row animate together; the next row animates when it scrolls in; **no per-card stagger**)
  - Media
  - CTA Card
  - Newsletter Card
  - Moment tiles
  - Footer (the footer also fades and rises)
- **Implementation suggestion:** a `Reveal` wrapper using IntersectionObserver (`rootMargin: "0px 0px -10% 0px"`, `once`) with CSS `transition: opacity .8s var(--ease-out), transform .8s var(--ease-out)`. Motion.dev `whileInView` works too. Respect `prefers-reduced-motion`.

### 4.4 Hover

0.2–0.3s, ease-out, colour, shadow and width only. See §3.3, §3.4 and §3.7 for each element:

- Card shadow lifts.
- Title colour changes to the accent.
- Accent and CTA lines grow in width (28→52 / 36→72).
- Icon badge fills with the accent.
- Step card background lightens and its dot ring grows.
- Buttons darken; the outline button fills white.
- Nav link turns orange.

### 4.5 UI transitions

- Mobile menu: the height expands (about 0.3s, ease-out) and the icon morphs from hamburger to X.
- FAQ toggle: rotates 45° with a colour tween (about 0.4s).

---

## 5. Per-page section breakdown

Unless noted, every section uses the container and padding from §2.4.

### 5.1 Home

1. **Header**, sticky (§3.1).
2. **Hero:** 820 tall at 1440 (760 / 864); full-bleed photo with the home overlay.
   - The content column is left-aligned and vertically centred, as a flex column with **gap 88** (64 / 48):
     - Text block, max width 700: Eyebrow Pill (420×42, glass, padding 8 16 8 8, with a 26px orange circle icon, then the eyebrow text in white; 4 words). H1 4 words over 2 lines. Lead about 18 words (max width about 560 *(est.)*). Buttons: Primary "Explore Tours" + Outline "Plan Your Trip" (gap about 12).
     - Search bar, 1200 wide (§3.5).
   - Motion: §4.2.
3. **Tour Categories:** white background. Centred section header (eyebrow 4 words, H2 5 words, lead 17 words). A **5-column Category Card** row (5 cards, each with a 1-word title and 10–15 word description). Each card links to /tours.
4. **Our Promise:** `#F4F6FA` background. A 2-column Row:
   - Left: Media 564×640 (radius 28) with an overlaid **Badge**, a white pill-card at the bottom-left (about 228×60, radius 16 *(est.)*) holding an orange 40px icon tile, a title (3 words) and a sub-line (5 words).
   - Right: Content stack: eyebrow (4 words), H2 10 words over 3 lines, paragraph about 49 words, then a **2×2 Feature Card grid** (H4 3–4 words, description 11–15 words).
   - Media reveals with y60.
5. **Featured Tours:** white background. Header Row variant: H2 5 words + lead 24 words on the left, Dark "View All Tours" on the right. **3×2 Tour Card grid**, gap 28.
6. **Dream Journey CTA:** white background, padding 0 40 112. CTA Card 1200×321: H2 6 words over 2 lines, para 16 words, Primary button (4 words) on the right.
7. **Featured Destinations:** `#F4F6FA` background. Centred header (H2 6 words, 2 lines; lead 19 words). **3×2 Destination Card grid**, each with a region pill (4 words), title (1 word), description (9–12 words), CTA.
8. **How We Plan:** white background. Header Row (H2 6 words, 2 lines; lead 19 words; Primary "Plan Your Trip"). **4 Step Cards** in a row: "01–04", H4 3–4 words, description 12–15 words.
9. **Our Journey in Numbers:** `#F4F6FA` background. 2-column Row: header on the left (H2 5 words, lead 16 words), a **2×2 Stat Card** grid on the right (number + label of 2–3 words).
10. **Traveler Testimonials:** **navy** background, with a Glow (600px orange radial) at the top-right. Centred header in white (H2 6 words, lead 14 words). **3 Testimonial Cards**, then a centred Outline (white) button "Read Traveler Stories".
11. **Traveler Moments:** white background. Header Row (eyebrow "@handle", H2 6 words over 2 lines, lead 13 words, Outline Dark "Follow …" button). **Gallery grid** (§2.4) with 6 tiles; the 6th tile wraps onto a third row in the live template, which looks like a template quirk. For the rebuild, fill the 4×2 bento: 1 big tile + 4 small = 5 tiles.
12. **Editorial Banner:** full-bleed image, 560 tall, padding 120 40, banner overlay. Centred: title 64/700 white (6 words, 2 lines), para 1 line (11 words), Primary button. Not part of the alternating rhythm.
13. **Travel Journal:** `#F4F6FA` background. Header Row (H2 7 words, 2 lines; lead 13 words; Dark "View All Articles"). **3 Journal Cards**.
14. **Newsletter:** white background; Newsletter Card (§3.4).
15. **Footer** (§3.2).

### 5.2 About

1. Inner hero, 600 tall: H1 11 words over 2 lines, lead 41 words.
2. **Who We Are** (white): 2 columns.
   - Left: header (H2 6 words) + paragraph about 52 words + Primary button.
   - Right: an image collage (1 tall 274×560 + 2 stacked 274×272, gap about 12, radius 24).
3. **Our Philosophy** (`#F4F6FA`): centred header (H2 5 words, lead 19 words) above **3 Feature Cards** in a row (H4 3 words, description about 18 words).
4. **What We Believe:** full-bleed image band, 520 tall, padding 120 40, banner overlay. Centred eyebrow, H2 6 words (white, 2 lines), para about 39 words.
5. **Our Numbers** (white): centred header (H2 5 words, lead 11 words) above **4 Stat Cards in one row**.
6. **Meet the Team** (`#F4F6FA`): centred header above **3 Team Cards**.
7. **About CTA** (white): CTA Card (H2 5 words, para 14 words, Primary button).

### 5.3 Tours (index)

1. Inner hero: H1 4 words, lead 27 words.
2. **Tour List** (`#F4F6FA`): a 3×2 Tour Card grid; no header.
3. **Custom Tour CTA** (white): CTA Card 1200×270 (H2 5 words, para 24 words, Primary button).

### 5.4 Tour detail (`/tours/[slug]`)

1. Inner hero, 541 tall: breadcrumb "Home › Japan", eyebrow "Tour overview", H1 6 words (2 lines), lead 15 words.
2. **Tour Facts** (`#F4F6FA`, padding 40): **5 fact cards** (white, radius 20, padding 20, gap 14; 229×118), each with an orange icon, a 13px label (Destination / Duration / Travel Style / Group Type / Starting Price) and a 15/600 value. Layout: 3+2 at 810, 2 columns at 390.
3. **Overview** (white): 2 columns, gap 28.
   - Left: header (H2 6 words, 2 lines), paragraph 33 words, Primary "Enquire About This Tour".
   - Right: a **Highlights card** (navy, radius 24, padding 36, gap 18, 622×265) with H3 "Highlights" (22/700 white) and a list of 4 items (26px orange-tint check badges, 15px white text at 0.8).
4. **Sample Itinerary** (`#F4F6FA`): header (H2 3 words, lead about 19 words), then **5 day rows**. Each row is 1200×102, white, radius 20, padding 24 28 24 24, gap 28: a navy Day pill (88×38, radius 14, "Day 1" 13/700 white), then the title (18/600) over a description (15px, 10–12 words). Rows stack vertically, gap 14.
5. **What's Included** (white): header (H2 4 words) above 2 side-by-side cards ("What's Included" / "Not Included"; white with a border, radius 20, padding about 28). Each has an H4 and a list of 5 items with check badges (orange tint) or dash badges (grey).
6. **Booking Enquiry** (**navy**): 2 columns.
   - Left: eyebrow "Price & booking", H2 4 words (white), para 20 words, then "From $3,290 per person" (price 36/800 white).
   - Right: Enquiry Form card (§3.6).
7. **FAQ** (white): centred header (H2 3 words), then an accordion of 4 items (860 wide).
8. **Related Tours** (`#F4F6FA`): header "You May Also Like" above 3 Tour Cards.

### 5.5 Destinations (index)

1. Inner hero: H1 7 words, lead 24 words.
2. **Destination List** (`#F4F6FA`): a 3×2 Destination Card grid.
3. **Destination CTA:** CTA Card 270 tall.

### 5.6 Destination detail (`/destinations/[slug]`)

1. Inner hero: eyebrow "Destination guide", H1 1 word (the destination name), lead about 30 words.
2. **A Place Full of Stories** (white): 2 columns.
   - Left: eyebrow, H2 5 words, a short lead of 12 words, a paragraph of 27 words, Primary "Plan a Trip Here".
   - Right: a 568×520 image (radius 24).
3. **Top Experiences** (`#F4F6FA`): header (H2 5 words, 2 lines, left-aligned) above **4 Feature Cards in a row** (H4 2–3 words, description 6–10 words).
4. **When to Visit & Local Tips** (white): 2 cards.
   - Left: navy card, 586×253, radius 24, padding 32: orange icon tile, H3 "When to Visit" (white), 27 words of text.
   - Right: white bordered card: H3 "Local Tips" with 3 orange-tint check items (8 words each).
5. **Tours in This Destination** (`#F4F6FA`): Header Row with a Dark "View All Tours" button, then filtered Tour Cards (1–3).

### 5.7 Journal (index)

1. Inner hero: H1 5 words.
2. **Article List** (`#F4F6FA`): 3 Journal Cards.
3. CTA Card (H2 7 words), 321 tall.

### 5.8 Journal detail (`/journal/[slug]`)

1. **Article Header** (`#F4F6FA`, padding 88 40 48): a centred column, max width **820**, gap 20.
   - Category chip (accent tint, orange text 12/700 uppercase).
   - **H1 64/700 navy**, 6 words over 2 lines.
   - Excerpt: 19 words, 15–16px muted.
   - Meta: three stacked rows (author / date / read time) with small orange icons, 13px.
   - There is **no hero image** on this page.
2. **Cover:** an image 1040×560 (radius about 24) on a split background (`linear-gradient(#F4F6FA 50%, #fff 50%)`), so the image straddles the two colours.
3. **Body** (padding 64 40 96): a 720 column.
   - Intro paragraph: 18/1.8, about 46 words.
   - Then 3 or 4 blocks of H2 (28/700) + paragraph (18–32 words).
   - Inline CTA: navy bar, radius 16, padding about 20 24. "Inspired to go?" (H4 white) + a 10-word line on the left; Primary "Explore Tours" on the right.
4. **Related Articles** (`#F4F6FA`): header (H2 2 words) above 2 Journal Cards (left-aligned within the 3-column grid).

### 5.9 Traveler Stories

1. Inner hero: H1 6 words.
2. **Stories** (navy): centred header (H2 3 words) above **6 Testimonial Cards** in a 3×2 grid.
3. CTA Card ("Share your story", 270 tall).

### 5.10 Contact

1. Inner hero: H1 7 words over 2 lines ("Tell us where…").
2. **Contact** (`#F4F6FA`): 2 columns.
   - Left: **Contact Info**, 400 wide, a stack of 4 cards (gap 16). Each card is 400×96, white, radius 20, padding 24, gap 18: a solid orange 48px icon tile (radius 14) with a white icon, then a label (13 muted) over a value (15/600 navy, 1–2 lines). The four cards: Email, Phone, Office, Hours.
   - Right: the contact form card (§3.6), about 720 wide.
3. **Alternative CTA:** CTA Card 240 tall ("Prefer to start with ideas?", button "Explore Tours").

### 5.11 FAQ

1. Inner hero: H1 5 words.
2. **FAQ** (`#F4F6FA`): an accordion of 6 items, 860 wide and centred (questions 4–10 words). Open state: `faq-open-1440.png`.
3. FAQ CTA card, 240 tall ("Still have a question?" + Primary "Contact Us").

### 5.12 Privacy Policy / Terms

1. Inner hero, 520 tall: H1 2 words.
2. Content section on `#F4F6FA` (padding 112 40), 813 tall. The text column sits in a white card *(est.)*, with H3 22/700 sub-headings and 15–16 body paragraphs.

### 5.13 404

1. A full-bleed image, 760 tall, with the 404 overlay. Centred column:
   - "404" (120/800, orange, −6px tracking)
   - H2 44/700 white, 7 words over 2 lines
   - Para 17 words, white at 0.8
   - Buttons: Primary "Back to Home" + Outline "Explore Tours"
2. Footer directly after it.

---

## 6. Responsive notes

### 6.1 Breakpoints

| Breakpoint | Range |
|---|---|
| Desktop | ≥1200 (designed at 1440) |
| Tablet | 810–1199 |
| Phone | ≤809 (designed at 390) |

### 6.2 What changes at 810

- **Header:** the top bar is hidden; the header is 72 tall with a menu button. Links collapse into a dropdown panel (414 tall).
- **Sections:**
  - padding 88/32 (detail pages 80/32)
  - container 746 wide
  - header-to-content gap stays 56
- **Type:**
  - H1 52
  - H2 36
  - stats 46
  - lead 17
  - category title 21
  - everything else unchanged
- **Grids:**
  - Tours, destinations, journal, testimonials and team go to **2 columns** (gap 24); a 3rd item wraps.
  - Categories: 3 columns, wrapping to 3+2.
  - Tour facts: 3+2.
  - Feature and stat grids stay 2×2.
  - Steps: 2×2.
- **2-column rows stack vertically:** Our Promise (media on top), Stats, Overview, Booking, Contact, Who We Are, A Place Full of Stories. Header Row buttons drop below the text and align left.
- **Home hero:** 760 tall, content gap 64. The search bar stays one row if it fits; otherwise see 390 *(screenshot `home-810.png`)*.
- **CTA cards:** stack the copy above the button. Height 396–455.
- **Footer:** 2×2 columns.

### 6.3 What changes at 390

- **Sections:**
  - padding 72/20 (detail pages 64/20)
  - container 350 wide
  - section gap 40 (detail pages 36)
- **Type:**
  - H1 40/43
  - H2 30/34.5
  - stats 40
  - lead 16
  - card text unchanged (20 / 15 / 14)
  - The hero eyebrow pill wraps to 2 lines.
- **Grids:** all collapse to one column (flex stack).
  - Gap 20 for tours, destinations and journal; 16 for categories and testimonials.
  - Category cards become 350×320.
  - Destination cards become 350×400.
  - Tour cards grow to 540 tall, because the text wraps.
  - Tour facts: 2 columns (170×136).
  - Itinerary rows grow to 170 tall: the Day pill stacks above the text.
- **Home hero:** 864 tall. Buttons sit side by side (both auto width). The search bar becomes a vertical card with 3 rows + a full-width CTA (`home-390.png`).
- **Section headers:** centred variants stay centred; the rest are left-aligned.
- **Footer:** a single column; the bottom bar stacks.
- **Mobile menu:** white dropdown panel under the 72px bar; links 17/600 at 51px line-height; full-width Primary CTA; the menu button shows an X when open.

---

## 7. Not extracted / caveats

- Footer padding, column-heading accent size and the bottom-bar hairline colour were not individually measured (*est.* values are from screenshots).
- The Outline Dark button's hover state was not probed. Assume the same pattern as the others (fill dark, label white).
- The search widget's fields have no real interaction in the template (no dropdowns or date picker exist), so there is nothing to copy there.
- The Framer appear JSON gives exact values for the home hero only. In-view reveal duration and easing were **measured** (about 0.8s, ease-out); the exact Framer setting is likely 0.8s or 0.9s with `[0.22,1,0.36,1]`.
- Icons are Phosphor-style line icons (Framer layer names: "Map Pin", "Envelope Simple", "Instagram Logo"…). Use `@phosphor-icons/react` with the regular weight.
- No template images or copy were saved into the project; this spec records word counts only.
