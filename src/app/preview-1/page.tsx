import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { carHire, featuredTours, posts, pages, tours, toursIn } from "@/content";
import { Btn, CtaCard, HeadRow, SectionHead, u } from "@/previews/p1/ui";
import { Reveal, Stage } from "@/previews/p1/motion";
import { CategoryCard, DestinationCard, FeatureCard, JournalCard, ReviewCard, TourCard } from "@/previews/p1/cards";
import { SearchBar } from "@/previews/p1/SearchBar";
import { FaqList } from "@/previews/p1/client";
import { BANNER, CTA_IMG, HERO, destinationBlurb, destinations, homeFaq, homeReviews, pic } from "@/previews/p1/data";
import { IconChat, IconCompass, IconTicket, IconUsers, IconWallet } from "@/previews/p1/Icons";

export const metadata: Metadata = {
  title: { absolute: "Bali Majesty Tour — Private Bali Tours, Nusa Penida Trips & Car Hire" },
  description:
    "Private Bali day tours, multi-day packages, honeymoon trips, Nusa Penida tours, ATV rides and car hire with an English-speaking driver and hotel pick-up.",
};

const categoryCards = [
  { key: "day-tours", title: "Day Tours", image: pic("jati-luwih-bedugul-and-tanah-lot", 0), href: "/tours/category/day-tours" },
  { key: "nusa-penida", title: "Nusa Penida", image: pic("west-nusa-penida-tour", 0), href: "/tours/category/nusa-penida" },
  { key: "bali-tour-packages", title: "Packages", image: pic("bali-tour-package-5days-4nights", 0), href: "/tours/category/bali-tour-packages" },
  { key: "honeymoon", title: "Honeymoon", image: pic("bali-honeymoon-5-days-4-nights", 0), href: "/tours/category/honeymoon" },
  { key: "atv", title: "ATV Rides", image: pic("bali-atv-ride", 3), href: "/tours/category/atv" },
] as const;

const blurbs: Record<string, string> = {
  "day-tours": "Temples, rice terraces, waterfalls and sunsets in a single day.",
  "nusa-penida": "Day trips and overnight stays on Bali's wild sister island.",
  "bali-tour-packages": "Three to seven days around the island, hotels and transfers arranged.",
  honeymoon: "Private villas, candle-lit dinners and slow days for two.",
  atv: "Quad bikes through jungle, rivers, rice fields and mud tracks.",
};

const features = [
  { icon: <IconCompass size={24} />, title: "Unique Experiences", text: "Temples, volcanoes, rice terraces and islands, planned to make your trip to Bali memorable." },
  { icon: <IconWallet size={24} />, title: "Fair, Honest Prices", text: "The price we quote is the price you pay. It won't go up after booking." },
  { icon: <IconChat size={24} />, title: "Support 24/7", text: "We're ready to help you around the clock, by WhatsApp, phone or email." },
  { icon: <IconTicket size={24} />, title: "Fast & Easy Booking", text: "Send a short enquiry and we confirm your date, pick-up and price." },
];

const steps = [
  { title: "Choose Your Trip", text: "Pick a tour or package, or tell us the places in Bali you want to see." },
  { title: "Send an Enquiry", text: "Message us on WhatsApp or email with your date, hotel and number of travellers." },
  { title: "We Confirm", text: "We confirm availability and price. Pay a 30% deposit, or pay when you arrive." },
  { title: "Meet Your Driver", text: "Your English-speaking driver picks you up from your hotel lobby on the day." },
];

const moments = [
  pic("mount-batur-sunrise-trekking", 0),
  pic("uluwatu-sunset-kecak-dance", 2),
  pic("ubud-water-fall-tour", 2),
  pic("lovina-wild-dolphin-tour", 2),
  pic("bali-romantic-sunset-dinner-cruise", 2),
];

