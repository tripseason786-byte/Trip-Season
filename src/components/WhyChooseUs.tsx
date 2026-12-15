import Image from "next/image";
import { ArrowRight, BedDouble, Compass, Headset, MapPinned, ReceiptText, UserRoundCheck } from "lucide-react";
import { reviewCountLabel, site } from "@/data/site";
import { StarRow } from "./ui/icons";
import { Reveal } from "./ui/Motion";
import { SectionHeading } from "./ui/SectionHeading";

const benefits = [
  {
    icon: Compass,
    title: "Customized Kashmir Tour Packages",
    text: "No fixed templates. Every itinerary is shaped around your dates, interests, group and budget.",
  },
  {
    icon: BedDouble,
    title: "Comfortable Hotel & Houseboat Bookings",
    text: "Hand-picked hotels and Dal Lake houseboats in the right locations, matched to your comfort level.",
  },
  {
    icon: MapPinned,
    title: "Local Travel Assistance",
    text: "We live and work in Kashmir, so you get on-the-ground knowledge of roads, weather and the best times to visit each place.",
  },
  {
    icon: ReceiptText,
    title: "Transparent Package Pricing",
    text: "Clear, itemised quotes that tell you exactly what is included and what is not, with no surprises later.",
  },
  {
    icon: UserRoundCheck,
    title: "Personalized Travel Planning",
    text: "One point of contact who understands your trip, from the first enquiry to your drop-off at the airport.",
  },
  {
    icon: Headset,
    title: "Dedicated Customer Support",
    text: "Reach us by phone or WhatsApp before and during your trip whenever you need help or want to change plans.",
  },
];

export function WhyChooseUs() {
  const { rating } = site.googleRating;

  return (
    <section id="why-us" aria-labelledby="why-title" className="bg-ivory py-12 md:py-16">
      <div className="container-page grid gap-5 lg:grid-cols-12">
        {/* Photo panel with the heading and verifiable facts */}
        <Reveal className="lg:col-span-5">
          <div data-enquire="" className="relative isolate flex h-full min-h-[30rem] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl p-7 text-white md:p-9">
            <Image
              src="/images/hero-kashmir-valley.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              quality={75}
              className="-z-10 object-cover"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/10" />

            <SectionHeading
              id="why-title"
              index="03"
              tone="dark"
              eyebrow="Why Trip Season"
              title="Your Trusted Partner for Exploring Kashmir"
              description="A Kashmir-based travel company, not a distant booking portal. That local presence shapes everything we plan."
            />

            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
              <div>
                <dt className="sr-only">Google rating</dt>
                <dd className="flex items-center gap-2 font-display text-2xl font-extrabold">
                  {rating.toFixed(1)} <StarRow rating={rating} size={14} />
                </dd>
                <dd className="mt-0.5 text-[0.8rem] text-white/70">{reviewCountLabel()} Google reviews</dd>
              </div>
              <div>
                <dt className="sr-only">Office</dt>
                <dd className="font-display text-2xl font-extrabold">Local team</dd>
                <dd className="mt-0.5 text-[0.8rem] text-white/70">Based in Sopore, J&amp;K</dd>
              </div>
            </dl>

            <a
              href="#contact"
              className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100"
            >
              Plan My Trip
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </Reveal>

        {/* Benefits */}
        <ul className="scrollbar-none -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:col-span-7">
          {benefits.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 0.08} className="w-[80%] shrink-0 snap-start sm:w-auto">
              <article className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-navy-900/[0.06] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_44px_-24px_rgba(11,31,58,0.3)]">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                    <Icon size={21} strokeWidth={1.7} aria-hidden />
                  </span>
                  <h3 className="text-[1.02rem] leading-snug font-bold text-navy-900">{title}</h3>
                </div>
                <p className="mt-3.5 text-[0.9rem] leading-relaxed text-slate-ink">{text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
