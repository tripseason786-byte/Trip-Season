import { MessageCircleQuestion, Phone } from "lucide-react";
import { faqs } from "@/data/faqs";
import { site, whatsappLink } from "@/data/site";
import { FaqAccordion } from "./FaqAccordion";
import { WhatsAppIcon } from "./ui/icons";
import { SectionHeading } from "./ui/SectionHeading";

/*
 * Note on structured data: since 2023 Google shows FAQ rich results only for
 * well-known government and health websites, so FAQPage schema is deliberately
 * NOT added here. The questions are still fully crawlable as page content.
 */
export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory py-12 md:py-16">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-title"
              index="06"
              eyebrow="FAQ"
              title="Frequently Asked Questions About Kashmir Tour Packages"
              description="Quick answers to what travellers ask us most."
            />
            <div className="mt-8 rounded-2xl bg-navy-900 p-6 text-white">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                <MessageCircleQuestion size={22} strokeWidth={1.7} aria-hidden />
              </span>
              <p className="mt-4 font-display text-lg font-bold">Have a different question?</p>
              <p className="mt-1 text-sm leading-relaxed text-white/70">A local trip planner will answer on WhatsApp or over the phone.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={whatsappLink("Hello Trip Season, I have a question about Kashmir tour packages.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-95"
                >
                  <WhatsAppIcon size={16} /> Ask on WhatsApp
                </a>
                <a
                  href={`tel:${site.phone.e164}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone size={15} aria-hidden /> Call us
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
