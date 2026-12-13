import type { ReactNode } from "react";
import { ExpandableText } from "./ExpandableText";
import { GuideCarousel } from "./GuideCarousel";
import { SectionHeading } from "./ui/SectionHeading";

type Block = { id: string; title: string; body: ReactNode };

const link = "font-medium text-navy-900 underline decoration-navy-900/25 underline-offset-4 hover:decoration-navy-900";

const blocks: Block[] = [
  {
    id: "guide-tour-packages",
    title: "Kashmir Tour Packages: what to expect",
    body: (
      <>
        <p>
          A Kashmir tour package usually combines accommodation, a private vehicle with driver, airport transfers and
          sightseeing in Srinagar, Gulmarg, Pahalgam and Sonamarg. The best Kashmir trip packages are not rigid: they adapt to
          the season, your pace and the kind of experience you want, whether that is a relaxed family holiday or a snow-filled
          winter adventure.
        </p>
        <p>
          Before you book, check what is included (meals, entry fees, the Gulmarg Gondola, local taxis in Pahalgam and
          Sonamarg) so you can compare quotes fairly. Our <a href="#packages" className={link}>Kashmir tour packages</a> come
          with an itemised breakdown for exactly this reason.
        </p>
      </>
    ),
  },
  {
    id: "guide-holiday-packages",
    title: "Choosing the right Kashmir Holiday Package",
    body: (
      <p>
        Families usually prefer five to six nights with easy drives and comfortable hotels; couples often want fewer moves and a
        houseboat night; adventure travellers may add Gurez Valley or a trek near Sonamarg. Start with who is travelling and how
        many days you have, then choose the places. A good Kashmir holiday package balances travel time with time to actually
        enjoy each destination.
      </p>
    ),
  },
  {
    id: "guide-trip-cost",
    title: "Kashmir trip cost: what affects the price",
    body: (
      <>
        <p>The total Kashmir trip cost depends on a handful of factors:</p>
        <ul>
          <li><strong>Season:</strong> April–June and the Christmas–New Year period are peak; late autumn and early spring are usually better value.</li>
          <li><strong>Hotel category:</strong> budget, deluxe, premium or luxury, and whether you include a houseboat stay.</li>
          <li><strong>Vehicle:</strong> sedan, SUV or tempo traveller, based on group size and comfort.</li>
          <li><strong>Duration and route:</strong> more nights and offbeat destinations add to fuel and stay costs.</li>
        </ul>
        <p>
          Booking a few weeks ahead for peak months gives you better hotel choice. For an accurate figure,{" "}
          <a href="#contact" className={link}>request a free quote</a> with your dates and group size.
        </p>
      </>
    ),
  },
  {
    id: "guide-best-places",
    title: "Best places to visit in Kashmir",
    body: (
      <p>
        Srinagar is the cultural heart, with Dal Lake, the Mughal Gardens and
        the old city. Gulmarg is known for its gondola and winter skiing.{" "}
        Pahalgam offers river valleys such as Betaab and Aru, while{" "}
        Sonamarg leads to Thajiwas Glacier. For quieter landscapes, consider{" "}
        Doodhpathri and the remote{" "}
        Gurez Valley.
      </p>
    ),
  },
  {
    id: "guide-honeymoon",
    title: "Kashmir Honeymoon Packages",
    body: (
      <p>
        Kashmir is one of India&apos;s most popular honeymoon destinations, and for good reason: a sunset shikara ride on Dal
        Lake, a night on a decorated houseboat and quiet mornings in the meadows of Gulmarg and Pahalgam. A well-planned{" "}
        <a href="#kashmir-honeymoon-packages" className={link}>Kashmir honeymoon package</a> keeps transfers short, chooses rooms with
        views and leaves space for unplanned time together.
      </p>
    ),
  },
  {
    id: "guide-hotels-houseboats",
    title: "Kashmir hotels and houseboats",
    body: (
      <p>
        In Srinagar you can choose between city or lake-view hotels and traditional houseboats on Dal or Nigeen Lake. Many
        travellers spend one or two nights on a houseboat and the rest in hotels. In Gulmarg, staying close to the gondola saves
        time; in Pahalgam, riverside properties along the Lidder are the most scenic. Explore our{" "}
        <a href="#hotels" className={link}>hotels in Kashmir</a>, or{" "}
        <a href="#contact" className={link}>ask us about luxury houseboats in Kashmir</a>.
      </p>
    ),
  },
  {
    id: "guide-best-time",
    title: "Best time to visit Kashmir",
    body: (
      <ul>
        <li><strong>Spring (March–May):</strong> blossoms, the Tulip Garden in Srinagar and pleasant days.</li>
        <li><strong>Summer (June–August):</strong> green meadows and comfortable weather, ideal for families.</li>
        <li><strong>Autumn (September–November):</strong> golden chinar trees, clear skies and fewer crowds.</li>
        <li><strong>Winter (December–February):</strong> snow in Gulmarg and Sonamarg, with skiing and winter landscapes.</li>
      </ul>
    ),
  },
  {
    id: "guide-itinerary",
    title: "A sample Kashmir travel itinerary",
    body: (
      <>
        <p>A balanced six-day Kashmir travel itinerary for first-time visitors could look like this:</p>
        <ol>
          <li><strong>Day 1:</strong> Arrive in Srinagar, evening shikara ride and houseboat stay.</li>
          <li><strong>Day 2:</strong> Srinagar sightseeing: Mughal Gardens and the old city.</li>
          <li><strong>Day 3:</strong> Day trip to Sonamarg and Thajiwas.</li>
          <li><strong>Day 4:</strong> Gulmarg: gondola ride and meadows.</li>
          <li><strong>Day 5:</strong> Pahalgam via saffron fields; Betaab and Aru valleys.</li>
          <li><strong>Day 6:</strong> Return to Srinagar for departure.</li>
        </ol>
        <p>
          Every itinerary can be shortened, extended or reordered.{" "}
          <a href="#contact" className={link}>Tell us your plans</a> and we will tailor it.
        </p>
      </>
    ),
  },
];

export function SEOContent() {
  return (
    <section id="kashmir-travel-guide" aria-labelledby="guide-title" className="bg-white py-12 md:py-16">
      <div className="container-page">
        <SectionHeading
          id="guide-title"
          index="07"
          eyebrow="Kashmir Travel Guide"
          title="Everything You Need to Know Before Planning Your Kashmir Trip"
          description="Practical advice from our local team to help you plan a better Kashmir holiday."
        />

        <div className="mt-9 lg:mt-10">
          <GuideCarousel label="Kashmir travel guide topics">
            {blocks.map((b, i) => (
              <article
                key={b.id}
                id={b.id}
                aria-labelledby={`${b.id}-title`}
                className="flex scroll-mt-28 flex-col rounded-2xl bg-ivory p-6 ring-1 ring-navy-900/[0.06] transition-shadow duration-500 hover:shadow-[0_22px_44px_-26px_rgba(11,31,58,0.3)] sm:p-7"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-white font-display text-sm font-bold text-brand-600 shadow-sm ring-1 ring-navy-900/[0.06] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 id={`${b.id}-title`} className="mt-4 text-[1.12rem] leading-snug font-bold text-navy-900">
                  {b.title}
                </h3>
                <ExpandableText className="mt-3 space-y-3 text-[0.9rem] leading-relaxed text-slate-ink [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_strong]:font-semibold [&_strong]:text-charcoal [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                  {b.body}
                </ExpandableText>
              </article>
            ))}
          </GuideCarousel>
        </div>
      </div>
    </section>
  );
}
