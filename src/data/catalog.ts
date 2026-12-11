import catalogue from "./catalogue2025.json";
import { RAW_PRODUCTS } from "./products.gen";
export const LOGO = "/at/logo.webp";

/* ------------------------------------------------------------ contact */
export const CONTACT = {
  phoneDisplay: "+91 99994 70880",
  phoneHref: "tel:+919999470880",
  whatsapp: "919999470880",
  email: "info@athletictrends.in",
  supportEmail: "support@athletictrends.in",
  hq: [
    "Metro Pillar No. 640, Khasra No. 101, Guldhar",
    "Meerut Road, opp. Rapid, Raj Nagar Extension",
    "Ghaziabad, Uttar Pradesh 201017",
  ],
  registered: [
    "Plot No. 17, Punjab Expeller Compound",
    "Meerut Road, Ghaziabad 201002",
    "Uttar Pradesh, India",
  ],
  mapQuery: "Guldhar, Meerut Road, Raj Nagar Extension, Ghaziabad, Uttar Pradesh 201017",
  gst: "09ABNFA1008Q1Z4",
  iec: "ABNFA1008Q",
};

export const waLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------ banners */
const categoryBanners = [
  {
    img: "/at/hero-play-tower.webp",
    alt: "Climb And Slide — yellow-roofed play tower with climbing wall and spiral slide",
    cta: "Explore Multi Play Stations",
    category: "multi-play-stations",
    pos: { left: "7%", bottom: "6%" },
  },
  {
    img: "/at/banner-1.webp",
    alt: "Fun for kids — colourful multi play station with slides",
    cta: "Explore Multi Play Stations",
    category: "multi-play-stations",
    pos: { left: "8.5%", bottom: "8%" },
  },
  {
    img: "/at/banner-2.webp",
    alt: "Play beyond limits — inclusive wheelchair swing in a park",
    cta: "Explore Inclusive Play",
    category: "specially-abled-play",
    pos: { left: "63.5%", bottom: "8%" },
  },
  {
    img: "/at/banner-3.webp",
    alt: "Stay active together — children playing outdoors",
    cta: "Explore Outdoor Gyms",
    category: "outdoor-gym",
    pos: { left: "63.5%", bottom: "8%" },
  },
  {
    img: "/at/hero-air-walker.webp",
    alt: "Move More Outdoors — a woman using an outdoor air walker in a park",
    cta: "Explore Outdoor Gyms",
    category: "outdoor-gym",
    pos: { left: "63%", bottom: "6%" },
  },
];

/* ------------------------------------------------------------ products */
export type GymType = "Strength" | "Cardio" | "Calisthenics" | "Mobility";
export const GYM_TYPES: GymType[] = ["Strength", "Cardio", "Calisthenics", "Mobility"];

export type Product = {
  slug: string;
  name: string;
  title: string;
  aka?: string;
  ref: string;
  description: string;
  type?: GymType;
  users?: string;
  area?: string;
  dimensions?: string;
  safePlayArea?: string;
  focus: string;
  image: string;
  category: string;
  photos?: string[];
};

const CATALOGUE_META: Record<
  string,
  Partial<Pick<Product, "ref" | "area" | "dimensions" | "safePlayArea" | "users" | "focus" | "description" | "image" | "photos">>
