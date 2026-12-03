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
      heroImage={{ src: "/images/remodel/sunroom-side.jpg", alt: "Sunroom with tall windows being finished on a yellow home" }}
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
