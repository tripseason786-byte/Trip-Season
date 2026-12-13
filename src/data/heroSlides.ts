export type HeroSlide = {
  id: string;
  name: string;
  /** Kashmir search keyword shown as the large headline. */
  keyword: string;
  /** Short line shown on the slide card. */
  tagline: string;
  description: string;
  image: { src: string; alt: string };
  /** Optional photo for the slide card on the right; falls back to `image`. */
  cardImage?: { src: string; alt: string };
  /** Optional portrait photo used as the background on phones and small tablets. */
  mobileImage?: { src: string; alt: string };
  /** Where the slide's Explore button goes. */
  href: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "srinagar",
    name: "Srinagar",
    keyword: "Kashmir Holiday Packages",
    tagline: "Dal Lake · Houseboats",
    description:
      "Shikara rides on Dal Lake, nights on a traditional houseboat, the Mughal Gardens and the old city bazaars: the cultural heart of Kashmir.",
    image: {
      src: "/images/hero-kashmir-lake.jpg",
      alt: "A shikara on calm Dal Lake with wooden houseboats and snow-capped mountains behind, Kashmir",
    },
    mobileImage: {
      src: "/images/hero-kashmir-lake-portrait.jpg",
      alt: "Wooden houseboats on Dal Lake reflected in still water beneath snow-capped mountains, Kashmir",
    },
    href: "#packages",
  },
  {
    id: "pahalgam",
    name: "Pahalgam",
    keyword: "Kashmir Family Tour Packages",
    tagline: "Valleys · Lidder River",
    description:
      "Pine forests and the Lidder River, with day trips to Betaab Valley, Aru Valley and Chandanwari. A favourite for families and honeymooners.",
    image: {
      src: "/images/hero-kashmir-valley.jpg",
      alt: "A clear mountain river winding through pine forest and green meadows below snowy peaks, Pahalgam, Kashmir",
    },
    href: "#kashmir-family-tour-packages",
  },
  {
    id: "gulmarg",
    name: "Gulmarg",
    keyword: "Kashmir Winter Packages",
    tagline: "Gondola · Snow",
    description:
      "A meadow of flowers in summer and Kashmir's ski slope in winter, home to the Gulmarg Gondola, one of the highest cable cars in the world.",
    image: {
      src: "/images/hero-gulmarg-winter.jpg",
      alt: "A snow-covered log cabin with festive lights and a decorated pine tree beneath snowy peaks at sunset, Gulmarg, Kashmir",
    },
    cardImage: {
      src: "/images/card-gulmarg-gondola.jpg",
      alt: "Red gondola cabins above snowy slopes and pine trees in Gulmarg, Kashmir",
    },
    href: "#kashmir-winter-tour-packages",
  },
  {
    id: "sonamarg",
    name: "Sonamarg",
    keyword: "Kashmir Honeymoon Packages",
    tagline: "Glacier · Meadows",
    description:
      "The \"meadow of gold\": alpine grassland beside the Sindh River and the gateway to Thajiwas Glacier, best from April to October.",
    image: {
      src: "/images/hero-sonamarg-snow.jpg",
      alt: "A wide snowfield and pine forest below snow-capped mountains under a blue sky, Sonamarg, Kashmir",
    },
    cardImage: {
      src: "/images/card-sonamarg-snow.jpg",
      alt: "Snow-covered pine trees, wooden cottages and a fenced trail below white peaks in Sonamarg, Kashmir",
    },
    href: "#kashmir-honeymoon-packages",
  },
];
