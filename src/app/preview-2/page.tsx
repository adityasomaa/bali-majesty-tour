import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Photo } from "@/components/shared/Photo";
import { business, featuredTours, getTour, posts, tours } from "@/content";
import { BlogCard, ImageCard, TourCard } from "@/previews/p2/cards";
import { Faq } from "@/previews/p2/Faq";
import { Rise, ScrollZoom, Stage, Words } from "@/previews/p2/motion";
import { ReviewTicker } from "@/previews/p2/Reviews";
import { SlideshowButton } from "@/previews/p2/Slideshow";
import { Social } from "@/previews/p2/Social";
import { Btn, Eyebrow, Icon, SidePara, SplitHeading, Statement, href, type IconName } from "@/previews/p2/ui";
import { P, allReviews, homeFaq, tickerReviews, trimText } from "@/previews/p2/data";

export const metadata: Metadata = {
  title: { absolute: "Bali Majesty Tour — Private Bali tours, Nusa Penida trips and car hire" },
  description:
    "Private Bali day tours, multi-day and honeymoon packages, Nusa Penida trips, ATV rides and car hire with an English-speaking driver. Hotel pick-up included.",
};

const chips: { icon: IconName; label: string }[] = [
  { icon: "shield", label: "Private Tours" },
  { icon: "car", label: "Hotel Pick-up" },
  { icon: "route", label: "Custom Route" },
];

const facts: { icon: IconName; label: string }[] = [
  { icon: "shield", label: "Licensed company" },
  { icon: "globe", label: "English-speaking drivers" },
  { icon: "chat", label: "24/7 WhatsApp" },
  { icon: "car", label: "Hotel pick-up" },
  { icon: "route", label: "Custom routes" },
  { icon: "wallet", label: "Pay on arrival" },
];

const slides = [
  { src: P.kelingkingStairs, caption: "Kelingking Beach, Nusa Penida" },
  { src: P.hero, caption: "Ulun Danu Beratan temple, Bedugul" },
  { src: P.ricefield, caption: "Rice terraces near Ubud" },
  { src: P.tanahLot, caption: "Tanah Lot at sunset" },
  { src: P.lempuyang, caption: "The gates of Lempuyang temple" },
  { src: P.baturSunrise, caption: "Sunrise over Mount Batur" },
  { src: P.diamond, caption: "Diamond Beach, Nusa Penida" },
  { src: P.kecak, caption: "Kecak fire dance at Uluwatu" },
];

