/**
 * Genuine customer reviews from the Trip Season Google Business Profile.
 *
 * IMPORTANT: only add GENUINE reviews here, copied word for word from Google
 * with the customer's display name. Reviews that are longer on Google are
 * shortened at a sentence break and end with "…"; never add words of our own.
 * Leave `rating` out unless you have checked that review's star rating.
 */
export type Testimonial = {
  name: string;
  /** e.g. "Family trip · Indore". Optional. */
  context?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  /** e.g. "December 2026". Optional. */
  date?: string;
  text: string;
  source: "Google";
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Arshi Mukhtiyar",
    context: "Family trip · Indore",
    text: "We are from Indore and booked our Kashmir family tour with Trip Season Tour and Travel. They arranged everything perfectly, including our pickup from Jammu and visits to Pahalgam, Sonamarg, Gulmarg, and Srinagar local sightseeing.",
    source: "Google",
  },
  {
    name: "Shaweta Raj",
    context: "Family trip",
    text: "Amazing Experience with Trip Season. Kashmir is really Heaven on Earth and Iam greatful i choosed Trip Season for my Trip to kashmir with My Family, Highly Recommended..",
    source: "Google",
  },
  {
    name: "Suru",
    text: "I had an amazing experience with Trip Season Tour and Travels during my Kashmir trip. They picked me up from the jammu and arranged a fantastic tour to Sonamarg, Gulmarg, and Pahalgam. Everything was well organized…",
    source: "Google",
  },
  {
    name: "Home Ground Activities",
    context: "Corporate group of 51",
    text: "We were a corporate group of 51 people, and our trip was organized exceptionally well by Trip Season. Everything was planned and managed perfectly, allowing us to enjoy every moment of the journey.",
    source: "Google",
  },
  {
    name: "Kamal Chahal",
    text: "We are very happy that we chose the Trip Season package. The hotels were excellent, and we enjoyed every moment of our trip. Everything that was promised to us was provided. Kashmir is incredibly beautiful.",
    source: "Google",
  },
  {
    name: "Jagpreet Kaur",
    text: "A special appreciation goes to Tabassum for organising the trip so efficiently and professionally. She was extremely helpful, responsive and cooperative throughout the planning process and preparing our itinerary.",
    source: "Google",
  },
  {
    name: "Yustina Theodora",
    context: "Local Guide · Indonesia",
    text: "My 5 days and 4 nights trip to Kashmir was truly an unforgettable experience. The beauty of Kashmir is beyond words, especially Sonmarg — the snow-covered mountains, fresh air made me feel completely mesmerized.",
    source: "Google",
  },
  {
    name: "Debjyoti Guha",
    context: "Family trip",
    text: "We had a wonderful family trip to Kashmir with Trip Season Tour Company, and it truly exceeded our expectations.",
    source: "Google",
  },
  {
    name: "Ankit Ranjan",
    text: "Im extremely satisfied and happy on how my entire trip was planned by Tabish, their employee. She not only planned the trip but also understood my time constraints. From hotel to traveling its been an amazing experience.",
    source: "Google",
  },
  {
    name: "Madhura S J",
    context: "Bangalore",
    text: "We are from bangalore and booked our kashmir tour package through trip season. It was our dream to visit kashmir and experience the scenic beauty of the place. It was a very well organised package covering all the site seeing places.",
    source: "Google",
  },
  {
    name: "Vinay Maurya",
    text: "Had an absolutely amazing time in Kashmir! The beauty of Dal Lake, Sonmarg, Gulmarg, and Pahalgam left us speechless.",
    source: "Google",
  },
  {
    name: "Sujay Krishna",
    text: "Our Kashmir trip arranged by Trip Season was very nice. They (Javid, Tabasum, Muskan and Munner) took good care and ensured we were always comfortable. Munner bhai is not only a driver, he is a tour guide and knows the locations very well.",
    source: "Google",
  },
  {
    name: "Mridula Rani",
    text: "We had a wonderful and memorable trip to Kashmir, all thanks to Trip Season Planner for arranging such a well-planned itinerary.",
    source: "Google",
  },
  {
    name: "Sayed Qutub Alishah Hariyal",
    text: "Trip Season provided really good service throughout our trip. Special thanks to Miss Tabish, who assisted us throughout and was always available to help. They booked good hotels, adjusted the itinerary according to our requirements…",
    source: "Google",
  },
  {
    name: "Vinay Kumar",
    text: "It was such an awesome experience with the cooperation and hospitality of trip season, efforts of Mr. Javed and his team for making my Kashmir trip unforgettable ❤️",
    source: "Google",
  },
];