export default function Home() {
  const reviews = homeReviews();
  const featured = featuredTours.slice(0, 6);
  const dests = destinations.filter((d) => d.tours.length > 0).slice(0, 6);
  const about = pages["about-us"];

  return (
    <>
      {/* 1. Hero */}
      <section className="p1-hero z-[2]">
        <Photo src={HERO} priority sizes="100vw" alt="A traveller on the steps down to Kelingking Beach, Nusa Penida" className="absolute! inset-0 -z-10" />
        <div className="p1-hero__overlay absolute inset-0 -z-10" aria-hidden="true" />
        <Stage className="p1-container w-full">
          <div className="p1-hero__stack">
            <div className="flex max-w-[700px] flex-col items-start">
              <p className="p1-eyebrow-pill" data-enter style={{ "--enter-y": "20px", "--enter-delay": "0.1s", "--enter-d": "0.7s" } as React.CSSProperties}>
                <span className="grid size-[26px] place-items-center rounded-full bg-[var(--p1-gold)] text-[var(--p1-ink)]">
                  <IconCompass size={15} />
                </span>
                Private tours across Bali
              </p>
              <h1 className="p1-h1 mt-6" data-enter style={{ "--enter-delay": "0.2s" } as React.CSSProperties}>
                Discover Your Perfect Holiday in Bali.
              </h1>
              <p
                className="mt-6 max-w-[560px] text-[18px] leading-[1.65] tracking-[-0.02em] text-white/80 max-[1199px]:text-[17px] max-[767px]:text-[16px]"
                data-enter
                style={{ "--enter-delay": "0.35s" } as React.CSSProperties}
              >
                Day tours, island packages, Nusa Penida trips and car hire, with your own English-speaking driver and pick-up from your hotel.
              </p>
              <div className="mt-9 flex flex-wrap gap-3" data-enter style={{ "--enter-delay": "0.5s" } as React.CSSProperties}>
                <Btn href={u("/tours")}>Explore Tours</Btn>
                <Btn href={u("/contact")} variant="outline">
                  Plan Your Trip
                </Btn>
              </div>
            </div>
            <div data-enter style={{ "--enter-y": "40px", "--enter-delay": "0.65s", "--enter-d": "1s" } as React.CSSProperties}>
              <SearchBar />
            </div>
          </div>
        </Stage>
      </section>

      {/* 2. Categories */}
      <section className="p1-sec">
        <div className="p1-container">
          <Reveal>
            <SectionHead
              center
              eyebrow="Find your kind of trip"
              title="Discover Trips That Fit You."
              lead="Whether you want temples and rice terraces, a quad bike in the mud or a slow honeymoon, there is a Bali trip for you."
            />
          </Reveal>
          <div className="p1-grid-5 p1-gap">
            {categoryCards.map((c) => (
              <Reveal key={c.key}>
                <CategoryCard title={c.title} text={blurbs[c.key] ?? ""} image={c.image} href={u(c.href)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our promise */}
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container p1-row-2 items-center! gap-[56px]">
          <Reveal y={60} className="relative">
            <div className="relative aspect-[564/640] overflow-hidden rounded-[28px] max-[1199px]:aspect-[746/560] max-[767px]:aspect-[350/400]">
              <Photo src={(about as { image?: string } | undefined)?.image ?? pic("ubud-kintamani-tour", 4)} sizes="(min-width: 1200px) 564px, 92vw" className="absolute! inset-0" />
            </div>
            <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-[16px] bg-white py-3 pl-3 pr-5 shadow-[var(--p1-shadow-card-hover)]">
              <span className="grid size-10 place-items-center rounded-[12px] bg-[var(--p1-gold)] text-[var(--p1-ink)]">
                <IconUsers size={20} />
              </span>
              <span>
                <span className="block text-[14px] font-bold">English-speaking drivers</span>
                <span className="block text-[12.5px] font-medium text-[var(--p1-muted)]">Local guides who know Bali</span>
              </span>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHead
                eyebrow="Our promise to you"
                title="A Licensed Local Team That Makes Bali Easy."
                lead={about?.intro[0] ?? ""}
              />
              <p className="p1-body mt-4">
                We select our drivers very carefully: they speak English, have local knowledge, and are reliable, honest and experienced. Every
                trip can be adjusted to what you want.
              </p>
            </Reveal>
            <div className="p1-grid-2 mt-8 gap-4!">
              {features.map((f) => (
                <Reveal key={f.title}>
                  <FeatureCard icon={f.icon} title={f.title} text={f.text} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured tours */}
      <section className="p1-sec">
        <div className="p1-container">
          <HeadRow action={<Btn href={u("/tours")} variant="dark">View All Tours</Btn>}>
            <SectionHead
              eyebrow="Handpicked experiences"
              title="Tours Crafted for Every Traveller."
              lead="Sunrise on Mount Batur, cliffs on Nusa Penida, rice terraces in Ubud and the Kecak dance at Uluwatu: one strong tour of each kind."
            />
          </HeadRow>
          <div className="p1-grid-3 p1-gap">
            {featured.map((t) => (
              <Reveal key={t.slug}>
                <TourCard tour={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="pb-[var(--p1-pad)]">
        <div className="p1-container">
          <CtaCard
            image={CTA_IMG}
            title="Ready to Plan Your Bali Holiday?"
            text="Tell us your dates and the places you want to see, and we will put the days together for you."
            label="Send Us a Message"
            href={u("/contact")}
          />
        </div>
      </section>

      {/* 6. Destinations */}
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <Reveal>
            <SectionHead
              center
              eyebrow="Explore the island"
              title="Top Destinations for Your Bali Trip."
              lead="From the art villages of Ubud to the cliffs of Nusa Penida, these are the areas our tours take you to."
            />
          </Reveal>
          <div className="p1-grid-3 p1-gap">
            {dests.map((d) => (
              <Reveal key={d.slug}>
                <DestinationCard
                  title={d.name}
                  pill={`${d.tours.length} ${d.tours.length === 1 ? "tour" : "tours"}`}
                  text={destinationBlurb(d)}
                  image={d.image}
                  href={u(`/destinations#${d.slug}`)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How it works */}
      <section className="p1-sec">
        <div className="p1-container">
          <HeadRow action={<Btn href={u("/contact")}>Plan Your Trip</Btn>}>
            <SectionHead
              eyebrow="How it works"
              title="A Simple Plan. A Remarkable Holiday."
              lead="No payment up front and no forms to fill in twice: a short message, a confirmation, and your driver at the door."
            />
          </HeadRow>
          <div className="p1-grid-4 p1-gap">
            {steps.map((s, i) => (
              <Reveal key={s.title}>
                <div className="p1-step h-full">
                  <div className="flex items-start justify-between">
                    <span className="text-[44px] font-extrabold leading-none tracking-[-0.03em] text-[var(--p1-gold)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="p1-step-dot mt-2" aria-hidden="true" />
                  </div>
                  <h3 className="p1-h4 mt-7">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-white/70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Numbers */}
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container p1-row-2">
          <Reveal>
            <SectionHead
              eyebrow="Bali Majesty in numbers"
              title="Real Trips, Counted Honestly."
              lead="Every number here comes straight from our own tour list and fleet, not from a marketing slide."
            />
          </Reveal>
          <div className="p1-grid-2 gap-4!">
            {[
              { n: String(tours.length), l: "Tours & packages" },
              { n: String(toursIn("nusa-penida").length), l: "Nusa Penida trips" },
              { n: String(carHire.vehicles.length), l: "Vehicle types for hire" },
              { n: "24/7", l: "WhatsApp support" },
            ].map((s) => (
              <Reveal key={s.l}>
                <div className="rounded-[24px] border border-[var(--p1-line)] bg-white px-7 py-8">
                  <p className="text-[56px] font-bold leading-none tracking-[-0.03em] max-[1199px]:text-[46px] max-[767px]:text-[40px]">{s.n}</p>
                  <span className="p1-accent-bar mt-4" aria-hidden="true" />
                  <p className="p1-meta mt-3">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Reviews */}
      <section className="p1-sec p1-bg-dark p1-on-dark relative overflow-hidden">
        <span className="p1-glow -right-[200px] -top-[200px]" aria-hidden="true" />
        <div className="p1-container relative">
          <Reveal>
            <SectionHead
              center
              eyebrow="Traveller reviews"
              title="Stories That Travel Home With You."
              lead="Real words from guests who rode, hiked and swam with us, exactly as they wrote them."
            />
          </Reveal>
          <div className="p1-grid-3 p1-gap">
            {reviews.map((r) => (
              <Reveal key={r.name + r.meta}>
                <ReviewCard name={r.name} meta={r.meta} text={r.text} rating={r.rating} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Btn href={u("/tours/category/nusa-penida#reviews")} variant="outline">
              Read More Reviews
            </Btn>
          </Reveal>
        </div>
      </section>

      {/* 10. Moments */}
      <section className="p1-sec">
        <div className="p1-container">
          <HeadRow
            action={
              <Btn href="https://www.instagram.com/balimajestytour/" external variant="outline-dark">
                Follow on Instagram
              </Btn>
            }
          >
            <SectionHead
              eyebrow="@balimajestytour"
              title="Bali, Through the Eyes of Our Trips."
              lead="Sunrise hikes, waterfalls, dolphins and sunsets: a few moments from the days we spend on the road."
            />
          </HeadRow>
          <div className="p1-gap grid grid-cols-4 grid-rows-[260px_260px] gap-4 max-[1199px]:grid-cols-2 max-[1199px]:grid-rows-[300px_200px_200px] max-[767px]:grid-rows-[240px_150px_150px]">
            {moments.map((m, i) => (
              <Reveal
                key={i}
                className={
                  i === 0
                    ? "col-span-2 row-span-2 max-[1199px]:row-span-1"
                    : ""
                }
              >
                <div className="relative h-full overflow-hidden rounded-[16px]">
                  <Photo src={m} sizes={i === 0 ? "(min-width: 1200px) 592px, 92vw" : "(min-width: 1200px) 288px, 46vw"} className="absolute! inset-0" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Banner */}
      <section className="relative isolate flex min-h-[560px] items-center px-10 py-[120px] text-center text-white max-[767px]:min-h-[480px] max-[767px]:px-5 max-[767px]:py-20">
        <Photo src={BANNER} sizes="100vw" className="absolute! inset-0 -z-10" />
        <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,14,14,0.55),rgba(14,14,14,0.85))]" aria-hidden="true" />
        <Reveal className="mx-auto flex max-w-[760px] flex-col items-center">
          <h2 className="p1-h1">The Island of the Gods Is Waiting for You.</h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-white/80">Your favourite Bali memory could begin with one message.</p>
          <Btn href={u("/contact")} className="mt-8">
            Start Planning
          </Btn>
        </Reveal>
      </section>

      {/* 12. Journal */}
      <section className="p1-sec p1-bg-alt">
        <div className="p1-container">
          <HeadRow action={<Btn href={u("/blog")} variant="dark">View All Articles</Btn>}>
            <SectionHead eyebrow="Notes from the road" title="Stories and Guides for Curious Travellers." lead="Places we love in Bali that most visitors never hear about." />
          </HeadRow>
          <div className="p1-grid-3 p1-gap">
            {posts.slice(0, 3).map((p) => (
              <Reveal key={p.slug}>
                <JournalCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="p1-sec">
        <div className="p1-container">
          <Reveal>
            <SectionHead center eyebrow="Good to know" title="Frequently Asked Questions." lead="Pick-up, payment, cancellations and car hire, answered from our booking terms." />
          </Reveal>
          <Reveal className="p1-gap">
            <FaqList items={homeFaq()} itemClassName="p1-faq-item--bordered" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
