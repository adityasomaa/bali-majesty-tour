import type { Metadata } from "next";
import { Photo } from "@/components/shared/Photo";
import { Reveal } from "@/components/shared/Reveal";
import { categories, featuredTours, getTour, pages, posts, tours, toursIn, type CategoryKey } from "@/content";
import { Appear } from "@/previews/p3/Appear";
import { NumberCard, GalleryTile, PostCard, StatTile, StoryCard, TourPhotoCard } from "@/previews/p3/Cards";
import { BASE, PHOTO, categoryImage, homeFaq, pickReviews } from "@/previews/p3/data";
import { apDelay as d } from "@/previews/p3/Hero";
import { CtaBanner, Difference, FaqSection, Location } from "@/previews/p3/Sections";
import { Btn, Eyebrow, SectionHead } from "@/previews/p3/ui";

export const metadata: Metadata = {
  title: { absolute: "Bali Majesty Tour — Private Bali Tours, Packages & Car Hire" },
  description: pages.home?.metaDescription ?? "Private Bali tours, honeymoon packages, Nusa Penida trips, ATV rides and car hire with an English-speaking driver.",
};

const tripTypes: CategoryKey[] = ["bali-tour-packages", "honeymoon", "nusa-penida", "day-tours", "activities", "atv"];
const tourCount = tours.filter((t) => !(t.categories.length === 1 && t.categories[0] === "car-hire")).length;

const glimpse = [
  { name: "Ubud", image: "https://balimajestytour.com/wp-content/uploads/2019/04/tegallalang-ubud-1-1.jpg", fallback: "ubud-kintamani-tour" },
  { name: "Tabanan", image: "https://balimajestytour.com/wp-content/uploads/2019/04/foto_Tanah_Lot_Bali.jpg", fallback: "ubud-tanah-lot-tour" },
  { name: "Nusa Penida", image: PHOTO.stairs, fallback: "west-nusa-penida-tour" },
  { name: "Badung", image: PHOTO.cta, fallback: "uluwatu-sunset-kecak-dance" },
];

