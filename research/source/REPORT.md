# balimajestytour.com: content extraction report (2026-12-18)

**Outputs:** `src/content/source/{tours,pages,site,photos}.json`, photos in `scratch/photos-raw/`, scripts in `scratch/crawl/` (fetch → parse → build → download).
**Counts:** 51 tours, 37 pages (27 pages + 2 blog posts + 8 tour-category archives), 342 photos (109.5 MB, originals via WP REST `source_url`), 0 videos (no YouTube or mp4 anywhere).
**Tours per category** (a tour can have several): popular-tour-in-bali 27, bali-activity 13, ticket 12, bali-atv-tour 6, bali-tour-packages 5, honeymoon 4, multi-day-tour-tickets 4, rates-vehicles 4.
**Skipped:** `/dashboard/` and `/register/` (account pages), demo tour `special-day-trip-in-new-york-all-stunning-places`.

## Nav (header, as live)
Multi Day Tours (4 tours: 2/3/4/5 Days) · Bali Tours Packages (5: 3D2N…7D6N) · Activities (13 tours) · Rent Car · Best Bali ATV · About us · Blog. The top bar has the phone, email and social icons (FB, LinkedIn, Twitter, YouTube, IG). The footer has Bali Tour Packages, Honeymoon Tour Packages, Contact Info, Information (ToS, Privacy) and Secured Payment (PayPal logo), plus the TripAdvisor widget.

## Contact facts
- PT Bali Majesty Tour, license AHU-02673.AH.01.30.Tahun 2023. Tagline: "Discover your perfect holiday in Bali".
- Phone/WhatsApp **+62 819-1628-9844** (wa.me/6281916289844, also the floating Joinchat button). Email **hello@balimajestytour.com**.
- Address (footer): Jl. Ekowisata Pedungan Hijau Gg. Subak Kerdung 1 No. 9, Pedungan, Denpasar, Bali.
- Socials: instagram.com/balimajestytour, facebook.com/balimajestytour, tiktok.com/@balimajestytour, YouTube (channel UCxxtg… + @balimajestytour7793), twitter TourMajesty, LinkedIn, and TripAdvisor d15082627.
- Payment: cash on arrival (USD/IDR), bank transfer, PayPal, credit-card link (+2.5%). Currency IDR. Main site is in English; the Nusa Penida "paket-tour-*" pages, rent-car and syarat-ketentuan are in Indonesian.

## Conflicts and oddities (need a human decision)
- **/contact/ is still Goodlayers demo content**: +1-2345-2345, Contact@goodlayers.com, "Liverpool, UK" and demo filler text. The real contact data comes only from the footer and top bar.
- There are other addresses on the site: Jalan Palapa 7 No. 1A, Sesetan (rent-car, paket-nusa-penida-tour, privacy) and Jl. Pulau Moyo Gg. Cemara (privacy). There are other numbers too: 0812-3687-1818 (privacy, syarat), 0821-9602-7972 (rent-car), WA 6281353781199 (paket-nusa-penida-tour). Other emails: marketingbalimajesty@gmail.com and balimajestytour@yahoo.com (privacy). Malformed link: wa.me/628191628-9844.
- `bali-private-car-hire` = "Toyota Avanza" and `-2` = "Suzuki APV". These are not true duplicates but the slugs are confusing. The same pattern holds for `bali-tour-package-3days-2nights` (5 packages, 3D2N–7D6N) vs `bali-tour-package-3-days` (multi-day, 2–5 days). These are two parallel package lines.
- Footer links use old slugs `/tour/bali-tour-package-3d2n/` … `-6d5n/`, which 301 to the current `-3days-2nights` slugs (keep the redirects). The footer PayPal logo is hotlinked from balilovinatours.com.
- Indonesian landing pages (11 "paket-tour-*" / "nusa-penida-tour-*" + rent-car) are Elementor pages with their own header/footer and prices in Rp tables. They are not Tour Master tours and most have no Yoast meta description.
- 4 tours show "SPECIAL OFFER" instead of a price (ubud-kintamani, ubud-water-fall, mount-batur-sunrise-jeep, one-day-trip-east-nusa-penida). Their price is a per-pax table (`price.table`). `price.amount` = lowest tier.
- Price unit: Tour Master shows no unit. `price.unit` is filled from the per-pax table, the "per car" note (vehicles) or the tooltip "initial price based on 1 adult". Otherwise it is null.
- Ratings: no tour shows stars (all "0"). Only the 4 ATV tours have on-site reviews (8 total). There are 30 TripAdvisor reviews only on /paket-nusa-penida-tour/. No numeric TripAdvisor rating is shown.
- Home hero = Revolution Slider with 3 image-only slides (temple-lake photo, an empty slide, `mobile.png` graphic). There is no slide text, no testimonials and no stats on home. Home is made of 4 feature blurbs plus 5 tour grids.

## Not extracted / gaps
- 4 images 404 on the live site itself (2022/04/6-1, 9-1, 10-2, bc.jpg), so they were not downloaded.
- No office Google Maps link or coordinates (the maps links are for hotels in the honeymoon tours and for ATV venues). No opening hours, apart from "24/7 Hours Services" on the Indonesian pages.
- Tour Master booking is enquiry-only: the CF7 form has Name, Email and Enquiry. There is no live date/price booking. The WhatsApp CTAs are recorded per tour (`booking.whatsapp`).
- Long-form SEO sections on the ATV tours don't map to fixed fields. They are kept verbatim in `otherSections` and `sections` (every tour keeps its full ordered `sections` as a fallback).
