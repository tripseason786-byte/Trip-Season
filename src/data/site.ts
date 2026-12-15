/**
 * Central business details for Trip Season.
 * Everything that appears in the header, footer, schema and contact
 * sections is read from here, so update it in one place.
 *
 * Items marked PLACEHOLDER still need real values from the business.
 */

export const site = {
  name: "Trip Season",
  legalName: "Trip Season",
  owner: "Javid Ahmad Saboon",
  tagline: "Kashmir tour packages, hotels & houseboats, planned by a local team.",
  description:
    "Trip Season is a Kashmir-based tour operator in Sopore offering customised Kashmir tour packages, honeymoon and family holidays, hotel bookings and Dal Lake houseboat stays.",

  // Live domain. NEXT_PUBLIC_SITE_URL (set in Vercel) overrides it.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kashmir.tripseason.in",

  phone: {
    display: "+91 60056 52221",
    e164: "+916005652221",
  },
  // Assumed to be the same number as the phone line. Change it if WhatsApp uses a different number.
  whatsapp: {
    number: "916005652221",
    defaultMessage:
      "Hello Trip Season, I'd like to plan a Kashmir trip. Please share package details.",
  },
  // Shown on the website. Enquiry emails are delivered to ENQUIRY_TO (see .env.example).
  email: "info@tripseason.in",

  address: {
    street: "Tawheed Bagh, Down Town",
    locality: "Sopore",
    region: "Jammu and Kashmir",
    postalCode: "193201",
    country: "IN",
    full: "Tawheed Bagh, Down Town, Sopore, Jammu and Kashmir 193201",
  },

  googleMapsUrl:
    "https://www.google.com/maps/place/trip+season/data=!4m2!3m1!1s0x38e109f7e6789403:0xc7122947a30915e2",

  /**
   * Google Business Profile rating as shown on Google (screenshot supplied by the
   * business, December 2026). Update these numbers periodically so they match the
   * live listing.
   */
  googleRating: {
    rating: 4.9,
    reviewCount: 366,
    asOf: "December 2026",
  },

  // PLACEHOLDER: add real profile URLs. Empty entries are hidden automatically.
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
} as const;

/**
 * Review count as shown on the site, rounded down to the nearest 50 (366 → "350+").
 * Structured data keeps the exact number.
 */
export function reviewCountLabel(count: number = site.googleRating.reviewCount) {
  return count >= 50 ? `${Math.floor(count / 50) * 50}+` : String(count);
}

export function whatsappLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "#packages", label: "Packages" },
  { href: "#hotels", label: "Hotels" },
  { href: "#reviews", label: "Reviews" },
] as const;
