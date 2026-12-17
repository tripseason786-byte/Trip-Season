import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { packages } from "@/data/packages";
import { navLinks, site, whatsappLink } from "@/data/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./ui/icons";
import { Logo } from "./ui/Logo";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const socials = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "youtube", label: "YouTube", Icon: YouTubeIcon },
] as const;

const heading = "mb-5 text-[0.72rem] font-semibold tracking-[0.2em] text-white/50 uppercase";
const linkCls = "text-[0.92rem] text-white/75 transition-colors hover:text-white";

export function Footer({ base = "" }: { base?: string }) {
  const activeSocials = socials.filter((s) => site.social[s.key]);

  return (
    <footer className="bg-navy-950 pb-20 text-white lg:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo tone="light" size="lg" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/70">{site.description}</p>
          <div className="mt-6 flex items-center gap-2.5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Trip Season on WhatsApp"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-whatsapp"
            >
              <WhatsAppIcon size={19} />
            </a>
            {activeSocials.map(({ key, label, Icon }) => (
              <a
                key={key}
                href={site.social[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Trip Season on ${label}`}
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-navy-900"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Kashmir tour packages" className="lg:col-span-4">
          <p className={heading}>Kashmir Tour Packages</p>
          <ul className="space-y-2.5">
            {packages.map((p) => (
              <li key={p.slug}>
                <a href={`${base}#${p.slug}`} className={linkCls}>{p.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links" className="lg:hidden">
          <p className={heading}>Quick Links</p>
          <ul className="space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}><a href={`${base}${l.href}`} className={linkCls}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <nav aria-label="Quick links" className="mb-10 hidden lg:block">
            <p className={heading}>Quick Links</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}><a href={`${base}${l.href}`} className={linkCls}>{l.label}</a></li>
              ))}
              <li><a href={`${base}#contact`} className={linkCls}>Contact</a></li>
            </ul>
          </nav>
          <p className={heading}>Contact</p>
          <address className="space-y-3.5 not-italic">
            <a href={`tel:${site.phone.e164}`} className={`flex items-center gap-3 ${linkCls}`}>
              <Phone size={16} className="shrink-0 text-sky-300" aria-hidden /> {site.phone.display}
            </a>
            <a href={`mailto:${site.email}`} className={`flex items-center gap-3 break-all ${linkCls}`}>
              <Mail size={16} className="shrink-0 text-sky-300" aria-hidden /> {site.email}
            </a>
            <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${linkCls}`}>
              <MapPin size={16} className="mt-1 shrink-0 text-sky-300" aria-hidden /> {site.address.full}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-[0.82rem] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {site.legalName}. All rights reserved.
          </p>
          <p className="text-[0.95rem] text-white/70">
            Created by{" "}
            <a href="https://deenxconsultancy.com/" target="_blank" rel="noopener" className="text-base font-bold text-white underline-offset-4 transition-colors hover:text-white hover:underline">
              deenxconsultancy.com
            </a>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/photo-credits" className="hover:text-white">Photo Credits</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
