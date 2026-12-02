import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo";

import ServicePage from "@/components/ServicePage";
import { reviews } from "@/components/reviews";
import { roofingPages, secondaryRoofingPages } from "@/components/services";

export const metadata: Metadata = pageMetadata("/roofing-gutters", "Roofing & Gutters in Nashville | JP Pro Services", "Roof replacement, roof repair and gutters near Nashville. GAF certified, with a 5-year labor and 50-year materials warranty.");

const drone = (name: string, alt: string) => ({ src: `/images/roofing/roof-2026-11-${name}.jpg`, alt });

export default function Page() {
  return (
    <ServicePage
      path="/roofing-gutters"
      review={reviews.roof}
      name="Roofing & Gutters"
      headline="Roofing & Gutters Done Right"
      intro="Roof replacement, roof repair and gutters for homeowners within 50 miles of Nashville, installed by a GAF certified contractor."
      heroImage={drone("hero", "Aerial view of a brick home with a new dark gray shingle roof")}
      offerings={[
        { title: "Roof replacement", text: "Full tear-off and a new roof with GAF materials, with a written estimate before work begins." },
        { title: "Roof repair", text: "Leaks, missing shingles and flashing. Fast scheduling for storm damage and leak repairs." },
        { title: "Roof inspections", text: "We check your roof, flashing and vents and tell you what it needs, as part of your free estimate." },
        { title: "Gutters", text: "Seamless aluminum and copper gutters and downspouts, new or replacement." },
        { title: "Gutter guards", text: "Guards that keep leaves and debris out of your gutters." },
        { title: "Roof types", text: "GAF asphalt shingles, metal roofs and flat roofs (TPO, EPDM rubber and PVC), for homes and businesses." },
      ]}
      products={["GAF roofing systems, installed by a GAF certified contractor", "Metal roofing", "TPO, EPDM rubber and PVC flat roofing", "Seamless aluminum and copper gutters, downspouts and gutter guards"]}
      warranty={[
        { label: "Labor", value: "5 years" },
        { label: "Materials", value: "50 years" },
      ]}
      gallery={[
        drone("front-angle", "Front of a two-story home with a new shingle roof"),
        drone("rear", "Rear view of a home with a new roof and patio"),
        drone("top-down", "Top-down view of a finished shingle roof"),
        drone("side", "Side view of a home with a new roof"),
        drone("rear-high", "High aerial view of a new roof and backyard"),
        drone("street", "Home with a new roof seen from the street"),
        { src: "/images/roofing/ranch-pool-roof.jpg", alt: "Brick ranch home with a new shingle roof and metal patio cover" },
        { src: "/images/roofing/copper-gutters-side.jpg", alt: "New copper gutters and downspouts on a painted brick home" },
        { src: "/images/roofing/ranch-patio-cover.jpg", alt: "Aerial view of a new roof and patio cover beside a pool" },
        { src: "/images/roofing/copper-gutters-gable.jpg", alt: "Copper gutters along a steep gable roof" },
        { src: "/images/roofing/gutter-install.jpg", alt: "Crew member installing gutters from a ladder" },
        { src: "/images/roofing/ranch-roof-top.jpg", alt: "Top-down view of a new roof on a brick ranch home" },
        { src: "/roof7_3.JPEG", alt: "Brick home with a new architectural shingle roof" },
        { src: "/roof3_1.JPG", alt: "Home with a new roof beside a pool" },
        { src: "/roof4_1.JPG", alt: "Stone and brick home with a dark shingle roof" },
      ]}
      related={[
        { title: "Roofing services", links: roofingPages },
        { title: "Also available", links: secondaryRoofingPages },
      ]}
    />
  );
}
