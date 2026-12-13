import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { hotels } from "@/data/stays";
import { EnquireLink } from "./EnquireLink";
import { Reveal } from "./ui/Motion";
import { SectionHeading } from "./ui/SectionHeading";

export function HotelsSection() {
  return (
    <section id="hotels" aria-labelledby="hotels-title" className="bg-white py-12 md:py-16">
      <div className="container-page">
        <SectionHeading
          id="hotels-title"
          index="02"
          eyebrow="Hotels in Kashmir"
          title="Discover Comfortable Hotels in Kashmir"
          description="Hotels matched to your budget, from value stays to premium resorts. Need only a room? We book that too."
        />
      </div>

      <ul className="container-page scrollbar-none mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:mt-10 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
        {hotels.map((h, i) => (
          <Reveal as="li" key={h.slug} delay={i * 0.08} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
            <article
              aria-labelledby={`${h.slug}-title`}
              className="group relative isolate flex aspect-[3/4] h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-900 shadow-[0_18px_40px_-22px_rgba(11,31,58,0.45)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-24px_rgba(11,31,58,0.55)]"
            >
              <Image
                src={h.image.src}
                alt={h.image.alt}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 44vw, 78vw"
                quality={75}
                className="-z-10 object-cover transition-transform duration-[1.4s] ease-out-soft group-hover:scale-[1.07]"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-navy-950/10" />

              <div className="flex items-start justify-between p-4">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[0.66rem] font-semibold tracking-[0.14em] text-white uppercase ring-1 ring-white/25 backdrop-blur-md">
                  {h.category}
                </span>
                <span aria-hidden className="font-display text-sm font-bold text-white/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="p-5">
                <p className="flex items-center gap-1.5 text-[0.78rem] font-medium text-white/75">
                  <MapPin size={13} className="shrink-0 text-sky-300" aria-hidden />
                  <span className="truncate">{h.location}</span>
                </p>
                <h3 id={`${h.slug}-title`} className="mt-1.5 text-[1.3rem] leading-snug font-bold text-white">
                  {h.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[0.85rem] leading-relaxed text-white/75">{h.description}</p>

                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
                  <EnquireLink
                    packageName="Hotel Booking Only"
                    note={`I'm looking for a hotel in ${h.title.replace("Hotels in ", "")} (${h.category}).`}
                    ariaLabel={`Enquire now about ${h.title}`}
                    className="text-sm font-semibold text-white after:absolute after:inset-0 after:content-['']"
                  >
                    Enquire Now
                  </EnquireLink>
                  <span
                    aria-hidden
                    className="flex size-9 items-center justify-center rounded-full bg-white text-navy-900 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white"
                  >
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
