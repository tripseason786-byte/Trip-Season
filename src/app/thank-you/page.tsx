import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CircleCheck, Clock, Phone } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thank you for your enquiry. The Trip Season team will contact you shortly with your Kashmir itinerary and quote.",
  // A post-submit page: keep it out of search results.
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <>
      <header className="border-b border-navy-900/8 bg-white">
        <div className="container-page flex h-18 items-center justify-between">
          <Link href="/" aria-label="Trip Season home"><Logo /></Link>
          <a href={`tel:${site.phone.e164}`} className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
            <Phone size={16} aria-hidden /> <span className="hidden sm:inline">{site.phone.display}</span>
          </a>
        </div>
      </header>

      <main id="main" className="bg-ivory py-14 md:py-24">
        <div className="container-page max-w-2xl">
          <div className="rounded-3xl bg-white p-7 text-center shadow-[0_30px_80px_-40px_rgba(11,31,58,0.45)] sm:p-12">
            <span className="mx-auto flex size-18 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <CircleCheck size={40} strokeWidth={1.8} aria-hidden />
            </span>
            <h1 className="mt-6 font-display text-3xl font-extrabold text-navy-900 md:text-4xl">Thank you!</h1>
            <p className="mx-auto mt-3 max-w-md text-[1.02rem] leading-relaxed text-slate-ink">
              We have received your enquiry. Our Kashmir travel team will call you shortly with your itinerary and quote.
            </p>

            <p className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2 text-sm font-medium text-navy-900">
              <Clock size={15} className="text-brand-600" aria-hidden /> Need it faster? Message us on WhatsApp.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink("Hello Trip Season, I just sent an enquiry on your website. Please share the details.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white hover:brightness-95"
              >
                <WhatsAppIcon size={19} /> Chat on WhatsApp
              </a>
              <a
                href={`tel:${site.phone.e164}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 font-semibold text-white hover:bg-brand-700"
              >
                <Phone size={17} aria-hidden /> Call {site.phone.display}
              </a>
            </div>

            <Link href="/" className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline">
              <ArrowLeft size={15} aria-hidden /> Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
