import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import { WhatsAppIcon } from "./ui/icons";

/** Floating WhatsApp button (desktop & tablet) and a sticky action bar on mobile. */
export function WhatsAppButton() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Trip Season on WhatsApp"
        className="group fixed right-6 bottom-6 z-40 hidden items-center gap-0 rounded-full bg-whatsapp p-3.5 text-white shadow-[0_12px_32px_-10px_rgba(31,168,85,0.7)] transition-all duration-500 ease-out-soft hover:gap-2.5 hover:pr-5 lg:flex"
      >
        <WhatsAppIcon size={28} />
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-500 ease-out-soft group-hover:max-w-40">
          Chat with us
        </span>
      </a>

      <MobileEnquiryBar />
    </>
  );
}

function MobileEnquiryBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-15px_rgba(11,31,58,0.3)] backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-[auto_auto_1fr] gap-2">
        <a href={`tel:${site.phone.e164}`} aria-label="Call Trip Season" className="flex size-12 items-center justify-center rounded-full border border-navy-900/15 text-navy-900">
          <Phone size={20} aria-hidden />
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Trip Season on WhatsApp"
          className="flex size-12 items-center justify-center rounded-full bg-whatsapp text-white"
        >
          <WhatsAppIcon size={24} />
        </a>
        <EnquireLink className="flex h-12 items-center justify-center rounded-full bg-navy-900 px-4 font-semibold text-white">
          Get Free Quote
        </EnquireLink>
      </div>
    </div>
  );
}
