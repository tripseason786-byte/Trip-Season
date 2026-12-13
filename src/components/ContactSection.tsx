import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { reviewCountLabel, site, whatsappLink } from "@/data/site";
import { EnquiryForm } from "./EnquiryForm";
import { GoogleIcon, StarRow, WhatsAppIcon } from "./ui/icons";
import { Reveal } from "./ui/Motion";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate scroll-mt-16 overflow-hidden bg-navy-950 py-12 text-white md:py-16">
      <Image
        src="/images/contact-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="-z-20 object-cover opacity-30"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/70" />

      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-sky-300 uppercase">
            <span className="tabular-nums">05</span>
            <span aria-hidden className="h-px w-8 bg-sky-300/60" />
            Contact &amp; Enquiry
          </p>
          <h2 id="contact-title" className="mt-4 text-3xl leading-[1.12] font-bold text-balance md:text-[2.6rem]">
            Start Planning Your Kashmir Trip Today
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
            Share a few details and get a customised Kashmir itinerary with a clear, no-obligation quote. Prefer to talk? Reach
            us directly.
          </p>

          <ul className="mt-10 space-y-3">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-whatsapp/60 hover:bg-white/10">
                <span className="flex size-11 items-center justify-center rounded-xl bg-whatsapp text-white"><WhatsAppIcon size={22} /></span>
                <span className="flex-1 leading-tight">
                  <span className="block text-xs text-white/60">Chat on WhatsApp</span>
                  <span className="font-semibold">{site.phone.display}</span>
                </span>
                <ArrowUpRight size={18} className="text-white/40 transition-colors group-hover:text-white" aria-hidden />
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.e164}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/30 hover:bg-white/10">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white text-navy-900"><Phone size={20} aria-hidden /></span>
                <span className="flex-1 leading-tight">
                  <span className="block text-xs text-white/60">Call us</span>
                  <span className="font-semibold">{site.phone.display}</span>
                </span>
                <ArrowUpRight size={18} className="text-white/40 transition-colors group-hover:text-white" aria-hidden />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/30 hover:bg-white/10">
                <span className="flex size-11 items-center justify-center rounded-xl bg-white text-navy-900"><Mail size={20} aria-hidden /></span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block text-xs text-white/60">Email us</span>
                  <span className="block truncate font-semibold">{site.email}</span>
                </span>
                <ArrowUpRight size={18} className="text-white/40 transition-colors group-hover:text-white" aria-hidden />
              </a>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-start sm:justify-between lg:flex-col xl:flex-row">
            <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-sm text-white/75 hover:text-white">
              <MapPin size={18} className="mt-0.5 shrink-0 text-sky-300" aria-hidden />
              <span>
                <span className="block font-semibold text-white">Trip Season office</span>
                {site.address.full}
              </span>
            </a>
            <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex shrink-0 items-center gap-2.5 text-sm">
              <GoogleIcon size={18} />
              <span className="font-semibold">{site.googleRating.rating.toFixed(1)}</span>
              <StarRow rating={site.googleRating.rating} />
              <span className="text-white/60">({reviewCountLabel()})</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-2xl bg-white p-5 text-charcoal shadow-[0_40px_100px_-40px_rgba(0,0,0,0.6)] sm:p-7">
            <h3 className="font-display text-xl font-bold text-navy-900">Send us your trip details</h3>
            <p className="mt-1 mb-4 text-[0.82rem] text-slate-ink">Fields marked * are required. It takes less than a minute.</p>
            <EnquiryForm variant="full" source="Contact section" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