export default function Home() {
  const destSections = pages.destinations?.sections ?? [];
  const tiles = glimpse.map((g) => {
    const s = destSections.find((x) => x.heading === g.name);
    return { ...g, count: s?.tours?.length ?? 0, image: s?.image ?? g.image };
  });
  // Badung's own photo is Uluwatu — use a tour photo for variety where the page has none.
  tiles[3]!.image = getTour("uluwatu-sunset-kecak-dance")?.image ?? tiles[3]!.image;
  const reviews = pickReviews(3);

  return (
    <>
      {/* 1 — Hero */}
      <section className="p3-hero p3-hero--home">
        <Photo src={PHOTO.hero} priority className="p3-hero__img" sizes="100vw" alt="Pura Ulun Danu Bratan temple on Lake Bratan at sunset" />
        <Appear className="mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-center gap-6 text-center">
          <div className="p3-ap" style={d(0.1)}>
            <Eyebrow tone="glass">Licensed Bali tour operator</Eyebrow>
          </div>
          <h1 className="p3-h1 p3-ap" style={d(0.2)}>
            Discover Your Perfect Holiday in Bali, Your Way.
          </h1>
          <p className="p3-lg p3-onphoto p3-ap max-w-[640px]" style={d(0.35)}>
            Private day tours, island packages, honeymoons, Nusa Penida trips and car hire — with an English-speaking driver who
            knows the island.
          </p>
          <div className="p3-ap flex flex-wrap justify-center gap-3" style={d(0.5)}>
            <Btn href={`${BASE}/tours`} variant="gold">
              Explore Our Tours
            </Btn>
            <Btn href={`${BASE}/contact`} variant="glass">
              Plan Your Trip
            </Btn>
          </div>
        </Appear>
        <Appear className="mx-auto mt-14 w-full max-w-[1200px]">
          <ul className="p3-ap flex flex-col flex-wrap items-center justify-center gap-[10px] min-[810px]:flex-row" style={d(0.7)}>
            {[`${tourCount} tours & packages`, `${toursIn("nusa-penida").length} Nusa Penida trips`, "English-speaking drivers", "24/7 WhatsApp support"].map((c) => (
              <li key={c}>
                <Eyebrow tone="glass">{c}</Eyebrow>
              </li>
            ))}
          </ul>
        </Appear>
      </section>

      {/* 2 — Welcome */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="Welcome to Bali Majesty" title="More Than a Tour. A Bali Holiday Made Easy." />
          </Reveal>
          <div className="p3-split p3-gap">
            <Reveal y={40}>
              <div className="relative aspect-[576/480] overflow-hidden rounded-[24px]">
                <Photo src={PHOTO.lempuyang} className="p3-fill" sizes="(min-width:1200px) 576px, (min-width:810px) 50vw, 100vw" alt="The Gates of Heaven at Lempuyang temple" />
              </div>
            </Reveal>
            <Reveal y={40} className="flex flex-col items-start gap-7">
              <p className="p3-lg p3-muted">
                Bali Majesty Tour is a licensed tour company in Bali with more than 10 years of experience in tourism. We help you from the
                moment you land at the airport until you leave the island — tour packages, adventures, activities and transport, at fair
                prices and with good service as our priority.
              </p>
              <div className="grid w-full grid-cols-1 gap-3 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3">
                <StatTile value={tourCount} label="Tours & packages" />
                <StatTile value={categories.length} label="Ways to travel" />
                <StatTile value="24/7" label="WhatsApp support" />
              </div>
              <Btn href={`${BASE}/about`}>About Us</Btn>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — Trip types (Experiences) */}
      <section className="p3-sec p3-alt">
        <div className="p3-wrap">
          <div className="flex flex-col gap-6 min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between">
            <Reveal y={40}>
              <SectionHead left eyebrow="Ways to travel" title="Make Every Day Part of the Journey." />
            </Reveal>
            <Reveal y={40} className="flex max-w-[440px] flex-col items-start gap-4">
              <p className="p3-sm p3-muted">
                From one-day temple tours to week-long packages and honeymoons for two — choose the kind of trip that suits you.
              </p>
              <Btn href={`${BASE}/tours`} variant="outline">
                View All Tours
              </Btn>
            </Reveal>
          </div>
          <div className="p3-grid3 p3-gap">
            {tripTypes.map((k, i) => {
              const c = categories.find((x) => x.key === k)!;
              return (
                <Reveal y={40} key={k}>
                  <NumberCard
                    n={i + 1}
                    image={categoryImage(k)}
                    title={c.title}
                    text={c.blurb}
                    href={`${BASE}/tours/category/${k}`}
                    cta="Discover Tours"
                    meta={`${toursIn(k).length} trips`}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 — Featured tours (Villas) */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead
              eyebrow="Our tours"
              title="Find Your Perfect Way to Explore"
              text="Every tour is planned around you: hotel pick-up, an English-speaking driver and the island's best temples, rice terraces, waterfalls and beaches."
            />
          </Reveal>
          <div className="p3-grid3 p3-gap">
            {featuredTours.slice(0, 6).map((t) => (
              <Reveal y={40} key={t.slug}>
                <TourPhotoCard tour={t} h={460} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Btn href={`${BASE}/tours`}>Explore All Tours</Btn>
          </div>
        </div>
      </section>

      {/* 5 — Difference */}
      <Difference />

      {/* 6 — Glimpse of Bali (destinations) */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap grid items-center gap-12 min-[810px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[1200px]:grid-cols-[420px_minmax(0,1fr)] min-[1200px]:gap-12">
          <Reveal y={40} className="flex flex-col items-start gap-[18px]">
            <Eyebrow>Destinations</Eyebrow>
            <h2 className="p3-h2">
              A Glimpse
              <br />
              of Bali
            </h2>
            <p className="p3-lg p3-muted">Rice terraces in Ubud, sea temples in Tabanan, the cliffs of Nusa Penida and the beaches of Badung.</p>
            <div className="flex flex-wrap gap-3">
              <Btn href={`${BASE}/destinations`}>Explore Destinations</Btn>
              <Btn href={`${BASE}/gallery`} variant="outline">
                Gallery
              </Btn>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 min-[390px]:grid-cols-2">
            {tiles.map((t) => (
              <Reveal y={40} key={t.name}>
                <GalleryTile
                  image={t.image}
                  chip={`${t.count} tours`}
                  title={t.name}
                  href={`${BASE}/destinations#${t.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="aspect-[358/300] min-h-[200px]"
                  sizes="(min-width:1200px) 358px, 50vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — Guest stories */}
      <section className="p3-sec p3-alt">
        <div className="p3-wrap">
          <Reveal y={40}>
            <SectionHead eyebrow="Guest stories" title="What Our Guests Remember" />
          </Reveal>
          <div className="p3-grid3 p3-gap">
            {reviews.map((r) => (
              <Reveal y={40} key={r.name + r.text.slice(0, 20)}>
                <StoryCard r={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 — Journal */}
      <section className="p3-sec p3-bg">
        <div className="p3-wrap">
          <div className="flex flex-col gap-6 min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between">
            <Reveal y={40}>
              <SectionHead left eyebrow="From the blog" title="Stories From the Island" />
            </Reveal>
            <Reveal y={40}>
              <Btn href={`${BASE}/blog`} variant="outline">
                Read the Blog
              </Btn>
            </Reveal>
          </div>
          <div className="p3-grid3 mt-12">
            {posts.slice(0, 3).map((p) => (
              <Reveal y={40} key={p.slug}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — FAQ */}
      <FaqSection items={homeFaq} />

      {/* 10 — Location */}
      <Location alt={false} />

      {/* 11 — CTA */}
      <CtaBanner eyebrow="Final call" />
    </>
  );
}
