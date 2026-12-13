export type Stay = {
  slug: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image: { src: string; alt: string };
};

/** Hotel categories by destination. These are stay types we arrange, not named hotel partners. */
export const hotels: Stay[] = [
  {
    slug: "hotels-in-srinagar",
    title: "Hotels in Srinagar",
    category: "Deluxe & Premium",
    location: "Srinagar · Boulevard & Dal Lake area",
    description:
      "Lake-view and city hotels close to the Mughal Gardens, Lal Chowk and the Boulevard, a convenient base for the first and last nights of your trip.",
    image: {
      src: "/images/hotel-srinagar-lakeview.jpg",
      alt: "A bright hotel dining room with wicker chairs and big windows overlooking Dal Lake and its houseboats, Srinagar, Kashmir",
    },
  },
  {
    slug: "hotels-in-gulmarg",
    title: "Hotels in Gulmarg",
    category: "Mountain Resorts",
    location: "Gulmarg · Near the Gondola",
    description:
      "Warm, well-heated rooms within easy reach of the Gulmarg Gondola and ski slopes, ideal for snow trips and summer meadow walks.",
    image: {
      src: "/images/hotel-gulmarg-snow.jpg",
      alt: "A warmly lit hotel covered in fresh snow at dusk, with snowy trees and a lantern-lined path, Gulmarg, Kashmir",
    },
  },
  {
    slug: "hotels-in-pahalgam",
    title: "Hotels in Pahalgam",
    category: "Riverside Stays",
    location: "Pahalgam · Lidder River",
    description:
      "Riverside hotels and cottages surrounded by pine forest, a short drive from Betaab Valley, Aru Valley and Chandanwari.",
    image: {
      src: "/images/hotel-pahalgam-snow.jpg",
      alt: "A snow-covered hotel among pine forest and hills in Pahalgam, Kashmir, in winter",
    },
  },
  {
    slug: "hotels-in-sonamarg",
    title: "Hotels in Sonamarg",
    category: "Cottages & Camps",
    location: "Sonamarg · Thajiwas",
    description:
      "Quiet cottages and comfortable lodges on green lawns, with quick access to Thajiwas Glacier and the Sindh River.",
    image: {
      src: "/images/hotel-sonamarg-riverside.jpg",
      alt: "A snowy wooden cottage with a fire pit, cosy chairs and lanterns beside a river, below snow-capped mountains at dusk, Sonamarg, Kashmir",
    },
  },
];
