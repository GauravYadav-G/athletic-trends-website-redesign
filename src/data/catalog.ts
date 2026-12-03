import { RAW_PRODUCTS } from "./products.gen";
import banner1 from "../assets/at/banner-1.webp";
import banner2 from "../assets/at/banner-2.webp";
import banner3 from "../assets/at/banner-3.webp";
import logoImg from "../assets/at/logo.webp";

const productImgs = import.meta.glob("../assets/at/p-*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const catImgs = import.meta.glob("../assets/at/cat-*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const solImgs = import.meta.glob("../assets/at/sol-*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export const LOGO = logoImg;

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
export const BANNERS = [
  {
    img: banner1,
    alt: "Fun for kids — colourful multi play station with slides",
    cta: "Explore Multi Play Stations",
    to: "/shop?cat=multi-play-stations",
    pos: { left: "8.5%", bottom: "8%" },
  },
  {
    img: banner2,
    alt: "Play beyond limits — inclusive wheelchair swing in a park",
    cta: "Explore Inclusive Play",
    to: "/shop?cat=specially-abled-play",
    pos: { left: "63.5%", bottom: "8%" },
  },
  {
    img: banner3,
    alt: "Stay active together — children playing outdoors",
    cta: "Explore Outdoor Gyms",
    to: "/shop?cat=outdoor-gym",
    pos: { left: "63.5%", bottom: "8%" },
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
  type: GymType;
  users?: string;
  focus: string;
  image: string;
  category: "outdoor-gym";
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

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((r) => {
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
    image: productImgs[`../assets/at/p-${r.slug}.webp`],
    category: "outdoor-gym",
  };
});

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
  hasProducts?: boolean;
};

const tile = (n: number) => catImgs[`../assets/at/cat-${String(n).padStart(2, "0")}.webp`];

export const CATEGORIES: Category[] = [
  {
    slug: "outdoor-gym",
    name: "Outdoor Gym Equipments",
    short: "Outdoor Gym",
    blurb: "Commercial-grade, body-weight fitness stations for parks, societies and open-air gyms.",
    items: ["Air walkers & ski walkers", "Chest, leg & lat press stations", "Shoulder wheels & twisters", "Horse riders & rowers"],
    bg: "var(--color-mint)",
    tile: tile(1),
    hasProducts: true,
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

export const categoryBySlug = (slug: string | null | undefined) =>
  CATEGORIES.find((c) => c.slug === slug);

/* ------------------------------------------------------------ solutions */
export type Solution = {
  slug: string;
  label: string;
  title: string;
  blurb: string;
  points: string[];
  image: string;
  cats: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "parks",
    label: "For Parks",
    title: "Outdoor gyms & play areas for public parks",
    blurb:
      "Weatherproof stations for municipal parks, walking tracks and green spaces — engineered for heavy daily use by every age group.",
    points: ["Multi-station outdoor gym layouts", "Playgrounds, swings & benches", "Safety flooring & dustbins"],
    image: solImgs["../assets/at/sol-parks.webp"],
    cats: ["outdoor-gym", "playground-equipment", "family-swings", "park-benches", "flooring", "dustbins"],
  },
  {
    slug: "schools",
    label: "For Schools",
    title: "Safe, colourful play for every campus",
    blurb:
      "Multi play stations, climbing walls and sensory play — designed with rounded edges and non-slip surfaces so children can play with confidence.",
    points: ["Age-appropriate play stations", "Climbing & sensory play", "Indoor & soft play zones"],
    image: solImgs["../assets/at/sol-schools.webp"],
    cats: ["multi-play-stations", "playground-equipment", "climbing-walls", "sensory-musical", "soft-play", "flooring"],
  },
  {
    slug: "institutions",
    label: "For Institutions",
    title: "Inclusive fitness for hospitals, universities & campuses",
    blurb:
      "Wheelchair-accessible gyms, rehabilitation-friendly stations and CrossFit rigs for hospitals, universities, corporates and government bodies.",
    points: ["Specially abled outdoor gyms", "Inclusive playground items", "Functional training rigs"],
    image: solImgs["../assets/at/sol-institutions.webp"],
    cats: ["specially-abled-gym", "specially-abled-play", "outdoor-gym", "crossfit-rigs", "park-benches", "flooring"],
  },
  {
    slug: "communities",
    label: "For Communities",
    title: "Amenities that bring residents together",
    blurb:
      "Complete outdoor gym and kids' play zones for residential societies, townships and builders — from layout and manufacturing through to installation.",
    points: ["Society gym & play zones", "Clubhouse indoor play", "Turnkey layout to installation"],
    image: solImgs["../assets/at/sol-communities.webp"],
    cats: ["outdoor-gym", "multi-play-stations", "family-swings", "indoor-play", "park-benches", "flooring"],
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
