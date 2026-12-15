import { FileText, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import { WhatsAppIcon } from "./ui/icons";

/** Floating WhatsApp button (desktop & tablet) and a sticky action bar on mobile. */
export function WhatsAppButton() {
  return (
    <>
      {/* Floating Call + WhatsApp. On phones it sits just above the bottom action bar. */}
      <div className="fixed right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2.5 lg:right-6 lg:bottom-6 lg:gap-3">
      <a
        href={`tel:${site.phone.e164}`}
        aria-label={`Call Trip Season on ${site.phone.display}`}
        className="group flex items-center gap-0 rounded-full bg-brand-600 p-3 text-white lg:p-3.5 shadow-[0_12px_32px_-10px_rgba(200,75,24,0.7)] transition-all duration-500 ease-out-soft hover:gap-2.5 hover:bg-brand-700 hover:pr-5"
      >
        <Phone size={24} aria-hidden />
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-500 ease-out-soft group-hover:max-w-40">
          {site.phone.display}
        </span>
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Trip Season on WhatsApp"
        className="group flex items-center gap-0 rounded-full bg-whatsapp p-3 text-white lg:p-3.5 shadow-[0_12px_32px_-10px_rgba(31,168,85,0.7)] transition-all duration-500 ease-out-soft hover:gap-2.5 hover:pr-5"
      >
        <WhatsAppIcon size={26} />
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-500 ease-out-soft group-hover:max-w-40">
          Chat with us
        </span>
      </a>
      </div>

      <MobileEnquiryBar />
    </>
  );
}

function MobileEnquiryBar() {
  const btn = "flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.72rem] font-semibold leading-none text-white";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-navy-950 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-12px_rgba(7,20,38,0.55)] lg:hidden">
      <nav aria-label="Contact Trip Season" className="mx-auto grid max-w-xl grid-cols-[1fr_1fr_1.35fr] gap-2">
        <a href={`tel:${site.phone.e164}`} className={`${btn} bg-white/10 ring-1 ring-white/15`}>
          <Phone size={18} aria-hidden /> Call Now
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn} bg-whatsapp`}>
          <WhatsAppIcon size={19} /> WhatsApp
        </a>
        <EnquireLink className={`${btn} bg-brand-600 text-[0.8rem]`}>
          <FileText size={18} aria-hidden /> Get Free Quote
        </EnquireLink>
      </nav>
    </div>
  );
}
