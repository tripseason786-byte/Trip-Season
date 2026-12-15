"use client";

import Image from "next/image";
import { Logo } from "./ui/Logo";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Loader2, Phone, ShieldCheck, Sparkles, X } from "lucide-react";
import { packagePreferences } from "@/data/packages";
import { reviewCountLabel, site, whatsappLink } from "@/data/site";
import { sendEnquiry } from "@/lib/sendEnquiry";
import { GoogleIcon, StarRow, WhatsAppIcon } from "./ui/icons";

/** Fired by EnquireLink buttons anywhere on the page to open the popup. */
export const OPEN_ENQUIRY_EVENT = "tripseason:open-enquiry";
export type OpenEnquiryDetail = { packageName?: string; note?: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const MIN_TRAVELLERS = 1;
const MAX_TRAVELLERS = 50;

/**
 * Premium quick-enquiry popup: name, phone and number of travellers only.
 * Built on the native <dialog> element (focus trap, Esc to close, backdrop).
 * Sending emails the enquiry to the team (via /api/enquiry); WhatsApp is offered as a fallback.
 */
export function EnquiryModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const [context, setContext] = useState<OpenEnquiryDetail>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travellers, setTravellers] = useState(2);
  const [pkg, setPkg] = useState("");
  const [date, setDate] = useState("");
  /** Earliest pickable travel date; set when the popup opens (the page itself is prerendered). */
  const [today, setToday] = useState<string>();
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenEnquiryDetail>).detail ?? {};
      setContext(detail);
      setPkg(detail.packageName ?? "");
      const now = new Date();
      setToday(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`);
      setStatus("idle");
      setErrors({});
      dialog.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    // Any photo marked with data-enquire opens the popup when clicked (but not the
    // links, buttons or form fields placed on top of it). Its value pre-fills the package.
    const onPhotoClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const photo = target?.closest<HTMLElement>("[data-enquire]");
      if (!photo || target?.closest("a, button, input, textarea, select, label, dialog")) return;
      const packageName = photo.dataset.enquire || undefined;
      window.dispatchEvent(new CustomEvent<OpenEnquiryDetail>(OPEN_ENQUIRY_EVENT, { detail: { packageName } }));
    };
    window.addEventListener(OPEN_ENQUIRY_EVENT, onOpen);
    document.addEventListener("click", onPhotoClick);
    return () => {
      window.removeEventListener(OPEN_ENQUIRY_EVENT, onOpen);
      document.removeEventListener("click", onPhotoClick);
    };
  }, []);

  const close = () => dialog.current?.close();
  const onClosed = () => {
    document.documentElement.style.overflow = "";
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) next.phone = "Please enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    const ok = await sendEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      travellers: String(travellers),
      packageName: pkg || undefined,
      date: date || undefined,
      message: context.note,
      source: "Quick enquiry popup",
      website: honeypot,
    });
    if (ok) window.dataLayer?.push({ event: "generate_lead", form_location: "Quick enquiry popup", package: pkg || "not set" });
    // Full page load (not client navigation) so the thank-you page always opens fresh.
    if (ok) {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full reload is wanted here
      window.location.assign("/thank-you");
      return;
    }
    setStatus("failed");
  }

  // Same details as a ready-to-send WhatsApp message (shown after sending, and as a fallback).
  const whatsappUrl = whatsappLink(
    [
      "Hello Trip Season, I'd like a free quote for a Kashmir trip.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Travellers: ${travellers}`,
      pkg && `Package: ${pkg}`,
      date && `Travel date: ${date}`,
      context.note && `Note: ${context.note}`,
    ]
      .filter((l): l is string => typeof l === "string")
      .join("\n"),
  );

  const field =
    "h-12 w-full rounded-xl border border-navy-900/12 bg-ivory/60 px-4 text-[0.95rem] text-charcoal placeholder:text-slate-ink/45 transition-all duration-200 hover:border-navy-900/25 focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-brand-600/10 focus:outline-none aria-[invalid=true]:border-red-500";
  const label = "mb-1.5 block text-[0.76rem] font-semibold tracking-wide text-navy-900/75";
  const { rating } = site.googleRating;


  return (
    <dialog
      ref={dialog}
      onClose={onClosed}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby={`${uid}-title`}
      className="m-auto w-[min(100%-1.5rem,52rem)] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-charcoal shadow-[0_50px_120px_-30px_rgba(7,20,38,0.7)] backdrop:bg-navy-950/65 backdrop:backdrop-blur-sm open:animate-[enquiry-in_0.4s_cubic-bezier(0.22,1,0.36,1)]"
    >
      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
        {/* Photo panel */}
        <div className="relative isolate hidden flex-col justify-between overflow-hidden p-8 text-white md:flex">
          <Image
            src="/images/hero-kashmir-lake-portrait.jpg"
            alt=""
            fill
            sizes="380px"
            quality={70}
            className="-z-10 object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-navy-950/20" />
          <div className="flex flex-col items-start gap-4">
          <Logo tone="light" />
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] uppercase ring-1 ring-white/25 backdrop-blur-md">
            <Sparkles size={13} aria-hidden /> Free trip planning
          </span>
          </div>
          <div>
            <p className="font-display text-[1.7rem] leading-tight font-extrabold">Your Kashmir trip, planned by locals.</p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/85">
              <li className="flex items-center gap-2.5"><ShieldCheck size={16} className="text-sky-300" aria-hidden /> Free, no-obligation quote</li>
              <li className="flex items-center gap-2.5"><ShieldCheck size={16} className="text-sky-300" aria-hidden /> Itinerary built around you</li>
              <li className="flex items-center gap-2.5"><ShieldCheck size={16} className="text-sky-300" aria-hidden /> Local team in {site.address.locality}</li>
            </ul>
            <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5">
              <span className="flex size-9 items-center justify-center rounded-full bg-white">
                <GoogleIcon size={18} />
              </span>
              <span className="leading-tight">
                <span className="flex items-center gap-1.5 font-bold">{rating.toFixed(1)} <StarRow rating={rating} size={12} /></span>
                <span className="text-xs text-white/70">{reviewCountLabel()} Google reviews</span>
              </span>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-ivory text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            <X size={18} aria-hidden />
          </button>

          {status === "sent" ? (
            <div role="status" className="flex min-h-[22rem] flex-col justify-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <CircleCheck size={30} strokeWidth={1.8} aria-hidden />
              </span>
              <p className="mt-5 font-display text-2xl font-bold text-navy-900">Thank you, {name.trim().split(" ")[0]}!</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-ink">
                We have received your enquiry. Our Kashmir travel team will call you shortly with your itinerary and quote.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white hover:brightness-95">
                  <WhatsAppIcon size={17} /> Chat on WhatsApp
                </a>
                <a href={`tel:${site.phone.e164}`} className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900/5">
                  <Phone size={15} aria-hidden /> Call us
                </a>
              </div>
            </div>
          ) : (
            <>
              <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-brand-600 uppercase">Get a free quote</p>
              <h2 id={`${uid}-title`} className="mt-1.5 pr-10 font-display text-[1.6rem] leading-tight font-bold text-navy-900">
                Plan your Kashmir trip
              </h2>
              <p className="mt-2 text-sm text-slate-ink">Share a few quick details. We reply within working hours.</p>

              <form noValidate onSubmit={onSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor={`${uid}-name`} className={label}>Full Name</label>
                  <input
                    id={`${uid}-name`}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => { setName(e.target.value); if (errors.name) setErrors((er) => ({ ...er, name: undefined })); }}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                    className={field}
                  />
                  {errors.name ? <p id={`${uid}-name-err`} className="mt-1.5 text-xs font-medium text-red-700">{errors.name}</p> : null}
                </div>

                <div>
                  <label htmlFor={`${uid}-phone`} className={label}>Phone Number</label>
                  <input
                    id={`${uid}-phone`}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => { setPhone(e.target.value); if (errors.phone) setErrors((er) => ({ ...er, phone: undefined })); }}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
                    className={field}
                  />
                  {errors.phone ? <p id={`${uid}-phone-err`} className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p> : null}
                </div>

                <div>
                  <label htmlFor={`${uid}-pkg`} className={label}>Package Preference</label>
                  <select id={`${uid}-pkg`} value={pkg} onChange={(e) => setPkg(e.target.value)} className={`${field} pr-10`}>
                    <option value="">Help me choose</option>
                    {/* Keep the package/place the popup was opened from as a choice too */}
                    {pkg && !packagePreferences.includes(pkg) ? <option value={pkg}>{pkg}</option> : null}
                    {packagePreferences.map((x) => (
                      <option key={x} value={x}>
                        {x}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`${uid}-date`} className={label}>Travel Date</label>
                    <input
                      id={`${uid}-date`}
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`${field} px-3`}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-trav`} className={label}>No. of Travellers</label>
                    <input
                      id={`${uid}-trav`}
                      type="number"
                      inputMode="numeric"
                      min={MIN_TRAVELLERS}
                      max={MAX_TRAVELLERS}
                      value={travellers}
                      onChange={(e) => {
                        const n = Number(e.target.value);
                        setTravellers(Number.isFinite(n) ? Math.min(MAX_TRAVELLERS, Math.max(MIN_TRAVELLERS, Math.round(n))) : MIN_TRAVELLERS);
                      }}
                      className={field}
                    />
                  </div>
                </div>

                {/* Honeypot: hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="absolute -left-[9999px] size-px opacity-0"
                />

                {status === "failed" ? (
                  <div role="alert" className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800 ring-1 ring-red-200">
                    Sorry, we could not send that right now.{" "}
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                      Send it on WhatsApp instead
                    </a>
                    .
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group mt-2 inline-flex h-13 w-full disabled:cursor-wait disabled:opacity-80 items-center justify-center gap-2 rounded-xl bg-brand-600 font-semibold text-white shadow-[0_14px_30px_-14px_rgba(200,75,24,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
                    </>
                  ) : (
                    <>
                      Get My Free Quote
                      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </>
                  )}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-ink/80">
                  <ShieldCheck size={13} className="text-brand-600" aria-hidden /> Your details are only used to plan your trip.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
