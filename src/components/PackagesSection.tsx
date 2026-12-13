import Image from "next/image";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { packages } from "@/data/packages";
import { whatsappLink } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import { WhatsAppIcon } from "./ui/icons";
import { Reveal } from "./ui/Motion";
import { SectionHeading } from "./ui/SectionHeading";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function PackagesSection() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-ivory py-12 md:py-16">
      <div className="container-page">
        <SectionHeading
          id="packages-title"
          index="01"
          eyebrow="Kashmir Tour Packages"
          title="Explore Our Kashmir Tour Packages"
          action={
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-navy-900/25 underline-offset-6 transition-colors hover:decoration-navy-900">
              Need a custom itinerary? <ArrowUpRight size={16} aria-hidden />
            </a>
          }
        />

        <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08}>
              <article
                id={p.slug}
                aria-labelledby={`${p.slug}-title`}
                className="group flex h-full scroll-mt-28 flex-col rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(11,31,58,0.04),0_14px_36px_-20px_rgba(11,31,58,0.22)] ring-1 ring-navy-900/[0.06] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(11,31,58,0.05),0_28px_56px_-24px_rgba(11,31,58,0.32)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-sand">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    quality={75}
                    className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.05]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[0.66rem] font-bold tracking-[0.14em] text-navy-900 uppercase shadow-sm">
                    {p.label}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/55 px-3 py-1 text-[0.75rem] font-medium text-white backdrop-blur-md">
                    <Clock size={13} aria-hidden /> {p.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
                  <h3 id={`${p.slug}-title`} className="text-[1.15rem] leading-snug font-bold text-navy-900">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] text-slate-ink">
                    <MapPin size={13} className="shrink-0 text-brand-600" aria-hidden />
                    <span className="truncate">{p.places.join(" · ")}</span>
                  </p>
                  <p className="mt-3 line-clamp-2 flex-1 text-[0.9rem] leading-relaxed text-slate-ink">{p.description}</p>

                  <div className="mt-5 border-t border-navy-900/[0.07] pt-4">
                    <p className="flex items-baseline justify-between gap-3 leading-tight">
                      <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-slate-ink/70 uppercase">Starting from</span>
                      <span className="font-display text-[1.05rem] font-bold text-navy-900">
                        {p.startingPrice ? (
                          <>
                            {inr.format(p.startingPrice)}
                            <span className="text-xs font-medium text-slate-ink"> /person</span>
                          </>
                        ) : (
                          "Price on request"
                        )}
                      </span>
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <EnquireLink
                        packageName={p.title}
                        ariaLabel={`Enquire now about ${p.title}`}
                        className="group/btn inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-brand-600 text-[0.85rem] font-semibold text-white transition-colors duration-300 hover:bg-brand-700"
                      >
                        Enquire Now
                        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden />
                      </EnquireLink>
                      <a
                        href={whatsappLink(
                          `Hello Trip Season, I'm interested in the ${p.title} (${p.duration}${p.startingPrice ? `, from ${inr.format(p.startingPrice)} per person` : ""}). Please share the details.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${p.title} on WhatsApp`}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-whatsapp/10 text-[0.85rem] font-semibold text-[#128c4a] ring-1 ring-whatsapp/30 transition-colors duration-300 hover:bg-whatsapp hover:text-white"
                      >
                        <WhatsAppIcon size={16} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
