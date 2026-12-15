"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Loader2, Phone } from "lucide-react";
import { packagePreferences } from "@/data/packages";
import { site, whatsappLink } from "@/data/site";
import { sendEnquiry } from "@/lib/sendEnquiry";
import { WhatsAppIcon } from "./ui/icons";

type Variant = "compact" | "full";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  date: string;
  travellers: string;
  days: string;
  packageName: string;
  message: string;
};

const initial: FormValues = {
  name: "",
  phone: "",
  email: "",
  date: "",
  travellers: "2",
  days: "",
  packageName: "",
  message: "",
};

const travellerOptions = ["1", "2", "3", "4", "5", "6", "7–10", "11+"];
const dayOptions = ["3 Days", "4 Days", "5 Days", "6 Days", "7 Days", "8+ Days", "Not sure yet"];

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function buildMessage(v: FormValues, source: string) {
  const lines = [
    "Hello Trip Season, I'd like a quote for a Kashmir trip.",
    "",
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    v.date && `Travel date: ${v.date}`,
    v.travellers && `Travellers: ${v.travellers}`,
    v.days && `Duration: ${v.days}`,
    v.packageName && `Package: ${v.packageName}`,
    v.message && `Message: ${v.message}`,
    "",
    `(Sent from the website · ${source})`,
  ];
  return lines.filter((l): l is string => typeof l === "string").join("\n");
}

export function EnquiryForm({ variant = "full", source }: { variant?: Variant; source: string }) {
  const uid = useId();
  const [values, setValues] = useState<FormValues>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");

  const set = (key: keyof FormValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  function validate() {
    const next: typeof errors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) next.phone = "Please enter a valid phone number.";
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Please check your email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    const ok = await sendEnquiry({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email || undefined,
      date: values.date || undefined,
      travellers: values.travellers,
      packageName: values.packageName || undefined,
      message: values.message || undefined,
      source,
      website: honeypot,
    });
    if (ok) window.dataLayer?.push({ event: "generate_lead", form_location: source, package: values.packageName || "not set" });
    // Full page load (not client navigation) so the thank-you page always opens fresh.
    if (ok) {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full reload is wanted here
      window.location.assign("/thank-you");
      return;
    }
    setStatus("failed");
  }

  // The same details as a ready-to-send WhatsApp message (after sending, and as a fallback).
  const whatsappUrl = whatsappLink(buildMessage(values, source));

  const field =
    "peer w-full rounded-md border border-navy-900/15 bg-white px-3 text-[0.9rem] text-charcoal placeholder:text-slate-ink/50 transition-colors duration-200 hover:border-navy-900/30 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15 focus:outline-none aria-[invalid=true]:border-red-600";
  const label = "mb-1 block text-[0.74rem] font-semibold tracking-wide text-navy-900/80";
  const h = "h-10";

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-2">
        <CircleCheck className="text-brand-600" size={36} strokeWidth={1.6} aria-hidden />
        <div>
          <p className="font-display text-xl font-bold text-navy-900">Thank you, {values.name.split(" ")[0]}!</p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-ink">
            We have received your enquiry. Our Kashmir travel team will call you shortly with your customised itinerary and
            quote.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 text-sm">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 font-semibold text-white hover:brightness-95">
            <WhatsAppIcon size={18} /> Chat on WhatsApp
          </a>
          <a href={`tel:${site.phone.e164}`} className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2.5 font-semibold text-navy-900 hover:bg-navy-900/5">
            <Phone size={16} aria-hidden /> Call us
          </a>
        </div>
        <button type="button" onClick={() => { setStatus("idle"); setValues(initial); }} className="text-sm font-medium text-brand-600 underline-offset-4 hover:underline">
          Start a new enquiry
        </button>
      </div>
    );
  }

  const err = (k: keyof FormValues) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-xs font-medium text-red-700">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof FormValues) => ({
    id: `${uid}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  const dateField = (
    <div>
      <label htmlFor={`${uid}-date`} className={label}>Travel date</label>
      <input type="date" {...a11y("date")} value={values.date} onChange={set("date")} className={`${field} ${h}`} />
    </div>
  );
  const travellersField = (
    <div>
      <label htmlFor={`${uid}-travellers`} className={label}>Travellers</label>
      <select {...a11y("travellers")} value={values.travellers} onChange={set("travellers")} className={`${field} ${h}`}>
        {travellerOptions.map((o) => (
          <option key={o} value={o}>{o} {o === "1" ? "person" : "people"}</option>
        ))}
      </select>
    </div>
  );
  const daysField = (
    <div>
      <label htmlFor={`${uid}-days`} className={label}>{variant === "compact" ? "No. of days" : "Travel duration"}</label>
      <select {...a11y("days")} value={values.days} onChange={set("days")} className={`${field} ${h}`}>
        <option value="">Select</option>
        {dayOptions.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
  const nameField = (
    <div>
      <label htmlFor={`${uid}-name`} className={label}>{variant === "compact" ? "Name" : "Full name"} <span className="text-brand-600">*</span></label>
      <input type="text" autoComplete="name" required placeholder="Your name" {...a11y("name")} value={values.name} onChange={set("name")} className={`${field} ${h}`} />
      {err("name")}
    </div>
  );
  const phoneField = (
    <div>
      <label htmlFor={`${uid}-phone`} className={label}>Phone number <span className="text-brand-600">*</span></label>
      <input type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91 98XXX XXXXX" {...a11y("phone")} value={values.phone} onChange={set("phone")} className={`${field} ${h}`} />
      {err("phone")}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} aria-label={variant === "compact" ? "Quick Kashmir trip enquiry" : "Kashmir trip enquiry form"}>
      {variant === "compact" ? (
        <div className="grid grid-cols-2 gap-3.5">
          <div className="col-span-2 sm:col-span-1">{dateField}</div>
          <div className="col-span-1">{travellersField}</div>
          <div className="col-span-1 sm:col-span-2">{daysField}</div>
          <div className="col-span-2">{nameField}</div>
          <div className="col-span-2">{phoneField}</div>
        </div>
      ) : (
        <div className="grid gap-x-3.5 gap-y-3 sm:grid-cols-2">
          {nameField}
          {phoneField}
          {dateField}
          {travellersField}
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-packageName`} className={label}>Package Preference</label>
            <select {...a11y("packageName")} value={values.packageName} onChange={set("packageName")} className={`${field} ${h}`}>
              <option value="">Help me choose</option>
              {packagePreferences.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-message`} className={label}>Message</label>
            <textarea rows={2} placeholder="Places you'd like to visit, hotel preference, special occasions…" {...a11y("message")} value={values.message} onChange={set("message")} className={`${field} resize-y py-2.5`} />
          </div>
        </div>
      )}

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
        <div role="alert" className="mt-4 rounded-xl bg-red-50 p-3.5 text-sm text-red-800 ring-1 ring-red-200">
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
        className={`group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full disabled:cursor-wait disabled:opacity-80 bg-brand-600 px-6 font-semibold text-white shadow-[0_8px_24px_-12px_rgba(200,75,24,0.7)] transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-brand-700 active:translate-y-0 h-12`}
      >
        {status === "sending" ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            {variant === "compact" ? "Get Free Quote" : "Submit Enquiry"}
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </>
        )}
      </button>
      <p className="mt-2.5 text-center text-xs leading-relaxed text-slate-ink/80">
        Free, no-obligation quote. Your details are only used to plan your trip.
      </p>
    </form>
  );
}
