import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo";

import ServicePage from "@/components/ServicePage";
import { services } from "@/components/services";
import { reviews } from "@/components/reviews";

export const metadata: Metadata = pageMetadata("/remodeling", "Custom Remodeling in Nashville | JP Pro Services", "Kitchen, bathroom and flooring remodeling for homes within 50 miles of Nashville. Free estimates, licensed and insured, with a 2-year labor warranty.");

export default function Page() {
  return (
    <ServicePage
      path="/remodeling"
      review={reviews.remodel}
      name="Custom Remodeling"
      headline="Remodeling Planned Around Your Home"
      intro="Interior remodeling and home improvement projects for homeowners within 50 miles of Nashville."
      heroImage={{ src: "/images/remodel/interiors/black-gold-kitchen.jpg", alt: "Kitchen with black shaker cabinets, gold pulls and a white waterfall island" }}
      offerings={[
        { title: "Kitchens", text: "Cabinets, countertops, backsplash, lighting and fixtures." },
        { title: "Bathrooms", text: "Showers, tubs, tile, vanities and fixtures." },
        { title: "Flooring", text: "Hardwood, luxury vinyl plank and tile flooring." },
        { title: "Interior finishes", text: "Drywall, interior painting and trim carpentry." },
        { title: "Home improvement", text: "Projects planned and finished by a crew led by an owner with 19 years of construction experience." },
        { title: "Free estimate", text: "We walk the space with you and give you an estimate before any work begins." },
      ]}
      products={["Cabinetry, tile, lighting and flooring, chosen with you during your free estimate"]}
      warranty={[
        { label: "Labor", value: "2 years" },
        { label: "Materials", value: "Per manufacturer" },
      ]}
      gallery={[
        { src: "/images/remodel/interiors/black-gold-kitchen.jpg", alt: "Kitchen with black shaker cabinets, gold pulls, crystal pendants and a white waterfall island" },
        { src: "/images/remodel/interiors/dining-room.jpg", alt: "Dining room with a black and wood diagonal accent wall and a crystal chandelier" },
        { src: "/images/remodel/interiors/arched-built-in.jpg", alt: "Wall-to-wall wood built-in with a lit arched niche, floating shelves and a stone-look backsplash" },
        { src: "/images/remodel/interiors/built-in-detail-right.jpg", alt: "Close-up of the built-in's arch trim, lit floating shelves and shaker cabinet doors" },
        { src: "/images/remodel/interiors/arched-hallway.jpg", alt: "Arched barrel-ceiling hallway lined with gold wall sconces" },
        { src: "/images/remodel/interiors/staircase-wainscoting.jpg", alt: "Staircase with oak treads, black metal balusters and picture-frame wall paneling" },
        { src: "/images/remodel/interiors/marble-shower-bathroom.jpg", alt: "Bathroom with marble-look tile and a frameless glass shower with a pebble floor" },
        { src: "/images/remodel/interiors/double-vanity-bathroom.jpg", alt: "Bathroom with a pine plank wall, two wood vessel sinks and black faucets" },
        { src: "/images/remodel/interiors/tub-shower-tile.jpg", alt: "Tub and shower surround in vertical cream tile with a recessed niche and gold fixtures" },
        { src: "/images/remodel/ranch-front-evening-hero.jpg", alt: "Wood-sided ranch home with a lit front porch at dusk" },
        { src: "/images/remodel/sunroom-progress.jpg", alt: "Crew finishing a sunroom with tall windows" },
        { src: "/images/remodel/ranch-porch.jpg", alt: "Wraparound wood porch on a ranch home" },
        { src: "/images/remodel/ranch-side.jpg", alt: "Side view of a wood-sided ranch home with a porch" },
      ]}
      related={[
        {
          title: "Other services",
          links: services.filter((s) => s.slug !== "remodeling").map((s) => ({ href: `/${s.slug}`, label: s.name })),
        },
      ]}
    />
  );
}