export default function Home() {
  const four = featuredTours.slice(0, 4);
  const main = allReviews.find((r) => r.name === "saloc792") ?? allReviews[0];
  const swing = getTour("best-of-ubud-tour-and-bali-swing");

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section aria-labelledby="p2-hero" className="px-2 pb-2">
        <Stage className="relative isolate flex h-[calc(100svh-66px)] min-h-[640px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#121212] px-6 py-12 text-white max-lg:h-[810px] max-lg:min-h-0 max-md:h-[752px] md:px-[42px] md:py-[50px] lg:max-h-[900px]">
          <div className="absolute inset-0 -z-10" aria-hidden="true">
            <Photo src={P.hero} priority sizes="100vw" className="p2-hero-img h-full w-full" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0)_40%,rgba(18,18,18,0.72)_100%)]" />
          </div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h1 id="p2-hero" className="p2-hero-h1 p2-hero-up max-w-[720px] max-md:text-center" style={{ "--d": "100ms" } as CSSProperties}>
              Explore the Best Places in Bali
            </h1>
            <p className="p2-hero-up max-w-[335px] text-[16px] leading-[1.3] text-white max-md:mx-auto max-md:text-center md:text-right" style={{ "--d": "200ms" } as CSSProperties}>
              Private day tours, island trips and holiday packages with an English-speaking driver, hotel pick-up included and a plan built around you.
            </p>
          </div>
          <div className="p2-hero-up mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-6 lg:h-11" style={{ "--d": "300ms" } as CSSProperties}>
            <div className="hidden items-center gap-9 lg:flex">
              <p className="text-[16px] leading-[1.3]">
                {tours.length} Tours
                <br />& Packages
              </p>
              <div className="p2-glass flex gap-1 rounded-full p-1 [backdrop-filter:blur(6px)]" aria-hidden="true">
                {(["camera", "mountain", "sun", "pin"] as IconName[]).map((n) => (
                  <span key={n} className="grid size-9 place-items-center rounded-full bg-white/10">
                    <Icon name={n} />
                  </span>
                ))}
              </div>
            </div>
            <span className="h-px w-[241px] bg-white/30 max-md:mx-auto max-md:w-full" aria-hidden="true" />
            <ul className="flex flex-wrap gap-2 max-md:justify-center">
              {chips.map((c) => (
                <li key={c.label} className="p2-glass flex h-[41px] items-center gap-1.5 rounded-full px-4 text-[14px]">
                  <Icon name={c.icon} />
                  {c.label}
                </li>
              ))}
            </ul>
          </div>
        </Stage>
      </section>

      {/* --------------------------------------------------------- EXPLORE */}
      <section aria-labelledby="p2-explore" className="p2-section p2-wrap">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-[42px]">
          <div className="lg:w-[530px] lg:shrink-0">
            <Eyebrow>Explore</Eyebrow>
            <Words
              id="p2-explore"
              as="h2"
              text="Discover temples, rice terraces and island cliffs"
              tail="across Bali and Nusa Penida, with a local driver."
              className="p2-h4 mt-6 max-w-[470px]"
            />
            <Rise delay={150} className="mt-8">
              <Btn to={href("/tours")} arrow="desktop">
                Start your trip
              </Btn>
            </Rise>
          </div>
          <div className="grid gap-3 md:grid-cols-[341fr_443fr] lg:w-[796px]">
            <Rise>
              <ImageCard
                src={P.ricefield}
                to={href("/gallery")}
                title={
                  <>
                    See real moments
                    <br />
                    from our trips.
                  </>
                }
                className="aspect-[341/292] h-full w-full max-md:aspect-[350/292]"
              />
            </Rise>
            <Rise delay={100} className="flex flex-col gap-3">
              <div className="relative aspect-[443/233] overflow-hidden rounded-[24px]">
                <Photo src={P.kelingking} sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full" />
                <span className="absolute right-6 top-6 rounded-full border border-white px-3 py-1 text-[14px] text-white">Nusa Penida</span>
              </div>
              <p className="p2-lead p2-ink2 px-2 lg:px-8">
                <span className="inline-block w-7" aria-hidden="true" />
                Every route can be adjusted: tell us what you want to see and we plan the day around it.
              </p>
            </Rise>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- TOURS */}
      <section aria-labelledby="p2-tours" className="p2-section p2-wrap">
        <SplitHeading
          id="p2-tours"
          eyebrow="Our Tours"
          title="Find your perfect Bali experience"
          side={
            <Rise delay={150}>
              <Btn to={href("/tours")} arrow="desktop">
                See All Tours
              </Btn>
            </Rise>
          }
        />
        <ul className="mt-[42px] grid gap-2 md:grid-cols-3 lg:grid-cols-4">
          {four.map((t, i) => (
            <Rise as="li" key={t.slug} delay={i * 80} className={i === 3 ? "md:max-lg:hidden" : ""}>
              <TourCard tour={t} className="aspect-[336/461] max-md:aspect-[350/248]" />
            </Rise>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------ EXPERIENCE */}
      <section aria-labelledby="p2-exp" className="p2-section p2-wrap">
        <div className="flex flex-col gap-6 md:flex-row md:gap-16">
          <Eyebrow className="self-start md:w-[100px] md:shrink-0">Experience</Eyebrow>
          <div className="min-w-0 flex-1">
            <Words
              id="p2-exp"
              as="h2"
              text="With a love for Bali and its people,"
              tail="we plan private routes that feel easy, personal and unhurried, from the first pick-up to the last sunset."
              className="p2-h3 max-w-[830px]"
            />
            <div className="mt-[42px] grid gap-2 md:grid-cols-3">
              {[P.tirtaEmpul, P.tanahLot, P.swing].map((s, i) => (
                <Rise key={s} delay={i * 80}>
                  <Photo src={s} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[397/237] rounded-[24px] max-md:aspect-[350/218]" />
                </Rise>
              ))}
            </div>
            <div className="mt-[42px] flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <Rise as="p" className="p2-body max-w-[300px] text-[#121212]">
                Would you like to see more places or customize a trip for your group?
              </Rise>
              <Rise delay={100}>
                <Btn to={href("/gallery")} arrow="desktop">
                  See Our Gallery
                </Btn>
              </Rise>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ PHOTO TOUR */}
      <section aria-labelledby="p2-photo" className="p2-section p2-wrap">
        <SplitHeading
          id="p2-photo"
          eyebrow="Photo Tour"
          title="Experience Bali in pictures"
          side={<SidePara>A short look at what you&apos;ll see and feel on our private tours.</SidePara>}
        />
        <div className="relative isolate mt-[42px] h-[700px] overflow-hidden rounded-[24px] text-white max-md:h-[327px]">
          <ScrollZoom className="absolute inset-0 -z-10">
            <Photo src={P.kelingkingStairs} sizes="100vw" className="h-full w-full" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,0,0,0.5),rgba(0,0,0,0)_45%),linear-gradient(180deg,rgba(0,0,0,0)_50%,rgba(0,0,0,0.5)_100%)]" />
          </ScrollZoom>
          <div className="absolute right-8 top-8 text-right max-md:hidden">
            <p className="text-[80px] font-medium leading-none tracking-[0.01em] text-gold">{tours.length}</p>
            <p className="mt-3 text-[16px] leading-[1.3]">
              Tours, trips and packages
              <br />
              across Bali and Nusa Penida.
            </p>
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <SlideshowButton photos={slides.map((s) => ({ caption: s.caption, node: <Photo src={s.src} sizes="(min-width: 1200px) 1200px, 100vw" className="h-full w-full" /> }))} />
          </div>
          <p className="absolute bottom-8 left-8 max-w-[300px] text-[16px] leading-[1.3] max-md:bottom-5 max-md:left-5">
            Every trip leaves something behind — a view, a story and a few photos to keep.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------ PLAN */}
      <section aria-labelledby="p2-plan" className="p2-section p2-wrap">
        <Statement
          id="p2-plan"
          eyebrow="Ready"
          as="h2"
          text="Plan your visit with confidence —"
          tail="from pick-up times to what to pack for your day out."
        />
        <div className="mt-[42px] grid gap-2 md:grid-cols-2 lg:grid-cols-[414fr_460fr_442fr] lg:items-center">
          <Rise className="h-full">
            <ImageCard
              src={swing?.image ?? P.swing}
              to={href(swing ? `/tours/${swing.slug}` : "/tours")}
              title="Ubud & the Bali Swing"
              className="aspect-[414/360] h-full w-full"
            />
          </Rise>
          <Rise delay={100} className="relative h-full min-h-[360px] overflow-hidden rounded-[24px] bg-[#fafafa]">
            <Phone />
          </Rise>
          <Rise delay={200} className="md:col-span-2 lg:col-span-1 lg:pl-10">
            <p className="p2-body text-[#121212]">
              Booking takes one message. Tell us the tour, the date and how many of you are travelling; we confirm by WhatsApp or email.
            </p>
            <ul className="mt-6 space-y-2 text-[14px] text-[#404040]">
              {["Hotel pick-up and drop-off", "Private car with an English-speaking driver", "Pay a deposit, or pay when you arrive"].map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <Icon name="check" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Btn to={href("/tours")} arrow="desktop">
                View Tours
              </Btn>
            </div>
          </Rise>
        </div>
      </section>

      {/* ---------------------------------------------------- TESTIMONIALS */}
      <section aria-labelledby="p2-reviews" className="p2-section p2-wrap">
        <SplitHeading
          id="p2-reviews"
          eyebrow="Testimonials"
          title="What travellers say about our tours"
          side={<SidePara>Real reviews from guests, as published on our tour pages.</SidePara>}
        />
        <div className="mt-[42px] grid gap-2 md:grid-cols-2 lg:grid-cols-[440fr_536fr_376fr]">
          <Rise className="flex flex-col justify-between gap-10 rounded-[18px] bg-[#fafafa] p-8 lg:h-[540px]">
            <div>
              <div className="flex items-start gap-4">
                <p className="text-[42px] leading-[1.1] tracking-[-0.06em]">{allReviews.length}</p>
                <p className="pt-1 text-[16px] leading-[1.3]">
                  Guest reviews
                  <br />
                  on our tour pages
                </p>
              </div>
              <ul className="mt-6 space-y-3 text-[16px]">
                <li className="flex items-center gap-3">
                  <Icon name="pin" className="size-5" />
                  {tours.length} tours and packages
                </li>
                <li className="flex items-center gap-3">
                  <Icon name="shield" className="size-5" />
                  Licensed: {business.license}
                </li>
                <li className="flex items-center gap-3">
                  <Icon name="chat" className="size-5" />
                  WhatsApp support, 24/7
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[16px] leading-[1.3]">
                Ready to plan your own trip?
                <br />
                Let&apos;s get started!
              </p>
              <div className="mt-6">
                <Btn to={href("/contact")} arrow="desktop">
                  Plan your trip
                </Btn>
              </div>
            </div>
          </Rise>
          {main && (
            <Rise delay={100} className="relative isolate flex h-[540px] flex-col justify-end overflow-hidden rounded-[24px] p-6 text-white max-md:h-[365px]">
              <Photo src={P.sunsetCouple} sizes="(min-width: 1024px) 40vw, 100vw" className="!absolute inset-0 -z-10" />
              <span className="p2-blur-strip -z-10" aria-hidden="true" />
              <figure>
                <blockquote className="text-[18px] leading-[1.3]">“{trimText(main.text, 160)}”</blockquote>
                <figcaption className="mt-4 text-[14px]">
                  — {main.name}
                  {main.date ? `, ${main.date}` : ""}
                </figcaption>
              </figure>
            </Rise>
          )}
          <Rise delay={200} className="md:col-span-2 lg:col-span-1">
            <ReviewTicker reviews={tickerReviews} className="h-[540px] max-md:h-[460px]" />
          </Rise>
        </div>
      </section>

      {/* ------------------------------------------------------------ TEAM */}
      <section aria-labelledby="p2-team" className="p2-section p2-wrap">
        <div className="flex flex-col-reverse gap-12 lg:flex-row lg:gap-16">
          <div className="lg:w-[652px] lg:shrink-0">
            <ul className="flex flex-wrap gap-2">
              {facts.map((f, i) => (
                <Rise as="li" key={f.label} delay={i * 40} y={8} className="flex h-[41px] items-center gap-2 rounded-full bg-[#f8f8f8] px-4 text-[14px] text-[#121212]">
                  <Icon name={f.icon} />
                  {f.label}
                </Rise>
              ))}
            </ul>
            <Rise className="mt-12 flex flex-col gap-6 rounded-[24px] bg-[#fafafa] p-6 md:flex-row">
              <Photo src={P.honeymoon} sizes="(min-width: 768px) 290px, 100vw" className="aspect-[290/304] rounded-[16px] md:w-[290px] md:shrink-0" />
              <div className="flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-[22px] leading-[1.2] tracking-[-0.03em]">Step inside a trip guided by people who live here</h3>
                  <p className="mt-3 text-[15px] leading-[1.35] text-[#404040]">
                    We choose our drivers carefully: they speak English, know the island and are reliable, honest and experienced, so your day runs smoothly.
                  </p>
                </div>
                <ul className="flex gap-2">
                  {business.social.slice(0, 3).map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-[42px] place-items-center rounded-full bg-[#ededed] text-[#121212] transition-colors hover:bg-gold">
                        <Social name={s.label} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Rise>
          </div>
          <div className="flex-1">
            <Words id="p2-team" as="h2" text="Travel with a local team" className="p2-h2 max-w-[440px]" />
            <div className="mt-10 grid gap-8 md:grid-cols-[310px_1fr] md:items-end">
              <Rise>
                <Photo src={P.batuan} sizes="310px" className="aspect-[310/313] rounded-[24px]" />
              </Rise>
              <Rise delay={120}>
                <Eyebrow>Our goal</Eyebrow>
                <blockquote className="mt-4 text-[18px] leading-[1.3] text-[#121212]">
                  “To make every traveller&apos;s journey in Bali effortless and extraordinary, with experiences that last a lifetime.”
                </blockquote>
                <p className="mt-3 text-[14px] text-[#595959]">— {business.name}, About us</p>
              </Rise>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ BLOG */}
      <section aria-labelledby="p2-blog" className="p2-section p2-wrap">
        <SplitHeading
          id="p2-blog"
          eyebrow="Blog"
          title="Travel stories from Bali"
          side={
            <Rise delay={150}>
              <Btn to={href("/blog")} arrow="desktop">
                See All Articles
              </Btn>
            </Rise>
          }
        />
        <div className="mt-[42px] grid gap-2 md:grid-cols-[2fr_1fr]">
          {posts.slice(0, 2).map((p, i) => (
            <Rise key={p.slug} delay={i * 100}>
              <BlogCard post={p} big={i === 0} className="h-[520px] max-lg:h-[340px] max-md:h-[340px]" />
            </Rise>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- FAQ */}
      <section aria-labelledby="p2-faq" className="p2-section p2-wrap">
        <Statement id="p2-faq" eyebrow="FAQ" as="h2" text="Everything you need to know before your trip —" tail="from pick-up to payment." />
        <div className="mt-[42px] grid gap-3 lg:grid-cols-[452fr_904fr]">
          <Rise className="max-lg:order-2">
            <ImageCard
              src={P.lempuyang}
              to={href("/contact")}
              blur
              title="Didn't see your question?"
              text="Our team is here to help — send us a message and we'll reply shortly."
              className="aspect-[452/389] w-full max-lg:aspect-[750/389] max-md:aspect-[350/389]"
            />
          </Rise>
          <Rise delay={100}>
            <Faq items={homeFaq} />
          </Rise>
        </div>
      </section>
    </>
  );
}

function Phone() {
  const bubble = "max-w-[230px] rounded-[12px] px-3 py-2 text-[12px] leading-[1.25] tracking-[-0.01em]";
  return (
    <div className="absolute inset-x-0 top-6 mx-auto h-[650px] w-[290px]" aria-hidden="true">
      <div className="relative h-full w-full overflow-hidden rounded-[44px] border-[7px] border-[#121212] bg-[#121212]">
        <Photo src={P.penidaCove} sizes="290px" className="h-full w-full" />
        <span className="absolute left-1/2 top-3 h-6 w-24 -translate-x-1/2 rounded-full bg-[#121212]" />
      </div>
      <div className="absolute inset-x-0 top-[70px] flex flex-col gap-4 px-1">
        <p className={`${bubble} ml-auto -mr-5 bg-[#121212] text-white`}>Hi! Can we book the Nusa Penida day tour for Friday? 2 adults.</p>
        <p className={`${bubble} -ml-5 bg-white text-[#121212]`}>Yes! We meet at Sanur harbour at 07:30. What name for the booking?</p>
        <p className={`${bubble} ml-auto -mr-5 bg-[#121212] text-white`}>Perfect, thank you. See you there!</p>
      </div>
    </div>
  );
}
