export type GalleryItem = {
  src: string;
  alt: string;
  tag: string;
  caption: string;
};

export const GALLERY_TAGS = ["All", "Playgrounds", "Outdoor gyms", "Parks & societies", "Workshop"] as const;

export const GALLERY: GalleryItem[] = [
  {
    src: "/at/gallery-fitness-trail.jpg",
    alt: "Row of outdoor gym stations along a walking path in a park at sunrise",
    tag: "Parks & societies",
    caption: "Park fitness trail",
  },
  {
    src: "/at/blog-school-play.jpg",
    alt: "Children playing on a blue spiral slide and swings in a school ground",
    tag: "Playgrounds",
    caption: "School play zone",
  },
  {
    src: "/at/about-wheel-hub.jpg",
    alt: "Two technicians inspecting the hub of a yellow exercise wheel in the workshop",
    tag: "Workshop",
    caption: "Wheel hub assembly",
  },
  {
    src: "/at/gallery-society.jpg",
    alt: "Outdoor gym and play area inside a residential society with towers behind",
    tag: "Parks & societies",
    caption: "Society amenity",
  },
  {
    src: "/at/about-park-gym.jpg",
    alt: "Adults using blue and yellow outdoor gym stations in a park",
    tag: "Outdoor gyms",
    caption: "Morning session",
  },
  {
    src: "/at/about-play-install.jpg",
    alt: "Fitters fixing the roof of a colourful play tower on a lawn",
    tag: "Playgrounds",
    caption: "Play tower installation",
  },
  {
    src: "/at/blog-powder-coat.jpg",
    alt: "Yellow, blue and green steel frames hanging after powder coating",
    tag: "Workshop",
    caption: "Powder coating line",
  },
  {
    src: "/at/gallery-swing.jpg",
    alt: "Yellow swing seat hanging from galvanised chains",
    tag: "Playgrounds",
    caption: "Swing detail",
  },
  {
    src: "/at/blog-epdm.jpg",
    alt: "Workers laying red and grey rubber safety surfacing beside a slide",
    tag: "Workshop",
    caption: "EPDM safety surfacing",
  },
  {
    src: "/at/gallery-benches.jpg",
    alt: "Park benches and a dustbin along a garden path",
    tag: "Parks & societies",
    caption: "Park furniture",
  },
  {
    src: "/at/blog-inclusive-swing.jpg",
    alt: "A basket swing beside a child in a wheelchair and a parent",
    tag: "Playgrounds",
    caption: "Inclusive basket swing",
  },
  {
    src: "/at/blog-site-plan.jpg",
    alt: "A site plan drawing with a scale ruler and a phone photo of a park",
    tag: "Workshop",
    caption: "Layout planning",
  },
];
