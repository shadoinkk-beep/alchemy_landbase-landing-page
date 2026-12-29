export const projects = {
  ananta: {
    name: "Ananta",
    fullName: "Ananta Farms",
    address: "Off Delhi - Jaipur Expressway",
    description: "Explore Ananta Farms, a community of 2.5 and 3.5 BHK second homes with private pools off the Delhi–Jaipur Expressway.",
    about: "Inspired by the island homes of Santorini, Ananta pairs blue gables with porcelain white walls. The living spaces overlook green lawns and a private pool.",
    image: "/projects/ananta/main.webp",
    imageSize: { width: 2400, height: 1350 },
    overview: "/images/ananta-farms.webp",
    brochure: "/projects/ananta/brochure.pdf",
    map: "/projects/ananta/Ananta Map Location Advantage.webp",
    landmarks: [
      "Jaipur – 65 km",
      "Sariska – 45 km",
      "Jaipur Expressway – 0.6 km",
      "Khatu Shyam Ji – 73 km",
      "Neemrana – 73 km",
      "Salasar – 176 km",
    ],
    gallery: [4, 1, 5, 2, 3].map((id) => `/projects/ananta/gallery/${id}.webp`),
    other: "whisperingwoods",
  },
  whisperingwoods: {
    name: "Whispering Woods",
    fullName: "Whispering Woods",
    address: "Naogaon, Delhi - Mumbai Expressway",
    description: "Explore Whispering Woods, a community of 2.5 and 3.5 BHK second homes with private pools in Naogaon, Rajasthan.",
    about: "Whispering Woods brings together private pools, tree-lined gardens and shared spaces near Siliserh Lake. The community sits just off the Delhi–Mumbai Expressway in Naogaon, Rajasthan.",
    image: "/projects/whisperingwoods/main.webp",
    imageSize: { width: 1226, height: 768 },
    overview: "/images/overview.webp",
    brochure: null,
    map: "/projects/whisperingwoods/location-map.webp",
    landmarks: [
      "Siliserh Lake – 30 min drive",
      "Moosi Maharani Ki Chhatri – 30 min drive",
      "Bala Quila Fort – 30 min drive",
      "Sariska Tiger Reserve – 40 min drive",
      "Bharatpur Bird Sanctuary – 50 min drive",
      "Rajiv Chowk – 85 min drive",
    ],
    gallery: [3, "Scene3", "Scene2", 4, 5, 6, 7].map((id) => `/gallery/${id}.webp`),
    other: "ananta",
  },
} as const;

export type Project = (typeof projects)[keyof typeof projects];

export const configurations = [
  { size: "2.5 BHK", area: "1,500", price: "₹ 2.35 Cr*" },
  { size: "3.5 BHK", area: "3,000", price: "₹ 3.55 Cr*" },
];

export const amenities = [
  ["Fitness Center", "/amenities/gym.webp"],
  ["Adventure Park", "/amenities/adventure Park.webp"],
  ["Cycle Track", "/amenities/Cycle Track.webp"],
  ["Kids Play Area", "/amenities/kids play area.webp"],
  ["Rental Services", "/amenities/Assured Rentals.webp"],
  ["Party Hall", "/amenities/club.webp"],
  ["Table Tennis", "/amenities/badminton_court.webp"],
  ["Well Appointed Lawns", "/amenities/Farm House with Private Pool.webp"],
] as const;

export const features = [
  "Second-home plots and residences",
  "Paint Ball Arena",
  "Climbing & Zip Line Adventure",
  "Party/Picnic Area",
  "Second Home with Private Pool & Club",
  "Leasing, Renting & Hospitality Partner Stay Vista",
];

export const highlights = [
  "Private Pool & Premium Clubhouse",
  "Paintball Arena, Party & Picnic Spaces",
  "Multipurpose Hall & Amphitheatre",
  "Woodland Adventure Park & Zip Line",
  "Restaurant, Coffee House & Theme Dining",
  "Fully Equipped Gym & Wellness Zone",
];
