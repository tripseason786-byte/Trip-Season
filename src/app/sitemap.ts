import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1, images: [`${site.url}/images/hero-dal-lake.jpg`] },
    { url: `${site.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/photo-credits`, changeFrequency: "yearly", priority: 0.1 },
  ];
}
