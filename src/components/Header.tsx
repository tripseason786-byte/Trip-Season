"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, site, whatsappLink } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import { Logo } from "./ui/Logo";
import { WhatsAppIcon } from "./ui/icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        solid
          ? "border-b border-navy-900/8 bg-white/95 shadow-[0_6px_30px_-18px_rgba(11,31,58,0.35)] backdrop-blur-md"
          : "border-b border-white/10 bg-gradient-to-b from-navy-950/55 to-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy-900">
        Skip to content
      </a>
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <a href="#top" aria-label="Trip Season, back to top" className="shrink-0">
          <Logo tone={solid ? "dark" : "light"} />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded px-3 py-2 text-[0.92rem] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    solid ? "text-charcoal hover:text-navy-900 after:bg-navy-900" : "text-white/90 hover:text-white after:bg-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phone.e164}`}
            className={`hidden items-center gap-2 px-2 text-sm font-semibold xl:inline-flex ${solid ? "text-navy-900" : "text-white"}`}
          >
            <Phone size={16} aria-hidden /> {site.phone.display}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors sm:inline-flex ${
              solid ? "border-navy-900/15 text-navy-900 hover:bg-navy-900/5" : "border-white/30 text-white hover:bg-white/10"
            }`}
          >
            <WhatsAppIcon size={17} className="text-whatsapp" /> WhatsApp
          </a>
          <EnquireLink className="hidden rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 md:inline-flex">
            Get Free Quote
          </EnquireLink>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex size-11 items-center justify-center rounded-md lg:hidden ${solid ? "text-navy-900" : "text-white"}`}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy-900/8 bg-white lg:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-navy-900/6 py-3.5 font-display text-lg font-semibold text-navy-900"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-4 grid grid-cols-2 gap-3 pb-3">
                <a href={`tel:${site.phone.e164}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/15 py-3 font-semibold text-navy-900">
                  <Phone size={17} aria-hidden /> Call
                </a>
                <EnquireLink onClick={() => setOpen(false)} className="inline-flex items-center justify-center rounded-full bg-brand-600 py-3 font-semibold text-white">
                  Get Free Quote
                </EnquireLink>
              </li>
            </ul>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
