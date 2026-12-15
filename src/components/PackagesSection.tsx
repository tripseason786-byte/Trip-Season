import Image from "next/image";
import { ArrowUpRight, BedDouble, CarFront, Clock, Mail, MapPin, Mountain, Phone, UtensilsCrossed } from "lucide-react";
import { packages } from "@/data/packages";
import { site, whatsappLink } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import { WhatsAppIcon } from "./ui/icons";
import { Reveal } from "./ui/Motion";
import { SectionHeading } from "./ui/SectionHeading";

/** What every package includes. Edit here if a package differs. */
const inclusions = [
  { label: "Hotel", Icon: BedDouble },
  { label: "Transport", Icon: CarFront },
  { label: "Meals", Icon: UtensilsCrossed },
  { label: "Sightseeing", Icon: Mountain },
];

const actionBtn =
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-1 text-[0.8rem] leading-tight font-semibold text-white transition-[background-color,filter] duration-300";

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
                <div data-enquire={p.title} className="relative aspect-[16/11] cursor-pointer overflow-hidden rounded-xl bg-sand">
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
                    <ul aria-label="Included in this package" className="mb-4 grid grid-cols-4 gap-2">
                      {inclusions.map(({ label, Icon }) => (
                        <li
                          key={label}
                          className="flex flex-col items-center gap-1.5 rounded-xl bg-brand-50/60 px-1 py-2.5 ring-1 ring-brand-500/15"
                        >
                          <span className="flex size-8 items-center justify-center rounded-lg bg-navy-900 text-brand-500">
                            <Icon size={16} strokeWidth={2} aria-hidden />
                          </span>
                          <span className="text-[0.7rem] leading-none font-semibold text-navy-900">{label}</span>
                        </li>
                      ))}
                    </ul>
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
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <a
                        href={`tel:${site.phone.e164}`}
                        aria-label={`Call Trip Season about ${p.title}`}
                        className={`${actionBtn} bg-navy-900 hover:bg-navy-800`}
                      >
                        <Phone size={16} aria-hidden /> Call
                      </a>
                      <a
                        href={whatsappLink(
                          `Hello Trip Season, I'm interested in the ${p.title} (${p.duration}${p.startingPrice ? `, from ${inr.format(p.startingPrice)} per person` : ""}). Please share the details.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${p.title} on WhatsApp`}
                        className={`${actionBtn} bg-whatsapp hover:brightness-95`}
                      >
                        <WhatsAppIcon size={16} /> WhatsApp
                      </a>
                      <EnquireLink
                        packageName={p.title}
                        note="Asked for pricing"
                        ariaLabel={`Get pricing for ${p.title}`}
                        className={`${actionBtn} bg-brand-600 hover:bg-brand-700`}
                      >
                        <Mail size={16} aria-hidden /> Get Pricing
                      </EnquireLink>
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