> = {
  "multi-play-station-ati-mps-11": {
    ref: "ATI-MPS-11",
    dimensions: "L-11.66 × W-8.33 × H-10.66 Ft",
    safePlayArea: "L-15 × W-11.66 Ft",
    users: "Multi-user",
    focus: "Equipment: 11.66 × 8.33 × 10.66 Ft · Safe Play: 15 × 11.66 Ft",
    description:
      "Multi Play Station ATI-MPS-11 featuring dual swings, straight slide, ladder access, and themed character toppers. Equipment size: L-11.66 × W-8.33 × H-10.66 Ft. Safe Play Area: L-15 × W-11.66 Ft.",
    image: "/at/p-multi-play-station-ati-mps-11-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-11-1.jpg",
      "/at/p-multi-play-station-ati-mps-11-2.jpg",
      "/at/p-multi-play-station-ati-mps-11-3.jpg",
      "/at/p-multi-play-station-ati-mps-11-4.jpg",
    ],
  },
  "multi-play-station-ati-mps-12": {
    ref: "ATI-MPS-12",
    dimensions: "24 ft (L) × 8.6 ft (W) × 12 ft (H)",
    safePlayArea: "26 ft (L) × 11.66 ft (W)",
    users: "Multi-user",
    focus: "Double slide, 2 swings & monkey bar · Safe Play: 26 × 11.66 ft",
    description:
      "Multi Play Station ATI-MPS-12 featuring a double slide, two swings, overhead monkey bar with triangular grips, elevated platform, canopy, and access ladder. Equipment size: 24 ft (L) × 8.6 ft (W) × 12 ft (H). Safe play area: 26 ft (L) × 11.66 ft (W).",
    image: "/at/p-multi-play-station-ati-mps-12-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-12-1.jpg",
      "/at/p-multi-play-station-ati-mps-12-2.jpg",
      "/at/p-multi-play-station-ati-mps-12-3.jpg",
      "/at/p-multi-play-station-ati-mps-12-4.jpg",
    ],
  },
  "multi-play-station-ati-mps-13": {
    ref: "ATI-MPS-13",
    dimensions: "13.2 ft (L) × 10.5 ft (W) × 12 ft (H)",
    safePlayArea: "15 ft (L) × 12 ft (W)",
    users: "Multi-user",
    focus: "Double slide, curved slide, staircase & canopy · Safe Play: 15 × 12 ft",
    description:
      "Multi Play Station ATI-MPS-13 featuring a blue double slide, yellow curved slide, access staircase with safety handrails, elevated platform, and red character-themed roof canopy. Equipment size: 13.2 ft (L) × 10.5 ft (W) × 12 ft (H). Safe play area: 15 ft (L) × 12 ft (W).",
    image: "/at/p-multi-play-station-ati-mps-13-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-13-1.jpg",
      "/at/p-multi-play-station-ati-mps-13-2.jpg",
      "/at/p-multi-play-station-ati-mps-13-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-14": {
    ref: "ATI-MPS-14",
    dimensions: "18.5 × 14 × 12.5 ft",
    safePlayArea: "22 × 15 ft",
    users: "Multi-user",
    focus: "Double slide, tunnel slide, straight slide & climbers · Safe Play: 22 × 15 ft",
    description:
      "Multi Play Station ATI-MPS-14 featuring a blue double slide, yellow straight slide, multi-color tunnel slide, curved rung climbers, access staircase, palm tree toppers, and orange fish-themed roof canopy. Equipment size: 18.5 × 14 × 12.5 ft. Safe play area: 22 × 15 ft.",
    image: "/at/p-multi-play-station-ati-mps-14-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-14-1.jpg",
      "/at/p-multi-play-station-ati-mps-14-2.jpg",
      "/at/p-multi-play-station-ati-mps-14-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-15": {
    ref: "ATI-MPS-15",
    dimensions: "20 × 12 × 12 ft",
    safePlayArea: "23.6 × 13.6 ft",
    users: "Multi-user",
    focus: "Double slide, tunnel slide, staircase & themed canopy · Safe Play: 23.6 × 13.6 ft",
    description:
      "Multi Play Station ATI-MPS-15 featuring a green double slide, yellow and green tunnel slide, access staircase with safety handrails, mushroom-themed canopy, palm tree accent, and snail topper. Equipment size: 20 × 12 × 12 ft. Safe play area: 23.6 × 13.6 ft.",
    image: "/at/p-multi-play-station-ati-mps-15-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-15-1.jpg",
      "/at/p-multi-play-station-ati-mps-15-2.jpg",
      "/at/p-multi-play-station-ati-mps-15-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-16": {
    ref: "ATI-MPS-16",
    dimensions: "16 × 14.2 × 12 ft",
    safePlayArea: "19 × 15 ft",
    users: "Multi-user",
    focus: "Straight slide, tunnel slide, climber & staircase · Safe Play: 19 × 15 ft",
    description:
      "Multi Play Station ATI-MPS-16 featuring a blue straight slide, multi-color tunnel slide, yellow rock climber, access staircase with safety handrails, red character-themed roof canopy, and yellow character topper. Equipment size: 16 × 14.2 × 12 ft. Safe play area: 19 × 15 ft.",
    image: "/at/p-multi-play-station-ati-mps-16-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-16-1.jpg",
      "/at/p-multi-play-station-ati-mps-16-2.jpg",
      "/at/p-multi-play-station-ati-mps-16-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-17": {
    ref: "ATI-MPS-17",
    dimensions: "25 × 15 × 12 ft",
    safePlayArea: "27 × 18 ft",
    users: "Multi-user",
    focus: "Double slide, wave slide, 2 swings & staircase · Safe Play: 27 × 18 ft",
    description:
      "Multi Play Station ATI-MPS-17 featuring a yellow double slide, blue wave slide, two swings, access staircase with safety handrails, interactive gear panel, palm tree accent, and red character-themed roof canopy. Equipment size: 25 × 15 × 12 ft. Safe play area: 27 × 18 ft.",
    image: "/at/p-multi-play-station-ati-mps-17-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-17-1.jpg",
      "/at/p-multi-play-station-ati-mps-17-2.jpg",
      "/at/p-multi-play-station-ati-mps-17-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-18": {
    ref: "ATI-MPS-18",
    dimensions: "12.66 × 14 × 12 ft",
    safePlayArea: "16 × 13.66 ft",
    users: "Multi-user",
    focus: "Spiral slide, double slide, staircase & activity panels · Safe Play: 16 × 13.66 ft",
    description:
      "Multi Play Station ATI-MPS-18 featuring a red spiral slide, blue double slide, access staircase with safety handrails, interactive number-grid and butterfly panels, flower accent, and green character-themed roof canopy. Equipment size: 12.66 × 14 × 12 ft. Safe play area: 16 × 13.66 ft.",
    image: "/at/p-multi-play-station-ati-mps-18-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-18-1.jpg",
      "/at/p-multi-play-station-ati-mps-18-2.jpg",
      "/at/p-multi-play-station-ati-mps-18-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-19": {
    ref: "ATI-MPS-19",
    dimensions: "20.5 × 15 × 12.66 ft",
    safePlayArea: "24 × 18.33 ft",
    users: "Multi-user",
    focus: "Spiral slide, straight slide, wave slide & tree canopy · Safe Play: 24 × 18.33 ft",
    description:
      "Multi Play Station ATI-MPS-19 featuring a blue spiral slide, red straight slide, yellow wave slide, access staircase with safety handrails, interactive butterfly and tic-tac-toe panels, and green leaf-themed roof canopy. Equipment size: 20.5 × 15 × 12.66 ft. Safe play area: 24 × 18.33 ft.",
    image: "/at/p-multi-play-station-ati-mps-19-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-19-1.jpg",
      "/at/p-multi-play-station-ati-mps-19-2.jpg",
      "/at/p-multi-play-station-ati-mps-19-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-20": {
    ref: "ATI-MPS-20",
    dimensions: "29.1 × 16.7 × 12.13 ft",
    safePlayArea: "31 × 19.66 ft",
    users: "Multi-user",
    focus: "Spiral slide, 2 straight slides, 2 swings & climber · Safe Play: 31 × 19.66 ft",
    description:
      "Multi Play Station ATI-MPS-20 featuring a red spiral slide, blue and yellow straight slides, two swings, rock climber, interactive number-grid and butterfly panels, palm tree and flower accents, and crab-themed roof canopy. Equipment size: 29.1 × 16.7 × 12.13 ft. Safe play area: 31 × 19.66 ft.",
    image: "/at/p-multi-play-station-ati-mps-20-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-20-1.jpg",
      "/at/p-multi-play-station-ati-mps-20-2.jpg",
      "/at/p-multi-play-station-ati-mps-20-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-21": {
    ref: "ATI-MPS-21",
    dimensions: "29 × 18.7 × 12.66 ft",
    safePlayArea: "31 × 20.66 ft",
    users: "Multi-user",
    focus: "Double slide, straight slide, fish tunnel, 2 swings & leaf climber · Safe Play: 31 × 20.66 ft",
    description:
      "Multi Play Station ATI-MPS-21 featuring a yellow double slide, green straight slide, red fish-themed crawl tunnel, two swings, leaf climber, access staircase with safety handrails, snail topper, and blue dome canopy. Equipment size: 29 × 18.7 × 12.66 ft. Safe play area: 31 × 20.66 ft.",
    image: "/at/p-multi-play-station-ati-mps-21-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-21-1.jpg",
      "/at/p-multi-play-station-ati-mps-21-2.jpg",
      "/at/p-multi-play-station-ati-mps-21-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-22": {
    ref: "ATI-MPS-22",
    dimensions: "28.6 × 14.33 × 12.66 ft",
    safePlayArea: "29 × 17 ft",
    users: "Multi-user",
    focus: "Spiral slide, straight slide, crawl tunnel & 2 swings · Safe Play: 29 × 17 ft",
    description:
      "Multi Play Station ATI-MPS-22 featuring a blue spiral slide, yellow straight slide, green crawl tunnel, two swings, access staircase with safety handrails, bubble observation panel, palm tree and flower accents, and crab-themed roof canopy. Equipment size: 28.6 × 14.33 × 12.66 ft. Safe play area: 29 × 17 ft.",
    image: "/at/p-multi-play-station-ati-mps-22-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-22-1.jpg",
      "/at/p-multi-play-station-ati-mps-22-2.jpg",
      "/at/p-multi-play-station-ati-mps-22-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-23": {
    ref: "ATI-MPS-23",
    dimensions: "20 × 14 × 12 ft",
    safePlayArea: "23 × 17 ft",
    users: "Multi-user",
    focus: "Double slide, spiral slide, climber & dual canopies · Safe Play: 23 × 17 ft",
    description:
      "Multi Play Station ATI-MPS-23 featuring a green double slide, blue spiral slide, yellow rock climber, access staircase with safety handrails, interactive elephant panels, and dual themed roof canopies. Equipment size: 20 × 14 × 12 ft. Safe play area: 23 × 17 ft.",
    image: "/at/p-multi-play-station-ati-mps-23-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-23-1.jpg",
      "/at/p-multi-play-station-ati-mps-23-2.jpg",
      "/at/p-multi-play-station-ati-mps-23-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-24": {
    ref: "ATI-MPS-24",
    dimensions: "26.6 × 16 × 12 ft",
    safePlayArea: "29 × 18 ft",
    users: "Multi-user",
    focus: "Spiral slide, double slide, tunnel slide & crawl tunnel · Safe Play: 29 × 18 ft",
    description:
      "Multi Play Station ATI-MPS-24 featuring a red spiral slide, orange-yellow straight slide, green double slide, multi-color tunnel slide, blue-green crawl tunnel, palm tree accent, and dual themed roof canopies. Equipment size: 26.6 × 16 × 12 ft. Safe play area: 29 × 18 ft.",
    image: "/at/p-multi-play-station-ati-mps-24-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-24-1.jpg",
      "/at/p-multi-play-station-ati-mps-24-2.jpg",
      "/at/p-multi-play-station-ati-mps-24-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-25": {
    ref: "ATI-MPS-25",
    dimensions: "L 25.7 × W 16.8 × H 12.66 ft",
    safePlayArea: "L 28 × W 19 ft",
    users: "Multi-user",
    focus: "2 straight slides, crawl tunnel, 2 swings & dual staircases · Safe Play: 28 × 19 ft",
    description:
      "Multi Play Station ATI-MPS-25 featuring red and yellow straight slides, green-blue crawl tunnel, two swings, dual access staircases with safety handrails, side rung climber, and yellow gable roof canopy. Equipment size: L 25.7 × W 16.8 × H 12.66 ft. Safe play area: L 28 × W 19 ft.",
    image: "/at/p-multi-play-station-ati-mps-25-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-25-1.jpg",
      "/at/p-multi-play-station-ati-mps-25-2.jpg",
      "/at/p-multi-play-station-ati-mps-25-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-26": {
    ref: "ATI-MPS-26",
    dimensions: "L 31.2 × W 24.1 × H 12.66 ft",
    safePlayArea: "L 33 × W 26 ft",
    users: "Multi-user",
    focus: "2 straight slides, tunnel slide, 2 swings, bridge & monkey bar · Safe Play: 33 × 26 ft",
    description:
      "Multi Play Station ATI-MPS-26 featuring red and blue straight slides, green-yellow tunnel slide, two swings, arched connecting bridge, overhead monkey bar ladder, access staircase, and dual character-themed roof canopies. Equipment size: L 31.2 × W 24.1 × H 12.66 ft. Safe play area: L 33 × W 26 ft.",
    image: "/at/p-multi-play-station-ati-mps-26-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-26-1.jpg",
      "/at/p-multi-play-station-ati-mps-26-2.jpg",
      "/at/p-multi-play-station-ati-mps-26-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-27": {
    ref: "ATI-MPS-27",
    dimensions: "26 × 12.9 × 12.66 ft",
    safePlayArea: "29.33 × 15.33 ft",
    users: "Multi-user",
    focus: "2 wave slides, tunnel slide, staircase & flower toppers · Safe Play: 29.33 × 15.33 ft",
    description:
      "Multi Play Station ATI-MPS-27 featuring red and yellow wave slides, blue-yellow tunnel slide, access staircase with safety handrails, disc climber, and dual palm tree and flower accents. Equipment size: 26 × 12.9 × 12.66 ft. Safe play area: 29.33 × 15.33 ft.",
    image: "/at/p-multi-play-station-ati-mps-27-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-27-1.jpg",
      "/at/p-multi-play-station-ati-mps-27-2.jpg",
      "/at/p-multi-play-station-ati-mps-27-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-28": {
    ref: "ATI-MPS-28",
    dimensions: "19.7 × 23.9 × 12.66 ft",
    safePlayArea: "22 × 26 ft",
    users: "Multi-user",
    focus: "Spiral slide, tunnel slide, 2 swings & activity panels · Safe Play: 22 × 26 ft",
    description:
      "Multi Play Station ATI-MPS-28 featuring a red spiral slide, blue-yellow tunnel slide, two swings, access staircase with safety handrails, interactive tic-tac-toe and giraffe panels, and flower-themed roof canopy. Equipment size: 19.7 × 23.9 × 12.66 ft. Safe play area: 22 × 26 ft.",
    image: "/at/p-multi-play-station-ati-mps-28-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-28-1.jpg",
      "/at/p-multi-play-station-ati-mps-28-2.jpg",
      "/at/p-multi-play-station-ati-mps-28-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-29": {
    ref: "ATI-MPS-29",
    dimensions: "29 × 27.5 × 12.66 ft",
    safePlayArea: "32 × 30 ft",
    users: "Multi-user",
    focus: "2 straight slides, crawl tunnel, hanging steppers & dual canopies · Safe Play: 32 × 30 ft",
    description:
      "Multi Play Station ATI-MPS-29 featuring red and yellow straight slides, blue-yellow crawl tunnel, suspended disc steppers, rope ladder climber, snail topper, and dual mushroom and leaf roof canopies. Equipment size: 29 × 27.5 × 12.66 ft. Safe play area: 32 × 30 ft.",
    image: "/at/p-multi-play-station-ati-mps-29-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-29-1.jpg",
      "/at/p-multi-play-station-ati-mps-29-2.jpg",
      "/at/p-multi-play-station-ati-mps-29-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-30": {
    ref: "ATI-MPS-30",
    dimensions: "21 × 24 × 12.66 ft (L × W × H)",
    safePlayArea: "24 × 26 ft",
    users: "Multi-user",
    focus: "Spiral slide, double slide, straight slide & dual canopies · Safe Play: 24 × 26 ft",
    description:
      "Multi Play Station ATI-MPS-30 featuring a red spiral slide, blue double slide, green straight slide, yellow rock climber and rung ladder, interactive number-grid and abacus panels, and dual flower-themed roof canopies. Equipment size: 21 × 24 × 12.66 ft (L × W × H). Safe play area: 24 × 26 ft.",
    image: "/at/p-multi-play-station-ati-mps-30-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-30-1.jpg",
      "/at/p-multi-play-station-ati-mps-30-2.jpg",
      "/at/p-multi-play-station-ati-mps-30-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-31": {
    ref: "ATI-MPS-31",
    dimensions: "48 × 10.6 × 12 Ft",
    safePlayArea: "51 × 12.66 Ft",
    users: "Multi-user",
    focus: "Spiral slide, double slide, tunnel slide & fish tunnel · Safe Play: 51 × 12.66 Ft",
    description:
      "Multi Play Station ATI-MPS-31 featuring a red spiral slide, blue double slide, green straight slide, multi-color tunnel slide, red fish-themed crawl tunnel, covered bridge, access staircase, and dual themed roof canopies. Equipment size: 48 × 10.6 × 12 Ft. Safe play area: 51 × 12.66 Ft.",
    image: "/at/p-multi-play-station-ati-mps-31-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-31-1.jpg",
      "/at/p-multi-play-station-ati-mps-31-2.jpg",
      "/at/p-multi-play-station-ati-mps-31-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-32": {
    ref: "ATI-MPS-32",
    dimensions: "30 × 10.6 × 12 Ft",
    safePlayArea: "32 × 12.66 Ft",
    users: "Multi-user",
    focus: "Spiral slide, tunnel slide, 2 straight slides & fish tunnel · Safe Play: 32 × 12.66 Ft",
    description:
      "Multi Play Station ATI-MPS-32 featuring a blue spiral slide, blue-orange tunnel slide, green and yellow straight slides, red fish-themed crawl tunnel, snail topper, and dual themed roof canopies. Equipment size: 30 × 10.6 × 12 Ft. Safe play area: 32 × 12.66 Ft.",
    image: "/at/p-multi-play-station-ati-mps-32-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-32-1.jpg",
      "/at/p-multi-play-station-ati-mps-32-2.jpg",
      "/at/p-multi-play-station-ati-mps-32-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-33": {
    ref: "ATI-MPS-33",
    dimensions: "52 × 10.6 × 12.66 Ft",
    safePlayArea: "54 × 13.66 Ft",
    users: "Multi-user",
    focus: "Spiral slide, tunnel slide, 3 straight slides & dual tunnels · Safe Play: 54 × 13.66 Ft",
    description:
      "Multi Play Station ATI-MPS-33 featuring an orange spiral slide, green-clear-orange tunnel slide, green, blue, and yellow straight slides, red rock climber, yellow fish crawl tunnel, red crawl tunnel, and three themed roof canopies. Equipment size: 52 × 10.6 × 12.66 Ft. Safe play area: 54 × 13.66 Ft.",
    image: "/at/p-multi-play-station-ati-mps-33-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-33-1.jpg",
      "/at/p-multi-play-station-ati-mps-33-2.jpg",
      "/at/p-multi-play-station-ati-mps-33-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-34": {
    ref: "ATI-MPS-34",
    dimensions: "38 × 10.6 × 12.66 Ft",
    safePlayArea: "40 × 12.66 Ft",
    users: "Multi-user",
    focus: "Spiral slide, double slide, tunnel slide & hanging steppers · Safe Play: 40 × 12.66 Ft",
    description:
      "Multi Play Station ATI-MPS-34 featuring a blue spiral slide, red double slide, blue-clear-yellow tunnel slide, rock climber, suspended disc steppers, covered bridges, and three themed roof canopies. Equipment size: 38 × 10.6 × 12.66 Ft. Safe play area: 40 × 12.66 Ft.",
    image: "/at/p-multi-play-station-ati-mps-34-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-34-1.jpg",
      "/at/p-multi-play-station-ati-mps-34-2.jpg",
      "/at/p-multi-play-station-ati-mps-34-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-35": {
    ref: "ATI-MPS-35",
    dimensions: "38 × 16 × 12.66 Ft",
    safePlayArea: "40 × 18 Ft",
    users: "Multi-user",
    focus: "Curved tunnel slide, spiral slide, double slide & bridges · Safe Play: 40 × 18 Ft",
    description:
      "Multi Play Station ATI-MPS-35 featuring a red-yellow-clear curved tunnel slide, blue spiral slide, yellow double slide, red-yellow straight slide, spiral climber, arched connecting bridges, and three themed roof canopies. Equipment size: 38 × 16 × 12.66 Ft. Safe play area: 40 × 18 Ft.",
    image: "/at/p-multi-play-station-ati-mps-35-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-35-1.jpg",
      "/at/p-multi-play-station-ati-mps-35-2.jpg",
      "/at/p-multi-play-station-ati-mps-35-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-36": {
    ref: "ATI-MPS-36",
    dimensions: "51 × 16 × 16.66 Ft",
    safePlayArea: "53 × 18 Ft",
    users: "Multi-user",
    focus: "Curved tunnel slide, spiral slide, 2 straight slides & 2 swings · Safe Play: 53 × 18 Ft",
    description:
      "Multi Play Station ATI-MPS-36 featuring a red-yellow-clear curved tunnel slide, red spiral slide, yellow and green straight slides, two swings, yellow fish crawl tunnel, covered ramp bridge, and three themed roof canopies. Equipment size: 51 × 16 × 16.66 Ft. Safe play area: 53 × 18 Ft.",
    image: "/at/p-multi-play-station-ati-mps-36-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-36-1.jpg",
      "/at/p-multi-play-station-ati-mps-36-2.jpg",
      "/at/p-multi-play-station-ati-mps-36-3.jpg",
    ],
  },
  "multi-play-station-ati-mps-37": {
    ref: "ATI-MPS-37",
    dimensions: "46 × 21 × 16.66 Ft",
    safePlayArea: "48 × 23 Ft",
    users: "Multi-user",
    focus: "Curved & straight tunnel slides, 2 swings & 3 canopies · Safe Play: 48 × 23 Ft",
    description:
      "Multi Play Station ATI-MPS-37 featuring a red-yellow-clear curved tunnel slide, blue-clear-green-yellow tunnel slide, green straight slide, two swings, yellow fish crawl tunnel, covered ramp bridge, and three themed roof canopies. Equipment size: 46 × 21 × 16.66 Ft. Safe play area: 48 × 23 Ft.",
    image: "/at/p-multi-play-station-ati-mps-37-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-37-1.jpg",
      "/at/p-multi-play-station-ati-mps-37-2.jpg",
    ],
  },
  "multi-play-station-ati-mps-38": {
    ref: "ATI-MPS-38",
    dimensions: "50 × 20 × 19 Ft",
    safePlayArea: "54 × 24 Ft",
    users: "Multi-user",
    focus: "Triple wave slide, tunnel slide, spiral slide & covered bridges · Safe Play: 54 × 24 Ft",
    description:
      "Multi Play Station ATI-MPS-38 featuring a triple multi-color wave slide, red-yellow-clear tunnel slide, red spiral slide, green straight slide, dual covered ramp bridges, butterfly topper, and themed roof canopies. Equipment size: 50 × 20 × 19 Ft. Safe play area: 54 × 24 Ft.",
    image: "/at/p-multi-play-station-ati-mps-38-1.jpg",
    photos: [
      "/at/p-multi-play-station-ati-mps-38-1.jpg",
      "/at/p-multi-play-station-ati-mps-38-2.jpg",
      "/at/p-multi-play-station-ati-mps-38-3.jpg",
    ],
  },
  "trampoline": {
    ref: "AT-TR-01",
    dimensions: "6, 8, 10, 12, 14 & 16 Ft Dia.",
    users: "Multi-user",
    focus: "Safety mesh enclosure, padded frame & galvanized U-legs · 6–16 Ft",
    description:
      "Safety Enclosure Trampoline available in 6, 8, 10, 12, 14, and 16 feet diameters. Features a circular jumping mat with padded protective frame, full-height fine mesh safety enclosure with front zipper entrance, lime-green padded support poles with upper enclosure ring, and galvanized steel tubular legs with U-shaped ground supports.",
    image: "/at/p-safety-enclosure-trampoline.jpg",
    photos: [
      "/at/p-safety-enclosure-trampoline.jpg",
    ],
  },
  "rock-climbing-wall": {
    ref: "AT-CW-01",
    dimensions: "10 ft (L) × 8 ft (W) × 6 ft (H)",
    users: "Multi-user",
    focus: "Dual textured rock panels, coloured grips & central ladder · 10 × 8 × 6 ft",
    description:
      "Rock Climbing Wall – Dual Panel Configuration featuring two grey rock-textured artificial climbing panels with multi-coloured climbing grips (red, blue, yellow, and green), central black metal climbing ladder with horizontal curved rungs, rounded openings, and lower crawl-through openings. Dimensions: 10 ft (L) × 8 ft (W) × 6 ft (H).",
    image: "/at/p-rock-climbing-wall-dual-panel.jpg",
    photos: [
      "/at/p-rock-climbing-wall-dual-panel.jpg",
    ],
  },
  "dustbin-ati-db-01": {
    ref: "ATI-DB-01",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L cartoon rabbit dustbin with hinged lid",
    description:
      "ATI-DB-01 Rabbit-Shaped Dustbin with 70 Litres capacity. Cartoon rabbit-shaped outdoor dustbin featuring a yellow and peach-coloured body, red ears, hands, and feet, and a blue integrated waste container with hinged lid.",
    image: "/at/p-rabbit-shaped-dustbin-ati-db-01.jpg",
    photos: [
      "/at/p-rabbit-shaped-dustbin-ati-db-01.jpg",
    ],
  },
  "dustbin-ati-db-02": {
    ref: "ATI-DB-02",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L ice cream cone decorative dustbin",
    description:
      "ATI-DB-02 Ice Cream-Shaped Dustbin with 70 Litres capacity. Features a white soft-serve ice cream upper section with large oval waste-disposal opening, brown/golden cone-shaped cylindrical body with vertical spiral fluted detailing, and circular widened support pedestal base.",
    image: "/at/p-ice-cream-shaped-dustbin-ati-db-02.jpg",
    photos: [
      "/at/p-ice-cream-shaped-dustbin-ati-db-02.jpg",
    ],
  },
  "dustbin-ati-db-03": {
    ref: "ATI-DB-03",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L penguin-shaped decorative dustbin",
    description:
      "ATI-DB-03 Penguin-Shaped Dustbin with 70 Litres capacity. Features a glossy black penguin body, white front belly panel, wide open beak disposal opening with yellow outer rim and red interior, white circular eyes with black pupils, and yellow integrated feet.",
    image: "/at/p-penguin-shaped-dustbin-ati-db-03.jpg",
    photos: [
      "/at/p-penguin-shaped-dustbin-ati-db-03.jpg",
    ],
  },
  "dustbin-ati-db-04": {
    ref: "ATI-DB-04",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L blue penguin-shaped decorative dustbin",
    description:
      "ATI-DB-04 Blue Penguin-Shaped Dustbin with 70 Litres capacity. Features a glossy blue penguin body, white front belly section, large open mouth with yellow outer border and red inner lining, red bow tie decoration, and two integrated grey feet.",
    image: "/at/p-blue-penguin-shaped-dustbin-ati-db-04.jpg",
    photos: [
      "/at/p-blue-penguin-shaped-dustbin-ati-db-04.jpg",
    ],
  },
  "dustbin-ati-db-05": {
    ref: "ATI-DB-05",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L bear-shaped decorative dustbin",
    description:
      "ATI-DB-05 Bear-Shaped Dustbin with 70 Litres capacity. Features a golden-yellow bear with textured brown mane and dark claws holding a black cylindrical dustbin with cream side panel, white circular lid, and oval upper waste-disposal opening.",
    image: "/at/p-bear-shaped-dustbin-ati-db-05.jpg",
    photos: [
      "/at/p-bear-shaped-dustbin-ati-db-05.jpg",
    ],
  },
  "dustbin-ati-db-06": {
    ref: "ATI-DB-06",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L cartoon bear decorative dustbin",
    description:
      "ATI-DB-06 Original Bear-Shaped Dustbin with 70 Litres capacity. Features a golden-tan cartoon bear in a glossy red shirt and yellow trousers holding a blue integrated cylindrical dustbin with black opening, rounded ears, cream muzzle, and expressive eyes.",
    image: "/at/p-original-bear-shaped-dustbin-ati-db-06.jpg",
    photos: [
      "/at/p-original-bear-shaped-dustbin-ati-db-06.jpg",
    ],
  },
  "dustbin-ati-db-07": {
    ref: "ATI-DB-07",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L monkey-shaped decorative dustbin",
    description:
      "ATI-DB-07 Construction Worker Monkey-Shaped Dustbin with 70 Litres capacity. Features a friendly cartoon monkey wearing a green safety helmet, yellow shirt, and black overalls holding an integrated green cylindrical dustbin with black top rim, red swing-flap lid, and white platform base with integrated shoes.",
    image: "/at/p-construction-worker-monkey-shaped-dustbin-ati-db-07.jpg",
    photos: [
      "/at/p-construction-worker-monkey-shaped-dustbin-ati-db-07.jpg",
    ],
  },
  "dustbin-ati-db-08": {
    ref: "ATI-DB-08",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L bear-shaped decorative dustbin",
    description:
      "ATI-DB-08 Bear-Shaped Dustbin with 70 Litres capacity. Features a friendly light-tan/cream cartoon bear in a red upper garment and yellow lower body holding a blue cylindrical dustbin with open top waste-disposal opening and black integrated feet.",
    image: "/at/p-bear-shaped-dustbin-ati-db-08.jpg",
    photos: [
      "/at/p-bear-shaped-dustbin-ati-db-08.jpg",
    ],
  },
  "dustbin-ati-db-09": {
    ref: "ATI-DB-09",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L gorilla-shaped decorative dustbin",
    description:
      "ATI-DB-09 Gorilla Character Dustbin with 70 Litres capacity. Features a cartoon gorilla sanitation worker wearing a purple cap, yellow shirt with dark blue collar, and green overalls holding a large green tapered cylindrical dustbin with wide oval top rim opening.",
    image: "/at/p-gorilla-character-dustbin-ati-db-09.jpg",
    photos: [
      "/at/p-gorilla-character-dustbin-ati-db-09.jpg",
    ],
  },
  "dustbin-ati-db-10": {
    ref: "ATI-DB-10",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L white & grey rabbit decorative dustbin",
    description:
      "ATI-DB-10 Rabbit-Shaped Dustbin with 70 Litres capacity. Features a white and grey cartoon rabbit with two long upright ears holding a blue cylindrical dustbin with wide black circular top rim and black circular bottom support.",
    image: "/at/p-rabbit-shaped-dustbin-ati-db-10.jpg",
    photos: [
      "/at/p-rabbit-shaped-dustbin-ati-db-10.jpg",
    ],
  },
  "dustbin-ati-db-11": {
    ref: "ATI-DB-11",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L mouse-shaped decorative dustbin",
    description:
      "ATI-DB-11 Mouse Character Dustbin with 70 Litres capacity. Features an orange cartoon mouse in a green polka-dot shirt and shorts with blue rectangular platform base, holding a dark-green tapered cylindrical dustbin with light-green hinged lid.",
    image: "/at/p-mouse-character-dustbin-ati-db-11.jpg",
    photos: [
      "/at/p-mouse-character-dustbin-ati-db-11.jpg",
    ],
  },
  "dustbin-ati-db-12": {
    ref: "ATI-DB-12",
    dimensions: "70 Litres Capacity",
    users: "Outdoor",
    focus: "70L modern cylindrical outdoor dustbin",
    description:
      "ATI-DB-12 Outdoor Cylindrical Dustbin with 70 Litres capacity. Features orange vertical panels with black separators, wide circular black top cover with stainless-steel ashtray insert, horizontal rectangular disposal opening, and black cylindrical pedestal with circular floor-mounting flange.",
    image: "/at/p-outdoor-cylindrical-dustbin-ati-db-12.jpg",
    photos: [
      "/at/p-outdoor-cylindrical-dustbin-ati-db-12.jpg",
    ],
  },
  "sbr-floor-tiles": {
    ref: "AT-FL-01",
    users: "Gyms & Indoor Halls",
    focus: "Matte speckled SBR rubber & interlocking floor tiles",
    description:
      "SBR Floor Tiles crafted from recycled SBR rubber granules with a fine speckled, matte, non-slip finish. Available in straight-edge square tiles (charcoal grey, terracotta red, blue, green, and black) and puzzle-shaped interlocking modular tiles (grey, charcoal black, and reddish brown) for gyms, indoor halls, and multipurpose spaces.",
    image: "/at/p-sbr-floor-tiles-1.jpg",
    photos: [
      "/at/p-sbr-floor-tiles-1.jpg",
      "/at/p-sbr-floor-tiles-2.jpg",
      "/at/p-sbr-floor-tiles-3.jpg",
      "/at/p-sbr-floor-tiles-4.jpg",
    ],
  },
  "grass-turf": {
    users: "Playgrounds & Sports",
    focus: "Dense artificial grass turf for playgrounds, lawns & sports halls",
    description:
      "High-quality artificial Grass Turf with dense green pile, uniform coverage, and durable black grid backing. Ideal for outdoor playgrounds, residential lawns, pet-friendly surfaces, recreational football grounds, and indoor sports halls with boundary markings.",
    image: "/at/p-grass-turf-1.jpg",
    photos: [
      "/at/p-grass-turf-1.jpg",
      "/at/p-grass-turf-2.jpg",
      "/at/p-grass-turf-3.jpg",
      "/at/p-grass-turf-4.jpg",
    ],
  },
  "epdm-flooring": {
    users: "Playgrounds & Schools",
    focus: "Seamless granular EPDM safety surfacing in custom patterns",
    description:
      "Seamless EPDM Rubber Safety Flooring with fine granular texture and smooth colour transitions. Custom-installed in vibrant patterned zones, hopscotch markings, floral motifs, and geometric designs for outdoor playgrounds, spinner zones, and covered play areas.",
    image: "/at/p-epdm-flooring-1.jpg",
    photos: [
      "/at/p-epdm-flooring-1.jpg",
      "/at/p-epdm-flooring-2.jpg",
      "/at/p-epdm-flooring-3.jpg",
      "/at/p-epdm-flooring-4.jpg",
    ],
  },
  "volleyball-court": {
    users: "Sports & Schools",
    focus: "Textured acrylic volleyball court with teal-green & royal blue finish",
    description:
      "Synthetic / Acrylic Flooring – Volleyball Court featuring a smooth, textured acrylic sports coating with teal-green playing area, royal blue outer border, and precise white boundary, centre, and service lines for outdoor courts.",
    image: "/at/p-volleyball-court.jpg",
    photos: [
      "/at/p-volleyball-court.jpg",
    ],
  },
  "basketball-court": {
    users: "Sports & Schools",
    focus: "Bright blue & red acrylic basketball court with green perimeter",
    description:
      "Synthetic / Acrylic Flooring – Basketball Court featuring bright blue acrylic coating, red key areas and centre circle, green outer perimeter, and crisp white court lines, arcs, and boundaries.",
    image: "/at/p-basketball-court.jpg",
    photos: [
      "/at/p-basketball-court.jpg",
    ],
  },
  "badminton-court": {
    users: "Sports & Clubs",
    focus: "Green acrylic badminton court with contrasting red perimeter",
    description:
      "Synthetic / Acrylic Flooring – Badminton Court featuring a green acrylic playing surface with contrasting red perimeter and precise white court markings.",
    image: "/at/p-badminton-court.jpg",
    photos: [
      "/at/p-badminton-court.jpg",
    ],
  },
  "tennis-court": {
    users: "Sports & Clubs",
    focus: "Cobalt-blue acrylic tennis court with green outer perimeter",
    description:
      "Synthetic / Acrylic Flooring – Tennis Court featuring a cobalt-blue acrylic playing surface, green outer perimeter, and precise white tennis markings.",
    image: "/at/p-tennis-court.jpg",
    photos: [
      "/at/p-tennis-court.jpg",
    ],
  },
  "single-air-walker-air-strider": {
    ref: "AT-OG-01",
    dimensions: "1100 × 550 × 1480 mm",
    users: "1 user",
    focus: "Cardio stride trainer · 1100 × 550 × 1480 mm",
    description:
      "AT-OG-01 Air Walker with heavy-duty blue-painted steel frame, curved horizontal silver handrail, dual independent swinging anti-slip metal footplates, integrated pivot and bearing mechanism, and central floor-mounting assembly. Dimensions: 1100 × 550 × 1480 mm.",
    image: "/at/p-single-air-walker-air-strider.jpg",
    photos: [
      "/at/p-single-air-walker-air-strider.jpg",
    ],
  },
  "outdoor-double-air-walker-surfboard-station": {
    ref: "AT-OG-02",
    dimensions: "1150 × 900 × 1250 mm",
    users: "2 users",
    focus: "Waist & core balance trainer · 1150 × 900 × 1250 mm",
    description:
      "AT-OG-02 Surf Board with central blue powder-coated steel column, four horizontal blue grip arms with rounded ends, two silver anti-slip foot platforms on dual angled tubular supports, side-mounted pivot assemblies, and black domed mounting cover. Dimensions: 1150 × 900 × 1250 mm.",
    image: "/at/p-outdoor-double-air-walker-surfboard-station.jpg",
    photos: [
      "/at/p-outdoor-double-air-walker-surfboard-station.jpg",
    ],
  },
  "standing-waist-twister-3-station-rotator": {
    ref: "AT-OG-03",
    dimensions: "1700 × 1300 × 1350 mm",
    users: "3 users",
    focus: "3-station waist rotator · 1700 × 1300 × 1350 mm",
    description:
      "AT-OG-03 Triple Twister featuring a blue central post, circular silver handrail, and three radial arms with anti-slip foot platforms. Dimensions: 1700 × 1300 × 1350 mm (L × B × H).",
    image: "/at/p-standing-waist-twister-3-station-rotator.jpg",
    photos: [
      "/at/p-standing-waist-twister-3-station-rotator.jpg",
    ],
  },
  "horse-riding-machine-body-rider": {
    ref: "AT-OG-04",
    dimensions: "1700 × 1300 × 1350 mm",
    users: "1 user",
    focus: "Full-body rowing & riding trainer · 1700 × 1300 × 1350 mm",
    description:
      "AT-OG-04 Horse Rider featuring a blue powder-coated steel frame with a grey saddle seat, angled silver handlebar with black grips, dual footrests, and integrated pivot mechanism. Dimensions (L × B × H): 1700 × 1300 × 1350 mm.",
    image: "/at/p-horse-riding-machine-body-rider.jpg",
    photos: [
      "/at/p-horse-riding-machine-body-rider.jpg",
    ],
  },
  "outdoor-elliptical-cross-trainer-ski-stepper": {
    ref: "AT-OG-05",
    dimensions: "1200 × 540 × 1600 mm",
    users: "1 user",
    focus: "Full-body elliptical cross trainer · 1200 × 540 × 1600 mm",
    description:
      "AT-OG-05 Elliptical Exerciser featuring a blue and silver outdoor elliptical trainer frame, two vertical black-grip handles, dual anti-slip foot platforms, connecting linkage arms, and a central mounting base. Dimensions (L × B × H): 1200 × 540 × 1600 mm.",
    image: "/at/p-outdoor-elliptical-cross-trainer-ski-stepper.jpg",
    photos: [
      "/at/p-outdoor-elliptical-cross-trainer-ski-stepper.jpg",
    ],
  },
  "outdoor-rowing-machine": {
    ref: "AT-OG-06",
    dimensions: "1280 × 800 × 1150 mm",
    users: "1 user",
    focus: "Upper-body & back rowing trainer · 1280 × 800 × 1150 mm",
    description:
      "AT-OG-06 Rowing Machine featuring a blue rectangular steel base frame, silver articulated rowing handles with black rubber grips, integrated grey seat and backrest, dual pivot-linkage support mechanism, and front stabilising crossbar with black grips. Dimensions (L × B × H): 1280 × 800 × 1150 mm.",
    image: "/at/p-outdoor-rowing-machine.jpg",
    photos: [
      "/at/p-outdoor-rowing-machine.jpg",
    ],
  },
  "outdoor-double-shoulder-wheel-tai-chi-wheel": {
    ref: "AT-OG-07",
    dimensions: "850 × 800 × 1800 mm",
    users: "2 users",
    focus: "Shoulder mobility & rotator cuff trainer · 850 × 800 × 1800 mm",
    description:
      "AT-OG-07 Shoulder Wheel featuring two large vertical rotating six-spoke metal wheels with spherical hand-grips, central blue powder-coated steel support, silver metallic hubs and rotating axle assemblies, and black domed floor-mounting base. Dimensions (L × B × H): 850 × 800 × 1800 mm.",
    image: "/at/p-outdoor-double-shoulder-wheel-tai-chi-wheel.jpg",
    photos: [
      "/at/p-outdoor-double-shoulder-wheel-tai-chi-wheel.jpg",
    ],
  },
  "outdoor-parallel-bars-station-dual-dip-station": {
    ref: "AT-OG-08",
    dimensions: "1800 × 550 × 1560 mm",
    users: "2 users",
    focus: "Double-loop calisthenics & dip bars · 1800 × 550 × 1560 mm",
    description:
      "AT-OG-08 Exercising Bar featuring a blue powder-coated central post with silver dome caps, symmetrical double-loop tubular rails, and a floor-mounted base. Dimensions (L × B × H): 1800 × 550 × 1560 mm.",
    image: "/at/p-outdoor-parallel-bars-station-dual-dip-station.jpg",
    photos: [
      "/at/p-outdoor-parallel-bars-station-dual-dip-station.jpg",
    ],
  },
  "outdoor-fitness-stepper-machine": {
    ref: "AT-OG-09",
    dimensions: "1000 × 800 × 1400 mm",
    users: "1 user",
    focus: "Lower-body pivoting stepper · 1000 × 800 × 1400 mm",
    description:
      "AT-OG-09 Stepper featuring a central vertical silver steel column, blue horizontal handlebar with black rubber handgrips, dual independent black anti-slip pivoting footplates, and floor-mounted supporting frame. Dimensions (L × B × H): 1000 × 800 × 1400 mm.",
    image: "/at/p-outdoor-fitness-stepper-machine.jpg",
    photos: [
      "/at/p-outdoor-fitness-stepper-machine.jpg",
    ],
  },
  "dual-station-abdominal-bench-curved-sit-up-board": {
    ref: "AT-OG-10",
    dimensions: "1500 × 1150 × 650 mm",
    users: "2 users",
    focus: "Dual-station core & abdominal trainer · 1500 × 1150 × 650 mm",
    description:
      "AT-OG-10 Double Situp Board featuring two opposing elevated curved platforms with parallel horizontal metal slats, heavy-duty blue-painted tubular steel frame, central vertical column with silver protective cap, and foot support bars with black rubber grip sleeves. Dimensions: 1500 × 1150 × 650 mm.",
    image: "/at/p-dual-station-abdominal-bench-curved-sit-up-board.jpg",
    photos: [
      "/at/p-dual-station-abdominal-bench-curved-sit-up-board.jpg",
    ],
  },
  "outdoor-ground-parallel-bars-calisthenics-dip-bars": {
    ref: "AT-OG-11",
    dimensions: "2500 × 450 × 1400 mm",
    users: "1–2 users",
    focus: "Upper-body calisthenics & dip trainer · 2500 × 450 × 1400 mm",
    description:
      "AT-OG-11 Parallel Bars featuring dual parallel horizontal bars supported on heavy-duty blue powder-coated steel columns with black domed floor-mounting bases. Dimensions: L – 2500 × B – 450 × H – 1400 mm.",
    image: "/at/p-outdoor-ground-parallel-bars-calisthenics-dip-bars.jpg",
    photos: [
      "/at/p-outdoor-ground-parallel-bars-calisthenics-dip-bars.jpg",
    ],
  },
  "outdoor-double-ski-walker-air-strider": {
    ref: "AT-OG-12",
    dimensions: "1100 × 600 × 1600 mm",
    users: "2 users",
    focus: "Dual-station full-body cross trainer · 1100 × 600 × 1600 mm",
    description:
      "AT-OG-12 Double Cross Trainer featuring a central blue steel support column, four silver moving arms, dual anti-slip foot platforms, precision pivot joints, and a black domed mounting base. Dimensions: L – 1100 × B – 600 × H – 1600 mm.",
    image: "/at/p-outdoor-double-ski-walker-air-strider.jpg",
    photos: [
      "/at/p-outdoor-double-ski-walker-air-strider.jpg",
    ],
  },
  "outdoor-dual-height-pull-up-bars": {
    ref: "AT-OG-13",
    dimensions: "2400 × 250 × 2130 mm",
    users: "2 users",
    focus: "Dual-height calisthenics pull-up bars · 2400 × 250 × 2130 mm",
    description:
      "AT-OG-13 Pull Up Bars Double featuring two dual-height horizontal bars mounted on three heavy-duty blue powder-coated steel columns. Dimensions: 2400 × 250 × 2130 mm.",
    image: "/at/p-outdoor-dual-height-pull-up-bars.jpg",
    photos: [
      "/at/p-outdoor-dual-height-pull-up-bars.jpg",
    ],
  },
  "dual-seated-leg-press-squat-push-station": {
    ref: "AT-OG-14",
    dimensions: "1000 × 450 × 1400 mm",
    users: "2 users",
    focus: "Dual-station leg press & squat push · 1000 × 450 × 1400 mm",
    description:
      "AT-OG-14 Double Leg Press featuring a central blue pillar, silver upper mounting bracket, two curved silver support arms, two perforated footplates, and a lower central pivot assembly. Dimensions: 1000 × 450 × 1400 mm.",
    image: "/at/p-dual-seated-leg-press-squat-push-station.jpg",
    photos: [
      "/at/p-dual-seated-leg-press-squat-push-station.jpg",
    ],
  },
  "dual-seated-chest-press-bench-press-station": {
    ref: "AT-OG-15",
    dimensions: "1800 × 700 × 2000 mm",
    users: "2 users",
    focus: "Dual-station chest & upper-body press · 1800 × 700 × 2000 mm",
    description:
      "AT-OG-15 Double Chest Press featuring a central blue steel column, dual opposing grey seats with backrests, silver articulated press handles with black grips, and heavy-duty linkage arms. Dimensions: 1800 × 700 × 2000 mm.",
    image: "/at/p-dual-seated-chest-press-bench-press-station.jpg",
    photos: [
      "/at/p-dual-seated-chest-press-bench-press-station.jpg",
    ],
  },
  "outdoor-double-lat-pulldown-machine": {
    ref: "AT-OG-16",
    dimensions: "1600 × 800 × 1800 mm",
    users: "2 users",
    focus: "Dual-station overhead shoulder press · 1600 × 800 × 1800 mm",
    description:
      "AT-OG-16 Double Shoulder Press featuring a central blue steel column, dual opposing black seats with backrests, silver overhead press arms, and heavy-duty linkage mechanism. Dimensions: L – 1600 × B – 800 × H – 1800 mm.",
    image: "/at/p-outdoor-double-lat-pulldown-machine.jpg",
    photos: [
      "/at/p-outdoor-double-lat-pulldown-machine.jpg",
    ],
  },
  "vertical-shoulder-stretch": {
    ref: "AT-OG-17",
    image: "/at/p-at-og-17.webp",
    dimensions: "1000 × 450 × 1400 mm (L × B × H)",
    focus: "Standing shoulder stretch",
    description: "The Vertical Shoulder Stretch is an outdoor exercise station with a central upright and hanging handles for standing shoulder stretches.",
  },
  bicycle: {
    ref: "AT-OG-18",
    image: "/at/p-at-og-18.webp",
    dimensions: "1150 × 530 × 1450 mm (L × B × H)",
    focus: "Seated outdoor cycling",
    description: "A stationary outdoor bicycle with a raised handlebar, a contoured seat and pedals for seated exercise.",
  },
  "four-wheel-shoulder-builder": {
    ref: "AT-OG-19",
    image: "/at/p-at-og-19.webp",
    dimensions: "1300 × 1200 × 1350 mm (L × B × H)",
    focus: "Standing shoulder mobility",
    description: "An outdoor shoulder exercise station with four rotating hand wheels mounted around a central upright.",
  },
  "triple-pull-up": {
    ref: "AT-OG-20",
    image: "/at/p-at-og-20.webp",
    dimensions: "650 × 650 × 2200 mm (L × B × H)",
    focus: "Bodyweight pull-ups",
    description: "An outdoor pull-up station with three pairs of overhead grips arranged around a central post.",
  },
  "double-air-walker": {
    ref: "AT-OG-21",
    image: "/at/p-at-og-21.webp",
    dimensions: "2000 × 550 × 1480 mm (L × B × H)",
    users: "2 users",
    focus: "Low-impact cardio",
    description: "A two-station outdoor air walker with three blue support posts and a shared overhead frame. Four swinging arms support four individual foot platforms.",
  },
  "push-pull-chair": {
    ref: "AT-OG-22",
    image: "/at/p-at-og-22.webp",
    dimensions: "1700 × 700 × 2000 mm (L × B × H)",
    users: "2 users",
    focus: "Seated upper-body push and pull exercises",
    description: "A two-station outdoor exercise unit with opposing seats and articulated handles for seated pushing and pulling movements.",
  },
  "arm-pedal-bike": {
    ref: "AT-OG-23",
    image: "/at/p-at-og-23.webp",
    dimensions: "1150 × 530 × 1550 mm (L × B × H)",
    users: "1 user",
    focus: "Seated arm and leg cycling",
    description: "A seated outdoor exercise bike with a backrest, an upper hand crank and foot pedals for arm and leg cycling.",
  },
  "waist-back-massager": {
    ref: "AT-OG-24",
    image: "/at/p-at-og-24.webp",
    dimensions: "1100 × 850 × 1350 mm (L × B × H)",
    focus: "Standing waist and back massage",
    description: "An outdoor standing station with vertical and horizontal textured rollers mounted on a central post for waist and back massage.",
  },
  "leg-stretch-station": {
    ref: "AT-OG-25",
    image: "/at/p-at-og-25.webp",
    dimensions: "1000 × 750 × 1350 mm (L × B × H)",
    focus: "Standing leg stretches",
    description: "An outdoor leg stretch station with a blue looped frame mounted on a central support, a yellow top cap and a black dome base.",
  },
  "push-up-bars": {
    ref: "AT-OG-26",
    image: "/at/p-at-og-26.webp",
    dimensions: "760 × 600 × 300 mm (L × B × H)",
    focus: "Bodyweight push-ups",
    description: "A pair of low outdoor push-up bars with rounded blue rails and bolt-down mounting plates.",
  },
  "sit-standing-twister": {
    ref: "AT-OG-27",
    image: "/at/p-at-og-27.webp",
    dimensions: "1400 × 450 × 1450 mm (L × B × H)",
    focus: "Seated and standing torso rotations",
    description: "An outdoor twister with a rotating seat, a standing platform and looped handrails on a shared central post.",
  },
  "chinup-dips-leg-raise-station": {
    ref: "AT-OG-28",
    image: "/at/p-at-og-28.webp",
    dimensions: "1100 × 1130 × 1900 mm (L × B × H)",
    focus: "Chin-ups, dips and leg raises",
    description: "An outdoor bodyweight exercise station with overhead grips for chin-ups and parallel handles for dips and leg raises.",
  },
  "single-leg-press": {
    ref: "AT-OG-29",
    image: "/at/p-at-og-29.webp",
    dimensions: "1000 × 450 × 1400 mm (L × B × H)",
    users: "1 user",
    focus: "Seated leg press",
    description: "A single-user outdoor leg press with a seat and a footplate for seated lower-body exercise.",
  },
  "single-chest-press": {
    ref: "AT-OG-30",
    image: "/at/p-at-og-30.webp",
    dimensions: "900 × 700 × 2000 mm (L × B × H)",
    users: "1 user",
    focus: "Seated chest press",
    description: "A single-user outdoor chest press with a seat, backrest and pivoting press handles.",
  },
  "twister-with-stepper": {
    ref: "AT-OG-31",
    image: "/at/p-at-og-31.webp",
    dimensions: "1800 × 700 × 2000 mm (L × B × H)",
    focus: "Standing torso rotations and stepping",
    description: "An outdoor exercise station with a rotating platform and two stepper pedals on opposite sides of a shared upright.",
  },
  "single-pull-chair": {
    ref: "AT-OG-32",
    image: "/at/p-at-og-32.webp",
    dimensions: "1600 × 800 × 1800 mm (L × B × H)",
    users: "1 user",
    focus: "Seated upper-body pulling",
    description: "An outdoor pulling station with an overhead handle assembly, a seat and a backrest for seated upper-body exercise.",
  },
  "arm-leg-strengthener": {
    ref: "AT-OG-33",
    image: "/at/p-at-og-33.webp",
    dimensions: "1150 × 750 × 1480 mm (L × B × H)",
    users: "1 user",
    focus: "Seated arm and leg exercise",
    description: "An outdoor exercise station with a seat, backrest, pivoting hand grips and foot platforms for seated arm and leg movements.",
  },
  "balancing-beams": {
    ref: "AT-OG-34",
    image: "/at/p-at-og-34.webp",
    dimensions: "1600 × 110 × 500 mm (L × B × H)",
    focus: "Balance and coordination",
    description: "A pair of low outdoor balance beams with rounded end caps and bolt-down mounting plates.",
  },
  "double-arc-swing": {
    ref: "AT-PG-01",
    area: "L-9 × B-4 × H-7 Feet",
    users: "2 seats",
    focus: "Area: L-9 × B-4 × H-7 Feet",
    description:
      "Double Arc Swing built with heavy-duty powder-coated mild steel curved arch frames, coated swing chains, and dual contoured seats for public parks and schools. Dimensions: L-9 × B-4 × H-7 feet.",
    image: "/at/p-double-arc-swing.jpg",
  },
  "a-type-double-swing": {
    ref: "AT-PG-02",
    area: "L-9 × B-4.5 × H-7 Feet",
    users: "2 seats",
    focus: "Area: L-9 × B-4.5 × H-7 Feet",
    description:
      "A Type Double Swing built with rigid A-frame powder-coated steel supports, flanged base plates, heavy-duty steel chains, and dual moulded seats for parks, schools, and societies. Dimensions: L-9 × B-4.5 × H-7 feet.",
    image: "/at/p-a-type-double-swing.jpg",
  },
  "circular-swing": {
    ref: "AT-PG-03",
    area: "L-7 × B-5 × H-7 Feet",
    users: "2 seats",
    focus: "Area: L-7 × B-5 × H-7 Feet",
    description:
      "Circular Swing (A-type double face-to-face ring gondola swing) built with heavy-duty powder-coated steel A-frames, enclosed safety ring, and dual facing seats for schools and parks. Dimensions: L-7 × B-5 × H-7 feet.",
    image: "/at/p-circular-swing.jpg",
  },
  "triple-swing": {
    ref: "AT-PG-04",
    area: "L-12 × B-3.5 × H-7 Feet",
    users: "3 seats",
    focus: "Area: L-12 × B-3.5 × H-7 Feet",
    description:
      "Triple Swing built with heavy-duty powder-coated tubular steel A-frame legs, flanged base plates, top crossbeam, steel suspension chains, and three contoured moulded swing seats. Dimensions: L-12 × B-3.5 × H-7 feet.",
    image: "/at/p-triple-swing.jpg",
  },
  "t-swing": {
    ref: "AT-PG-05",
    area: "L-9 × B-3.5 × H-7 Feet",
    users: "2 seats",
    focus: "Area: L-9 × B-3.5 × H-7 Feet",
    description:
      "T Swing featuring a single central vertical support with horizontal top beam, fabricated in a powder-coated metal frame and fitted with 2 black rubber swing seats. Dimensions: L-9 × B-3.5 × H-7 feet.",
    image: "/at/p-t-swing.jpg",
  },
  "basket-a-swing": {
    ref: "AT-PG-06",
    area: "L-9 × B-3.5 × H-7 Feet",
    users: "Multi-user",
    focus: "Area: L-9 × B-3.5 × H-7 Feet",
    description:
      "Basket A Swing built with a four-leg glossy red A-frame support, turquoise powder-coated top beam, and circular basket swing seat with black outer rim and yellow woven centre. Dimensions: L-9 × B-3.5 × H-7 feet.",
    image: "/at/p-basket-a-swing.jpg",
  },
  "straight-slide": {
    ref: "AT-PG-07",
    area: "7 feet and 10 feet",
    focus: "Size: 7 feet & 10 feet · Roto-moulded plastic",
    description:
      "Straight Slide crafted with a glossy blue roto-moulded plastic chute paired with a white powder-coated metal ladder, handrails, and support frame. Available in 7 feet and 10 feet sizes.",
    image: "/at/p-straight-slide.jpg",
  },
  "wave-slide": {
    ref: "AT-PG-08",
    area: "8, 10 & 12 Feet",
    focus: "Size: 8, 10 & 12 feet · Playground wave chute",
    description:
      "Wave Slide featuring a contoured multi-wave blue chute paired with powder-coated yellow steel safety rails, central support post, and non-slip red textured steps. Available in 8, 10, and 12 feet sizes.",
    image: "/at/p-wave-slide.jpg",
  },
  "double-slide": {
    ref: "AT-PG-09",
    area: "7 feet and 9 feet",
    users: "2 users",
    focus: "Size: 7 feet & 9 feet · Roto-moulded plastic",
    description:
      "Double Slide built with dual glossy red roto-moulded plastic chutes, black powder-coated metal frame, lime-green metal safety railings, and metal staircase with anti-slip steps. Available in 7 feet and 9 feet sizes.",
    image: "/at/p-double-slide.jpg",
  },
  "triple-straight-slide": {
    ref: "AT-PG-10",
    area: "7 Feet",
    users: "3 users",
    focus: "Size: 7 Feet · Roto-moulded plastic",
    description:
      "Triple Straight Slide built with three blue roto-moulded plastic chutes, metal support structure, green metal safety railings, and a dark anti-slip platform. Size: 7 feet.",
    image: "/at/p-triple-straight-slide.jpg",
  },
  "joint-straight-slide": {
    ref: "AT-PG-11",
    area: "6.5, 8.5 & 10 Feet",
    focus: "Size: 6.5, 8.5 & 10 feet · Roto-moulded plastic",
    description:
      "Joint Straight Slide featuring alternating red and yellow roto-moulded plastic sections, teal-green metal frame with safety handrails, metal steps, and blue central support post. Available in 6.5, 8.5, and 10 feet sizes.",
    image: "/at/p-joint-straight-slide.jpg",
  },
  "triple-joint-slide": {
    ref: "AT-PG-12",
    area: "8.5 Feet",
    users: "3 users",
    focus: "Size: 8.5 feet · Three joined slide lanes",
    description:
      "Triple Joint Slide featuring three joined roto-moulded plastic lanes in red, blue, green, and yellow supported by a metal structure with green safety railings. Size: 8.5 feet.",
    image: "/at/p-triple-joint-slide.jpg",
  },
  "jr-tunnel-slide": {
    ref: "AT-PG-13",
    area: "8 feet and 10 feet",
    focus: "Size: 8 & 10 feet · Enclosed tunnel slide",
    description:
      "Jr. Tunnel Slide featuring a red, yellow, green, and blue enclosed roto-moulded plastic tunnel, elevated powder-coated blue metal platform, green safety railings, and access ladder. Available in 8 feet and 10 feet sizes.",
    image: "/at/p-jr-tunnel-slide.jpg",
  },
  "sr-tunnel-slide": {
    ref: "AT-PG-14",
    area: "12 Feet",
    focus: "Size: 12 Feet · Enclosed tunnel slide",
    description:
      "Sr. Tunnel Slide featuring a red, blue, yellow, and green roto-moulded plastic enclosed tunnel, powder-coated metal frame, elevated platform with safety railings, access ladder, and flared exit. Size: 12 feet.",
    image: "/at/p-sr-tunnel-slide.jpg",
  },
  "tunnel-spiral-slide": {
    ref: "AT-PG-15",
    area: "5 Feet",
    focus: "Size: 5 Feet · Enclosed spiral tunnel slide",
    description:
      "Tunnel Spiral Slide featuring a red, blue, green, yellow, and orange roto-moulded plastic spiral tunnel, blue powder-coated metal frame, elevated platform with green safety railings, access ladder, and flared blue exit. Size: 5 feet.",
    image: "/at/p-tunnel-spiral-slide.jpg",
  },
  "spiral-slide": {
    ref: "AT-PG-16",
    area: "4 feet and 5 feet",
    focus: "Size: 4 & 5 feet · Roto-moulded plastic",
    description:
      "Spiral Slide crafted with a glossy yellow roto-moulded plastic spiral chute, central support column, red powder-coated metal frame, elevated platform, safety handrails, and anti-slip ladder steps. Available in 4 feet and 5 feet sizes.",
    image: "/at/p-spiral-slide.jpg",
  },
  "connected-spiral-slide": {
    ref: "AT-PG-17",
    area: "4, 5, 6 and 7 feet",
    focus: "Size: 4, 5, 6 & 7 feet · Connected spiral slide",
    description:
      "Connected Spiral Slide featuring a blue-and-yellow plastic spiral chute, elevated connected platform, yellow safety railings, blue support posts, and an extended access ramp. Available in 4, 5, 6, and 7 feet sizes.",
    image: "/at/p-connected-spiral-slide.jpg",
  },
  "frp-straight-slide": {
    ref: "AT-PG-18",
    area: "6, 8, 10 and 12 feet",
    focus: "Size: 6, 8, 10 & 12 feet · FRP",
    description:
      "FRP Straight Slide crafted in fibreglass reinforced plastic (red/pink) with a green metal ladder structure and orange handrails with blue circular grip details. Available in 6, 8, 10, and 12 feet sizes.",
    image: "/at/p-frp-straight-slide.jpg",
  },
  "frp-wave-slide": {
    ref: "AT-PG-19",
    area: "7, 8, 10 and 12 feet",
    focus: "Size: 7, 8, 10 & 12 feet · FRP",
    description:
      "FRP Wave Slide featuring a glossy red wave-shaped fibreglass reinforced plastic chute, blue metal ladder, safety handrails, and central support post. Available in 7, 8, 10, and 12 feet sizes.",
    image: "/at/p-frp-wave-slide.jpg",
  },
  "frp-spiral-slide": {
    ref: "AT-PG-20",
    area: "5 feet and 7.5 feet",
    focus: "Size: 5 & 7.5 feet · FRP",
    description:
      "FRP Spiral Slide crafted in red and yellow fibreglass reinforced plastic with a curved spiral chute, powder-coated metal frame, elevated platform, safety railings, access ladder, and central support. Available in 5 feet and 7.5 feet sizes.",
    image: "/at/p-frp-spiral-slide.jpg",
  },
  "frp-connected-slide": {
    ref: "AT-PG-21",
    area: "8, 10, 12 and 16 feet",
    focus: "Size: 8, 10, 12 & 16 feet · FRP",
    description:
      "FRP Connected Slide crafted in red and yellow fibreglass reinforced plastic with a blue metal ladder, silver steps, and supporting metal posts. Available in 8, 10, 12, and 16 feet sizes.",
    image: "/at/p-frp-connected-slide.jpg",
  },
  "frp-double-wave-slide": {
    ref: "AT-PG-22",
    area: "8, 10, 12 and 16 feet",
    users: "2 users",
    focus: "Size: 8, 10, 12 & 16 feet · FRP",
    description:
      "FRP Double Wave Slide featuring two parallel glossy blue fibreglass reinforced plastic wave chutes, a raised platform, dark-green metal support posts, safety railings, and access stairs. Available in 8, 10, 12, and 16 feet sizes.",
    image: "/at/p-frp-double-wave-slide.jpg",
  },
  "roller-slide": {
    ref: "AT-PG-23",
    area: "8, 10 and 12 feet",
    focus: "Size: 8, 10 & 12 feet · Playground roller slide",
    description:
      "Roller Slide featuring multicoloured cylindrical rollers, a blue powder-coated metal frame, metal steps with yellow safety handrails, and an elevated platform with supporting posts. Available in 8, 10, and 12 feet sizes.",
    image: "/at/p-roller-slide.jpg",
  },
  "4-seater-seesaw": {
    ref: "AT-PG-24",
    area: "9.5 × 1.7 × 2.2 feet",
    users: "4 seats",
    focus: "Size: 9.5 × 1.7 × 2.2 feet · 4 seats",
    description:
      "4 Seater Seesaw featuring four yellow moulded plastic seats, a dark-green powder-coated metal beam, matching handles, and a central yellow pivot support. Size: 9.5 × 1.7 × 2.2 feet.",
    image: "/at/p-4-seater-seesaw.jpg",
  },
  "2-seater-seesaw": {
    ref: "AT-PG-25",
    area: "7 × 1.7 × 2.2 feet",
    users: "2 seats",
    focus: "Size: 7 × 1.7 × 2.2 feet · 2 seats",
    description:
      "2 Seater Seesaw featuring a single straight brown powder-coated balance beam, red moulded seats, metal grip handles on both sides, and a dual-post central pivot support with base plates. Size: 7 × 1.7 × 2.2 feet.",
    image: "/at/p-2-seater-seesaw.jpg",
  },
  "double-plank-4-seater-seesaw": {
    ref: "AT-PG-26",
    area: "7 × 2.8 × 2.2 Feet",
    users: "4 seats",
    focus: "Size: 7 × 2.8 × 2.2 Feet · 4 seats",
    description:
      "Double Plank 4 Seater Seesaw featuring two parallel independent green powder-coated planks, four red moulded seats, green metal safety handles, and central yellow pivot brackets with sturdy metal support bases. Size: 7 × 2.8 × 2.2 feet.",
    image: "/at/p-double-plank-4-seater-seesaw.jpg",
  },
  "horse-seesaw": {
    ref: "AT-PG-27",
    area: "7 × 1.5 × 2.2 Feet",
    users: "2 seats",
    focus: "Size: 7 × 1.5 × 2.2 Feet · 2 seats",
    description:
      "Horse Seesaw featuring horse-shaped glossy moulded plastic seats (red with blue saddle and yellow with red saddle), brown powder-coated metal beam, metal safety grips, and central dual-post pivot structure. Size: 7 × 1.5 × 2.2 feet.",
    image: "/at/p-horse-seesaw.jpg",
  },
  "duck-merry-go-round": {
    ref: "AT-PG-28",
    area: "5 × 5 × 2.5 feet",
    users: "4 seats",
    focus: "Size: 5 × 5 × 2.5 feet · 4 seats",
    description:
      "Duck Merry-Go-Round featuring four yellow duck-shaped moulded plastic seats with blue saddle details, red beaks, black handles, and a blue powder-coated circular metal frame with central rotating support. Size: 5 × 5 × 2.5 feet.",
    image: "/at/p-duck-merry-go-round.jpg",
  },
  "revolving-platform": {
    ref: "AT-PG-29",
    area: "4 feet and 5 feet diameter",
    users: "Multi-user",
    focus: "Size: 4 ft & 5 ft diameter · Revolving deck",
    description:
      "Revolving Platform featuring a glossy red circular rotating powder-coated metal deck, lime-green tubular metal handrails, and a central rotating mechanism. Available in 4 feet and 5 feet diameters.",
    image: "/at/p-revolving-platform.jpg",
  },
  "horse-merry-go-round": {
    ref: "AT-PG-30",
    area: "4 feet and 5 feet diameter",
    users: "3 seats",
    focus: "Size: 4 ft & 5 ft diameter · Horse seats",
    description:
      "Horse Merry-Go-Round featuring glossy yellow, red, and beige horse-shaped seats with blue saddle details, blue tubular metal safety handles, and a circular purple rotating platform. Available in 4 feet and 5 feet diameters.",
    image: "/at/p-horse-merry-go-round.jpg",
  },
  "4-seater-merry-go-round": {
    ref: "AT-PG-31",
    area: "4 × 4 × 2.5 Feet",
    users: "4 seats",
    focus: "Size: 4 × 4 × 2.5 Feet · 4 seats",
    description:
      "4 Seater Merry-Go-Round featuring four red glossy moulded plastic seats, purple tubular metal safety rails, teal-green radial metal support structure, and a central rotating mechanism with bolted floor mounting. Size: 4 × 4 × 2.5 feet.",
    image: "/at/p-4-seater-merry-go-round.jpg",
  },
  "6-seater-merry-go-round": {
    ref: "AT-PG-32",
    area: "5 × 5 × 2.5 Feet",
    users: "6 seats",
    focus: "Size: 5 × 5 × 2.5 Feet · 6 seats",
    description:
      "6 Seater Merry-Go-Round featuring alternating yellow and green moulded plastic seats, blue safety handles, a blue powder-coated radial frame, and a heavy-duty black central metal support. Size: 5 × 5 × 2.5 feet.",
    image: "/at/p-6-seater-merry-go-round.jpg",
  },
  "net-climber": {
    ref: "AT-PG-33",
    area: "7 × 7.5 Feet",
    focus: "Size: 7 × 7.5 Feet · Vertical rope-net climber",
    description:
      "Net Climber featuring interconnected horizontal and vertical ropes with red spherical junction connectors, heavy-duty brown and red powder-coated metal support posts, and bolted base plates. Size: 7 × 7.5 feet.",
    image: "/at/p-net-climber.jpg",
  },
  "rock-climber": {
    ref: "AT-PG-34",
    area: "7 × 3 × 7.5 Feet",
    focus: "Size: 7 × 3 × 7.5 Feet · A-frame double-sided",
    description:
      "Rock Climber featuring an A-frame double-sided climbing unit with a blue inclined climbing wall with moulded holds on one side and a rope-net climbing ladder with red connectors on the other, built on a blue powder-coated metal frame. Size: 7 × 3 × 7.5 feet.",
    image: "/at/p-rock-climber.jpg",
  },
  "loop-rung": {
    ref: "AT-PG-35",
    area: "8 × 2.5 × 7.5 Feet",
    focus: "Size: 8 × 2.5 × 7.5 Feet · Overhead monkey-bar",
    description:
      "Loop Rung featuring a green powder-coated overhead monkey-bar climbing frame, red suspended triangular loop grips, integrated metal side ladder rungs, and ground-fixed bolted base plates. Size: 8 × 2.5 × 7.5 feet.",
    image: "/at/p-loop-rung.jpg",
  },
  "jungle-gym": {
    image: "/at/p-jungle-gym.webp",
    ref: "AT-PG-36",
    area: "6 × 7.5 Feet",
    focus: "Size: 6 × 7.5 Feet · Circular climbing frame",
    description:
      "A circular, multi-level climbing frame with red horizontal circular bars and vertical supports, a blue central metal pole with climbing grips, and orange curved tubular upper handles. Made of powder-coated metal with a glossy, multicolour outdoor-grade finish.",
  },
  "dome-climber": {
    image: "/at/p-dome-climber.webp",
    ref: "AT-PG-37",
    area: "6 × 6 × 4 Feet",
    focus: "Size: 6 × 6 × 4 Feet · Geodesic climbing dome",
    description:
      "A geodesic dome climbing frame made of heavy-duty red and blue metal tubing. Interconnected triangular climbing sections are joined by reinforced metal plates with bolted connections. The frame has a glossy outdoor-grade powder-coated finish.",
  },
  "monkey-bar": {
    image: "/at/p-monkey-bar.webp",
    ref: "AT-PG-38",
    area: "8 × 2.5 × 7.5 Feet",
    focus: "Size: 8 × 2.5 × 7.5 Feet · Overhead climbing ladder",
    description:
      "A rectangular overhead climbing ladder with horizontal rungs and side-access ladder steps. The metal frame has a glossy red powder-coated finish and mounts on four ground-fixed support plates.",
  },
  "snake-climber": {
    image: "/at/p-snake-climber.webp",
    ref: "AT-PG-39",
    area: "8 × 2.5 × 4 Feet",
    focus: "Size: 8 × 2.5 × 4 Feet · Climbing, balance and coordination",
    description:
      "A snake-shaped climbing frame with a continuous curved path of ladder-style rungs. The powder-coated metal frame has yellow curved upper rungs, a purple lower frame, two elevated end sections, and black central support legs. The glossy outdoor-grade finish is designed for outdoor use, and the frame gives children a place to practise climbing, balance and coordination.",
  },
  "horse-spring-rider": {
    image: "/at/p-horse-spring-rider.webp",
    ref: "AT-PG-40",
    area: "2.5 × 1.5 × 3 Feet",
    users: "1 seat",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Single-seater spring rider",
    description:
      "A single-seater horse-shaped rocking rider with a glossy bright yellow moulded plastic body, a blue moulded saddle, and blue tubular metal safety handles. A heavy-duty red metal coil spring connects the body to a black metal mounting plate with bolt holes.",
  },
  "duck-spring-rider": {
    image: "/at/p-duck-spring-rider.webp",
    ref: "AT-PG-41",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Duck-shaped spring rider",
    description:
      "A duck-shaped spring rider with a bright orange rotomoulded plastic body, red side handles, and a glossy, UV-resistant outdoor finish. A heavy-duty red metal coil spring connects the body to a stainless-steel mounting plate with bolt holes.",
  },
  "frog-spring-rider": {
    image: "/at/p-frog-spring-rider.webp",
    ref: "AT-PG-42",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Frog-shaped playground rider",
    description:
      "A frog-shaped playground rider with a bright lime-green moulded plastic body, an integrated overhead grip, large black-and-white eyes, and a glossy outdoor-grade finish. A black metal pedestal supports the body and connects to a heavy-duty metal mounting plate with bolt holes.",
  },
  "seahorse-spring-rider": {
    image: "/at/p-seahorse-spring-rider.webp",
    ref: "AT-PG-43",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Seahorse-shaped spring rider",
    description:
      "A seahorse-shaped spring rider with a bright yellow moulded plastic body, a red side grip, and a glossy outdoor-grade finish. A heavy-duty red metal coil spring connects the body to a black metal mounting plate with bolted fixtures.",
  },
  "puppy-spring-rider": {
    image: "/at/p-puppy-spring-rider.webp",
    ref: "AT-PG-44",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Puppy-shaped spring rider",
    description:
      "A puppy-shaped spring rider with a bright yellow moulded plastic body, black side-mounted hand grips, an integrated moulded saddle, and a glossy outdoor-grade finish. A heavy-duty brown metal coil spring connects the body to a dark brown square metal mounting plate secured with bolts.",
  },
  "tiger-spring-rider": {
    image: "/at/p-tiger-spring-rider.webp",
    ref: "AT-PG-45",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Tiger-shaped spring rider",
    description:
      "A tiger-shaped spring rider with an orange-red moulded plastic body, red side-mounted grips, an integrated moulded saddle, and a glossy outdoor-grade finish. A heavy-duty metal coil spring connects the body to a black square metal mounting plate secured with bolts.",
  },
  "fish-spring-rider": {
    image: "/at/p-fish-spring-rider.webp",
    ref: "AT-PG-46",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Fish-shaped spring rider",
    description:
      "A fish-shaped spring rider with a deep blue moulded plastic body, moulded fins and tail, a decorative eye, and a glossy outdoor-grade finish. A heavy-duty red metal coil spring connects the body to a square metal mounting plate secured with bolts.",
  },
  "car-spring-rider": {
    image: "/at/p-car-spring-rider.webp",
    ref: "AT-PG-47",
    area: "2.5 × 1.5 × 3 Feet",
    focus: "Size: 2.5 × 1.5 × 3 Feet · Car-shaped spring rider",
    description:
      "A car-shaped spring rider with a bright blue moulded plastic body, a red rear-mounted safety grip, four black moulded wheels, and a glossy outdoor-grade finish. A heavy-duty black metal coil spring connects the body to a black square metal mounting plate secured with bolts.",
  },
  "multi-play-station-ati-mps-01": {
    dimensions: "12.5 × 6 × 9.5 ft",
    safePlayArea: "14 × 8 ft",
    photos: [
      "/at/p-multi-play-station-ati-mps-01-1.webp",
      "/at/p-multi-play-station-ati-mps-01-2.webp",
      "/at/p-multi-play-station-ati-mps-01-3.webp",
      "/at/p-multi-play-station-ati-mps-01-4.webp",
    ],
  },
  "multi-play-station-ati-mps-02": {
    dimensions: "22.1 × 11.3 × 10.5 ft",
    safePlayArea: "15 × 11.66 ft",
    description:
      "A multi-play station with a blue-and-green enclosed tube slide, a red spiral slide, a staircase with yellow railings, and palm, flower and butterfly decorations.",
    photos: [
      "/at/p-multi-play-station-ati-mps-02-1.webp",
      "/at/p-multi-play-station-ati-mps-02-2.webp",
      "/at/p-multi-play-station-ati-mps-02-3.webp",
      "/at/p-multi-play-station-ati-mps-02-4.webp",
    ],
  },
  "multi-play-station-ati-mps-03": {
    dimensions: "28.6 × 12.4 × 16.8 ft",
    safePlayArea: "32 × 14 ft",
    description:
      "Two elevated play towers with decorative canopies and twin multicoloured wavy slides. The station features blue arched entrances, an orange climbing panel, and yellow safety railings.",
    photos: [
      "/at/p-multi-play-station-ati-mps-03-1.webp",
      "/at/p-multi-play-station-ati-mps-03-2.webp",
      "/at/p-multi-play-station-ati-mps-03-3.webp",
      "/at/p-multi-play-station-ati-mps-03-4.webp",
    ],
  },
  "multi-play-station-ati-mps-04": {
    dimensions: "10.55 × 7.94 × 9.84 ft",
    safePlayArea: "13 × 10 ft",
    description:
      "An outdoor children’s play station with green moulded steps leading to a raised platform. A yellow arch opens onto a matching wavy slide. Red and yellow panels frame the platform, with a green palm and a red canopy above.",
    photos: [
      "/at/p-multi-play-station-ati-mps-04-1.webp",
      "/at/p-multi-play-station-ati-mps-04-2.webp",
      "/at/p-multi-play-station-ati-mps-04-3.webp",
      "/at/p-multi-play-station-ati-mps-04-4.webp",
    ],
  },
  "multi-play-station-ati-mps-05": {
    dimensions: "14.83 × 14.60 × 10.5 ft",
    safePlayArea: "18 × 15 ft",
    description:
      "A multi-activity playground with a double-lane slide, two swing seats suspended on yellow chains, a yellow access ladder, and a tic-tac-toe panel. The cream frame is paired with red, blue and yellow plastic components.",
    photos: [
      "/at/p-multi-play-station-ati-mps-05-1.webp",
      "/at/p-multi-play-station-ati-mps-05-2.webp",
      "/at/p-multi-play-station-ati-mps-05-3.webp",
    ],
  },
  "multi-play-station-ati-mps-06": {
    dimensions: "28 × 10.8 × 12.66 ft",
    safePlayArea: "31 × 13 ft",
    description:
      "A multi-activity play station with a red spiral slide, a green double-lane slide, a blue single-lane slide, and two swings suspended on yellow chains. The raised platforms feature a staircase with yellow railings, a tic-tac-toe panel, a leafy canopy, and flower and palm decorations.",
    photos: [
      "/at/p-multi-play-station-ati-mps-06-1.webp",
      "/at/p-multi-play-station-ati-mps-06-2.webp",
      "/at/p-multi-play-station-ati-mps-06-3.webp",
    ],
  },
  "multi-play-station-ati-mps-07": {
    dimensions: "13.52 × 6.49 × 9.84 ft",
    safePlayArea: "15 × 9 ft",
    description:
      "An elevated brown play platform with yellow safety railings, a red double slide, and an orange character activity panel. A green palm canopy and a yellow decorative canopy sit above the platform, with blue, yellow and red spinning play elements alongside.",
    photos: [
      "/at/p-multi-play-station-ati-mps-07-1.webp",
      "/at/p-multi-play-station-ati-mps-07-2.webp",
      "/at/p-multi-play-station-ati-mps-07-3.webp",
    ],
  },
  "multi-play-station-ati-mps-08": {
    dimensions: "23 × 11.15 × 10.5 ft",
    safePlayArea: "25 × 12 ft",
    description:
      "A green staircase leads to elevated brown play platforms linked by a yellow fish-themed bridge. The station features a multicoloured tube slide, an orange double slide, a palm canopy, and flower and bee decorations.",
    photos: [
      "/at/p-multi-play-station-ati-mps-08-1.webp",
      "/at/p-multi-play-station-ati-mps-08-2.webp",
      "/at/p-multi-play-station-ati-mps-08-3.webp",
    ],
  },
  "multi-play-station-ati-mps-09": {
    dimensions: "24 × 21 × 16.5 ft",
    safePlayArea: "26 × 24 ft",
    description:
      "A covered play tower with a green roof, a staircase with yellow railings, and green moulded steps. The station includes a multicoloured open slide, a green-and-yellow enclosed spiral slide, a yellow double slide, and an orange character panel.",
    photos: [
      "/at/p-multi-play-station-ati-mps-09-1.webp",
      "/at/p-multi-play-station-ati-mps-09-2.webp",
      "/at/p-multi-play-station-ati-mps-09-3.webp",
    ],
  },
  "multi-play-station-ati-mps-10": {
    dimensions: "27 × 24 × 17 ft",
    safePlayArea: "30 × 27 ft",
    description:
      "A multilevel play tower with a green-and-yellow canopy and a staircase with yellow railings. The station includes an orange open slide, an orange-and-yellow enclosed spiral slide, a green-and-yellow open slide, character panels, and a row of suspended stepping pods.",
    image: "/at/p-multi-play-station-ati-mps-10.webp",
  },
};

const META: Record<string, { type: GymType; users?: string; focus: string }> = {
  "outdoor-double-lat-pulldown-machine": { type: "Strength", users: "2 users", focus: "Back width · Arm strength · Posture" },
  "dual-seated-chest-press-bench-press-station": { type: "Strength", users: "2 users", focus: "Upper-body push · Chest" },
  "dual-seated-leg-press-squat-push-station": { type: "Strength", users: "2 users", focus: "Lower body · Strength & tone" },
  "outdoor-dual-height-pull-up-bars": { type: "Calisthenics", focus: "Upper-body pull · Spinal decompression" },
  "outdoor-double-ski-walker-air-strider": { type: "Cardio", users: "2 users", focus: "Full-body cardio" },
  "outdoor-ground-parallel-bars-calisthenics-dip-bars": { type: "Calisthenics", focus: "Upper body · Core · Mobility" },
  "dual-station-abdominal-bench-curved-sit-up-board": { type: "Calisthenics", users: "2 users", focus: "Core · Abdominals" },
  "outdoor-fitness-stepper-machine": { type: "Cardio", focus: "Lower body · Stamina" },
  "outdoor-rowing-machine": { type: "Strength", focus: "Back · Shoulders · Arms · Core" },
  "outdoor-parallel-bars-station-dual-dip-station": { type: "Calisthenics", users: "Multi-user", focus: "Upper body · Core" },
  "outdoor-elliptical-cross-trainer-ski-stepper": { type: "Cardio", focus: "Full-body cardio" },
  "outdoor-double-shoulder-wheel-tai-chi-wheel": { type: "Mobility", users: "2 users", focus: "Flexibility · Joint mobility" },
  "horse-riding-machine-body-rider": { type: "Strength", focus: "Full-body compound movement" },
  "standing-waist-twister-3-station-rotator": { type: "Mobility", users: "3 users", focus: "Core · Balance · Spine flexibility" },
  "single-air-walker-air-strider": { type: "Cardio", users: "1 user", focus: "Low-impact cardio · Legs" },
  "outdoor-double-air-walker-surfboard-station-2": { type: "Cardio", users: "2 users", focus: "Low-impact cardio · Lower body" },
};

const originalProducts: Product[] = RAW_PRODUCTS.map((r) => {
  const [title, ...rest] = r.name.split("/").map((s) => s.trim());
  const meta = META[r.slug] ?? { type: "Strength" as GymType, focus: "" };
  return {
    slug: r.slug.replace(/-2$/, ""),
    name: r.name.replace(/\s*\/\s*/g, " / "),
    title,
    aka: rest.length ? rest.join(" / ") : undefined,
    ref: r.ref,
    description: r.paragraphs.join(" "),
    type: meta.type,
    users: meta.users,
    focus: meta.focus,
    image: `/at/p-${r.slug}.webp`,
    category: "outdoor-gym",
  };
});

const catalogueProducts: Product[] = catalogue.map(item => {
  const original = originalProducts.find(product => product.slug === item.slug);
  const photos = item.photos.map(id => `/catalogue-2025/${id}.webp`);
  const meta = CATALOGUE_META[item.slug];
  if (original) {
    const gallery = meta?.photos ?? (meta?.image ? [meta.image] : [original.image, ...photos]);
    return {
      ...original,
      ...meta,
      name: item.name,
      title: item.name,
      aka: original.name,
      image: gallery[0],
      photos: gallery,
    };
  }
  const gallery = meta?.photos ?? (meta?.image ? [meta.image] : photos);
  return {
    slug: item.slug,
    name: item.name,
    title: item.name,
    category: item.category,
    ref: meta?.ref ?? item.name.match(/ATI-[A-Z]+-\d+/)?.[0] ?? `ATI 2025 · p. ${item.page}`,
    description: meta?.description ?? "",
    users: meta?.users,
    area: meta?.area,
    dimensions: meta?.dimensions,
    safePlayArea: meta?.safePlayArea,
    focus: meta?.focus ?? "",
    image: gallery[0],
    photos: gallery,
  };
});

export const PRODUCTS = [
  ...originalProducts.map(original => catalogueProducts.find(item => item.slug === original.slug) ?? original),
  ...catalogueProducts.filter(item => !originalProducts.some(original => original.slug === item.slug)),
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/* ------------------------------------------------------------ categories */
export type Category = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  items: string[];
  bg: string;
  tile: string;
  productCount: number;
};

const tile = (n: number) => `/at/cat-${String(n).padStart(2, "0")}.webp`;

const categoryDefinitions = [
  {
    slug: "outdoor-gym",
    name: "Outdoor Gym Equipments",
    short: "Outdoor Gym",
    blurb: "Commercial-grade, body-weight fitness stations for parks, societies and open-air gyms.",
    items: ["Air walkers & ski walkers", "Chest, leg & lat press stations", "Shoulder wheels & twisters", "Horse riders & rowers"],
    bg: "var(--color-mint)",
    tile: tile(1),
  },
  {
    slug: "multi-play-stations",
    name: "Multi Play Stations",
    short: "Multi Play",
    blurb: "Modular play towers combining slides, climbers, bridges and roofs — configured for your site.",
    items: ["3-in-1 tube slide stations", "3-in-1 multiplay hut stations", "Tower & bridge combinations", "Custom themed stations"],
    bg: "var(--color-blush)",
    tile: tile(2),
  },
  {
    slug: "playground-equipment",
    name: "Play Ground Equipments",
    short: "Playground",
    blurb: "Classic playground favourites in FRP and powder-coated steel, built for daily public use.",
    items: ["Spring riders", "Seesaws — 2 & 4 seater", "Revolving platforms", "Merry-go-rounds & FRP slides"],
    bg: "var(--color-peach)",
    tile: tile(3),
  },
  {
    slug: "specially-abled-gym",
    name: "Specially Abled Outdoor Gym",
    short: "Accessible Gym",
    blurb: "Wheelchair-accessible fitness stations designed for rehabilitation and inclusive public spaces.",
    items: ["Arm strengtheners", "Shoulder wheels", "Wheelchair-accessible chest press", "Arm stretcher & overhead wheel"],
    bg: "var(--color-sky)",
    tile: tile(4),
  },
  {
    slug: "specially-abled-play",
    name: "Specially Abled Playground Items",
    short: "Inclusive Play",
    blurb: "Inclusive play equipment that lets every child join in — wheelchair users included.",
    items: ["Wheelchair-accessible merry-go-round", "Inclusive swings", "Ground-level play panels"],
    bg: "var(--color-blush)",
    tile: tile(5),
  },
  {
    slug: "crossfit-rigs",
    name: "CrossFit Rigs",
    short: "CrossFit Rigs",
    blurb: "Heavy-duty functional training rigs for gyms, academies, campuses and outdoor fitness zones.",
    items: ["Hard core CrossFit rig", "Commando rig", "Big CrossFit rig", "Tyre flip stations"],
    bg: "var(--color-butter)",
    tile: tile(6),
  },
  {
    slug: "climbing-walls",
    name: "Climbing Walls / Jungle Gyms",
    short: "Climbing Walls",
    blurb: "Indoor and outdoor climbing walls, holds and jungle gyms that build strength and confidence.",
    items: ["Indoor rock climbing walls", "Rock climbing holds", "Playground bridge ladders", "Jungle gym frames"],
    bg: "var(--color-aqua)",
    tile: tile(7),
  },
  {
    slug: "sensory-musical",
    name: "Sensory & Musical Play Equipment",
    short: "Sensory Play",
    blurb: "Interactive sensory panels and outdoor musical instruments for imaginative, inclusive play.",
    items: ["Playground congo drum 4-in-1", "Sensory activity panels", "Musical play panels"],
    bg: "var(--color-blush)",
    tile: tile(8),
  },
  {
    slug: "park-benches",
    name: "Park Benches",
    short: "Park Benches",
    blurb: "Durable benches and garden furniture that complete parks, campuses and society gardens.",
    items: ["Garden benches", "Garden furniture", "Centre-pole umbrellas"],
    bg: "var(--color-mint)",
    tile: tile(9),
  },
  {
    slug: "family-swings",
    name: "Family Swings",
    short: "Swings",
    blurb: "Arc, A-type and circular swings for children and families, with seats to client choice.",
    items: ["Four-seater arc swing", "A-type four-seater swing", "Circular 4-seater swing", "Hanging basket swing"],
    bg: "var(--color-peach)",
    tile: tile(10),
  },
  {
    slug: "flooring",
    name: "Flooring Solutions",
    short: "Flooring",
    blurb: "Shock-absorbing rubber tiles and turf that make gyms and play areas safer underfoot.",
    items: ["Rubber gym floor tiles", "Playground safety surfacing", "Artificial multi-sports turf 15 mm"],
    bg: "var(--color-sky)",
    tile: tile(11),
  },
  {
    slug: "dustbins",
    name: "Dustbins",
    short: "Dustbins",
    blurb: "FRP dustbins and segregation stations for clean, well-kept public spaces.",
    items: ["FRP dustbins", "Dry / wet waste segregation stations"],
    bg: "var(--color-butter)",
    tile: tile(12),
  },
  {
    slug: "soft-play",
    name: "Soft Play Solutions",
    short: "Soft Play",
    blurb: "Padded indoor soft play zones and ball pools for play schools, malls and family centres.",
    items: ["Indoor soft play zones", "Ball pools", "Toddler play blocks"],
    bg: "var(--color-blush)",
    tile: tile(13),
  },
  {
    slug: "indoor-play",
    name: "Indoor Play Equipments",
    short: "Indoor Play",
    blurb: "Indoor multi play stations, slides and riders for schools, clubhouses and play zones.",
    items: ["Indoor multi play stations", "Indoor slides", "Spring riders & play mats"],
    bg: "var(--color-mint)",
    tile: tile(14),
  },
];

const productCounts = new Map<string, number>();
for (const product of PRODUCTS) {
  productCounts.set(product.category, (productCounts.get(product.category) ?? 0) + 1);
}

export const CATEGORIES: Category[] = categoryDefinitions
  .map(category => ({ ...category, productCount: productCounts.get(category.slug) ?? 0 }))
  .filter(category => category.productCount > 0);

export const BANNERS = categoryBanners
  .filter(banner => productCounts.has(banner.category))
  .map(banner => ({ ...banner, to: `/equipment?cat=${banner.category}` }));

export const savedCategoryBySlug = (slug: string) =>
  categoryDefinitions.find(category => category.slug === slug);

export const categoryBySlug = (slug: string | null | undefined) =>
  CATEGORIES.find((c) => c.slug === slug);

/* ------------------------------------------------------------ solutions */
export type Solution = {
  slug: string;
  label: string;
  title: string;
  cardText: string;
  blurb: string;
  points: { title: string; text: string }[];
  image: string;
  cats: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "parks",
    label: "For Parks",
    title: "Outdoor fitness and play planned around the park",
    cardText: "Fitness and play zones that follow paths and green spaces.",
    blurb: "Fit fitness stations, play areas and seating into the landscape. Share your pathways, trees and available space so we can plan around what is already there.",
    points: [
      { title: "Follow existing paths", text: "Place fitness stations along the walking route or group them where visitors already stop." },
      { title: "Separate fitness and play", text: "Allow room around each activity and keep busy routes clear of moving equipment." },
      { title: "Plan for the landscape", text: "Show us existing trees, slopes and drainage so the layout can account for them." },
    ],
    image: "/at/park-drone-loop.jpg",
    cats: ["outdoor-gym", "playground-equipment", "family-swings", "park-benches", "flooring"],
  },
  {
    slug: "schools",
    label: "For Schools",
    title: "School playgrounds and activity zones",
    cardText: "Playgrounds and activity zones for different age groups.",
    blurb: "Plan separate areas for active play, climbing and quieter activities. Start with pupil ages, the number of children using the space at recess and how staff supervise it.",
    points: [
      { title: "Match play to age groups", text: "Choose slides, swings and climbing equipment around the ages and abilities of your pupils." },
      { title: "Keep supervision clear", text: "Plan sightlines, circulation and access around the areas pupils use most." },
      { title: "Allow for surfacing", text: "Leave space around equipment and confirm the surface requirements for each model before installation." },
    ],
    image: "/at/solution-photo-schools.webp",
    cats: ["multi-play-stations", "playground-equipment", "climbing-walls", "sensory-musical", "soft-play", "flooring"],
  },
  {
    slug: "communities",
    label: "For Societies",
    title: "Compact recreation for residential societies",
    cardText: "Compact play and fitness areas for shared courtyards.",
    blurb: "Make room for children’s play, everyday exercise and seating in a shared courtyard or garden. We can help you choose equipment that fits the footprint while keeping access routes clear.",
    points: [
      { title: "Work with the available footprint", text: "Share dimensions, entrances and existing features so we can recommend a compact equipment mix." },
      { title: "Make room for different residents", text: "Set children’s play apart from fitness stations and provide somewhere for families to sit nearby." },
      { title: "Plan installation access", text: "Confirm delivery routes, permitted working hours and where installers can stage materials." },
    ],
    image: "/at/solution-photo-communities.webp",
    cats: ["family-swings", "playground-equipment", "outdoor-gym", "multi-play-stations", "park-benches", "flooring"],
  },
  {
    slug: "institutions",
    label: "For Public Spaces",
    title: "Outdoor equipment for busy public spaces",
    cardText: "Durable, serviceable equipment for busy shared sites.",
    blurb: "Equip municipal grounds, campuses and other high-traffic sites for daily use. Plan for peak visitor numbers, accessibility and routine upkeep from the start.",
    points: [
      { title: "Plan for peak use", text: "Group complementary stations and allow space for waiting without blocking access routes." },
      { title: "Consider accessible equipment", text: "Review approach space, surfaces and station choices with the people who will use the site." },
      { title: "Make upkeep manageable", text: "Ask about inspection schedules, replacement parts and how to identify each installed model." },
    ],
    image: "/at/gallery-fitness-trail.jpg",
    cats: ["outdoor-gym", "specially-abled-gym", "climbing-walls", "park-benches", "flooring", "dustbins"],
  },
];

export const solutionBySlug = (slug: string | undefined) =>
  SOLUTIONS.find((s) => s.slug === slug);

/* ------------------------------------------------------------ company */
export const VALUES = [
  {
    n: "01",
    title: "Innovation",
    text: "We continuously refine our designs using durable materials and modern manufacturing methods, staying ahead of evolving safety standards and community fitness needs.",
  },
  {
    n: "02",
    title: "Reliable",
    text: "Every product is built from powder-coated steel designed to withstand sun, rain and heavy daily use — season after season.",
  },
  {
    n: "03",
    title: "Built to last",
    text: "Before any product leaves our facility it passes multiple quality checks — from weld strength to weather resistance.",
  },
  {
    n: "04",
    title: "Safety focused",
    text: "Rounded edges, non-slip surfaces and tested load limits, so children and adults alike can use our equipment with confidence.",
  },
];

export const STATS = [
  { value: "2018", label: "Established in Ghaziabad" },
  { value: "14", label: "Product categories" },
  { value: "8+", label: "Export countries" },
  { value: "ISO", label: "14001 certified" },
];

export const CERTS = [
  { title: "ISO 14001", text: "Environmental management system" },
  { title: "DIN 79000", text: "Certificate of compliance" },
  { title: "MSME · Udyam", text: "Registered enterprise, Govt. of India" },
  { title: "IEC Registered", text: `Import Export Code ${"ABNFA1008Q"}` },
];

export const MARKETS = [
  "United States",
  "United Arab Emirates",
  "Saudi Arabia",
  "Canada",
  "Nepal",
  "Singapore",
  "Indonesia",
  "South Africa",
];
