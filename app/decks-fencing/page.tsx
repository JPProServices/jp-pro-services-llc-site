import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo";

import ServicePage from "@/components/ServicePage";
import { services } from "@/components/services";
import { reviews } from "@/components/reviews";

export const metadata: Metadata = pageMetadata("/decks-fencing", "Decks, Fencing & Outdoor Living in Nashville | JP Pro Services", "Wood and composite decks (Trex, TimberTech), fences and screened porches within 50 miles of Nashville. Licensed, insured and bonded, with a 2-year labor warranty.");

export default function Page() {
  return (
    <ServicePage
      path="/decks-fencing"
      review={reviews.deck}
      name="Decks, Fencing & Outdoor Living"
      headline="Decks & Fences Built to Last"
      intro="Wood and composite decks, fences and screened porches for homeowners within 50 miles of Nashville."
      heroImage={{ src: "/images/decks/stained-deck-hero.jpg", alt: "Two-story stained wood deck with stairs on a brick home" }}
      offerings={[
        { title: "Decks", text: "New decks and deck replacements in wood or Trex and TimberTech composite, with stairs and railings." },
        { title: "Deck repair and resurfacing", text: "New boards, railings and stairs for a deck that has seen better days." },
        { title: "Fencing", text: "Wood privacy, vinyl and aluminum fences, new or replacement." },
        { title: "Screened porches", text: "Elevated screened porches with stairs, built onto your home." },
        { title: "Covered patios and pergolas", text: "Shade and shelter for the time you spend outside." },
        { title: "Railings and stairs", text: "Wood, composite and metal railings and new deck stairs." },
      ]}
      products={["Trex decking", "TimberTech decking", "Pressure-treated wood"]}
      warranty={[
        { label: "Labor", value: "2 years" },
        { label: "Materials", value: "Per manufacturer" },
      ]}
      gallery={[
        { src: "/images/decks/stained-deck-aerial.jpg", alt: "Aerial view of a two-story stained deck on a brick home" },
        { src: "/images/decks/screened-porch.jpg", alt: "Elevated screened porch with stairs on a white brick home" },
        { src: "/images/decks/deck-black-balusters.jpg", alt: "New wood deck with black metal balusters" },
        { src: "/images/decks/deck-screened-porch.jpg", alt: "Long wood deck leading to a screened porch" },
        { src: "/images/decks/deck-slat-skirting.jpg", alt: "Raised deck with horizontal slat skirting" },
        { src: "/images/decks/stained-deck-stairs.jpg", alt: "Stained deck stairs and railing from above" },
        { src: "/images/decks/deck-stairs-front.jpg", alt: "New deck with stairs on a yellow-sided home" },
        { src: "/images/decks/screened-porch-aerial.jpg", alt: "Aerial view of a screened porch with a shingle roof" },
        { src: "/images/decks/deck-stairs-porch.jpg", alt: "Deck stairs leading up to a screened porch" },
      ]}
      related={[
        {
          title: "Other services",
          links: services.filter((s) => s.slug !== "decks-fencing").map((s) => ({ href: `/${s.slug}`, label: s.name })),
        },
      ]}
    />
  );
}
