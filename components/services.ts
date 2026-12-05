export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  bullets: string[];
  image: { src: string; alt: string } | null;
  warranty: string;
};

// Order matters: roofing, decks and fencing lead the homepage.
export const services: Service[] = [
  {
    slug: "roofing-gutters",
    name: "Roofing & Gutters",
    shortName: "Roofing & Gutters",
    summary: "Roof replacement, roof repair and gutters, installed with GAF materials by a GAF certified contractor.",
    bullets: ["Roof replacement", "Roof repair", "Gutters and gutter guards"],
    image: {
      src: "/images/roofing/roof-2026-11-hero.jpg",
      alt: "Aerial view of a brick home with a new dark gray shingle roof",
    },
    warranty: "5-year labor and 50-year materials warranty",
  },
  {
    slug: "decks-fencing",
    name: "Decks, Fencing & Outdoor Living",
    shortName: "Decks & Fencing",
    summary: "Wood and composite decks, fences and screened porches. Composite decking from Trex and TimberTech.",
    bullets: ["Decks", "Fencing", "Screened porches"],
    image: { src: "/images/decks/stained-deck-hero.jpg", alt: "Two-story stained wood deck with stairs on a brick home" },
    warranty: "2-year labor warranty",
  },
  {
    slug: "siding-exteriors",
    name: "Siding & Exterior Finishes",
    shortName: "Siding & Exteriors",
    summary: "Siding and exterior finishes that protect your home and refresh how it looks from the street.",
    bullets: ["Vinyl, fiber cement and board-and-batten siding", "Siding repair and replacement", "Soffit, fascia and trim"],
    image: { src: "/images/siding/board-batten-gable-hero.jpg", alt: "Board-and-batten siding on a gable above brick" },
    warranty: "2-year labor warranty",
  },
  {
    slug: "remodeling",
    name: "Custom Remodeling",
    shortName: "Remodeling",
    summary: "Interior remodeling and home improvement projects, planned around how you use your home.",
    bullets: ["Kitchens and bathrooms", "Flooring", "Home improvement projects"],
    image: { src: "/images/remodel/interiors/black-gold-kitchen.jpg", alt: "Kitchen with black shaker cabinets, gold pulls and a white waterfall island" },
    warranty: "2-year labor warranty",
  },
];

export const roofingPages = [
  { href: "/roof-replacement", label: "Roof Replacement" },
  { href: "/roof-repair", label: "Roof Repair" },
  { href: "/asphalt-shingles", label: "GAF Asphalt Shingles" },
  { href: "/metal-roofing", label: "Metal Roofing" },
  { href: "/flat-roofing", label: "Flat Roofing" },
];

export const secondaryRoofingPages = [
  { href: "/commercial-roofing", label: "Commercial Roofing" },
  { href: "/storm-damage", label: "Storm Damage & Insurance Claims" },
];

// Roofing dropdown. They don't do tile or slate (that URL redirects).
export const roofingMenu = [
  {
    title: "Roofing services",
    links: [
      { href: "/roof-replacement", label: "Roof Replacement" },
      { href: "/roof-repair", label: "Roof Repair" },
      { href: "/asphalt-shingles", label: "GAF Asphalt Shingles" },
      { href: "/metal-roofing", label: "Metal Roofing" },
      { href: "/flat-roofing", label: "Flat Roofing" },
      { href: "/commercial-roofing", label: "Commercial Roofing" },
      { href: "/storm-damage", label: "Storm Damage & Insurance" },
    ],
  },
];
