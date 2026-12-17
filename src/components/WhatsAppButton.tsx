import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./ui/icons";

/** Floating Call and WhatsApp buttons. */
export function WhatsAppButton() {
  return (
    <>
      {/* Floating Call + WhatsApp, on every screen size */}
      <div className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2.5 lg:right-6 lg:bottom-6 lg:gap-3">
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
    </>
  );
}
