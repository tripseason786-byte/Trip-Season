import { packages } from "@/data/packages";
import { site } from "@/data/site";

/**
 * Structured data for the home page.
 * - TravelAgency (a LocalBusiness / Organization subtype) with real NAP details.
 * - WebSite + WebPage.
 * Not included on purpose:
 * - aggregateRating: Google treats ratings a business publishes about itself as
 *   "self-serving" and ignores or penalises them in LocalBusiness markup.
 * - FAQPage: FAQ rich results are limited to authoritative government/health sites.
 */
export function homeJsonLd() {
  const orgId = `${site.url}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": orgId,
        name: site.name,
        legalName: site.legalName,
        description: site.description,
        url: site.url,
        logo: `${site.url}/logo.png`,
        image: `${site.url}/images/hero-dal-lake.jpg`,
        telephone: site.phone.e164,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        hasMap: site.googleMapsUrl,
        areaServed: { "@type": "AdministrativeArea", name: "Kashmir, Jammu and Kashmir, India" },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phone.e164,
          email: site.email,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Urdu", "Kashmiri"],
        },
        sameAs: [site.googleMapsUrl, ...Object.values(site.social).filter(Boolean)],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Kashmir Tour Packages",
          itemListElement: packages.map((p) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "TouristTrip",
              name: p.title,
              description: p.description,
              touristType: p.label,
              url: `${site.url}/#${p.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: "Kashmir Tour Packages – Plan Your Perfect Kashmir Holiday | Trip Season",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": orgId },
        primaryImageOfPage: `${site.url}/images/hero-dal-lake.jpg`,
        inLanguage: "en-IN",
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
