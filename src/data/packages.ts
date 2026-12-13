export type TourPackage = {
  slug: string;
  title: string;
  label: string;
  description: string;
  /** PLACEHOLDER: replace with the itinerary length you actually sell. */
  duration: string;
  /** "Starting from" price per person in INR. Set to null to show "Price on request". */
  startingPrice: number | null;
  places: string[];
  image: { src: string; alt: string };
};

export const packages: TourPackage[] = [
  {
    slug: "kashmir-family-tour-packages",
    title: "Kashmir Family Tour Packages",
    label: "Family",
    description:
      "Relaxed, child-friendly itineraries with comfortable hotels, private cabs and easy sightseeing across Srinagar, Gulmarg and Pahalgam.",
    duration: "5 Nights / 6 Days",
    startingPrice: 16999,
    places: ["Srinagar", "Gulmarg", "Pahalgam"],
    image: {
      src: "/images/pkg-family-kashmir.jpg",
      alt: "A smiling family sitting on a flower meadow by a river with a shikara, houseboats and snow-capped mountains behind, Kashmir",
    },
  },
  {
    slug: "kashmir-honeymoon-packages",
    title: "Kashmir Honeymoon Packages",
    label: "Honeymoon",
    description:
      "Shikara rides at sunset, a night on a Dal Lake houseboat and private time in the meadows, with thoughtful touches for couples.",
    duration: "6 Nights / 7 Days",
    startingPrice: 19999,
    places: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    image: {
      src: "/images/pkg-honeymoon-kashmir.jpg",
      alt: "A couple wrapped in a blanket sharing hot drinks by a lantern and roses on a snowy lakeside deck, with houseboats and snow-capped mountains behind, Kashmir",
    },
  },
  {
    slug: "kashmir-couple-tour-packages",
    title: "Kashmir Couple Tour Packages",
    label: "Couples",
    description:
      "Short, well-paced trips for couples who want the highlights of Kashmir without rushing: lakes, gardens and mountain views.",
    duration: "4 Nights / 5 Days",
    startingPrice: 14999,
    places: ["Srinagar", "Gulmarg", "Sonamarg"],
    image: {
      src: "/images/pkg-couple.jpg",
      alt: "Traditional shikara gliding across a calm Dal Lake in the early morning, Srinagar",
    },
  },
  {
    slug: "kashmir-luxury-tour-packages",
    title: "Kashmir Luxury Tour Packages",
    label: "Luxury",
    description:
      "Premium hotels and luxury houseboats, a private chauffeur-driven vehicle and curated experiences planned around your pace.",
    duration: "7 Nights / 8 Days",
    startingPrice: 24999,
    places: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    image: {
      src: "/images/pkg-luxury-kashmir.jpg",
      alt: "A luxury lakeside suite deck with plush seating, candles and flowers overlooking houseboats, a shikara and snow-capped mountains at dusk, Kashmir",
    },
  },
  {
    slug: "kashmir-budget-tour-packages",
    title: "Kashmir Budget Tour Packages",
    label: "Budget",
    description:
      "Value-focused trips with clean, well-located hotels and shared or private transfers, without cutting the places that matter.",
    duration: "4 Nights / 5 Days",
    startingPrice: 12499,
    places: ["Srinagar", "Gulmarg", "Pahalgam"],
    image: {
      src: "/images/pkg-budget-kashmir.jpg",
      alt: "Four friends with backpacks taking a selfie on the grass by Dal Lake, with a tent, a shikara, houseboats and snow-capped mountains behind, Kashmir",
    },
  },
  {
    slug: "kashmir-winter-tour-packages",
    title: "Kashmir Winter Tour Packages",
    label: "Winter",
    description:
      "Snow-covered Gulmarg, the gondola, skiing for beginners and cosy evenings: winter trips planned with the right hotels and vehicles.",
    duration: "5 Nights / 6 Days",
    startingPrice: 18999,
    places: ["Srinagar", "Gulmarg", "Sonamarg"],
    image: {
      src: "/images/pkg-winter-kashmir.jpg",
      alt: "A snow-covered log cabin with glowing lanterns beside a river, pine forest and red gondola cabins below snowy peaks, Kashmir in winter",
    },
  },
];

/** Options shown in the "Package preference" dropdown of the enquiry forms. */
export const packagePreferences = [
  ...packages.map((p) => p.title),
  "Kashmir Tour Package with Hotel",
  "Hotel Booking Only",
  "Houseboat Stay",
  "Custom Itinerary",
];
