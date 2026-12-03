import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo";

import ServicePage from "@/components/ServicePage";
import { services } from "@/components/services";
import { reviews } from "@/components/reviews";

export const metadata: Metadata = pageMetadata("/siding-exteriors", "Siding & Exterior Finishes in Nashville | JP Pro Services", "Vinyl, fiber cement and board-and-batten siding, soffit, fascia and trim for homes within 50 miles of Nashville, with a 2-year labor warranty.");

export default function Page() {
  return (
    <ServicePage
      path="/siding-exteriors"
      review={reviews.siding}
      name="Siding & Exterior Finishes"
      headline="Siding & Exteriors That Protect Your Home"
      intro="Siding and exterior finishes for homeowners within 50 miles of Nashville."
      heroImage={{ src: "/images/siding/board-batten-gable-hero.jpg", alt: "Board-and-batten siding on a gable above brick" }}
      offerings={[
        { title: "Siding", text: "Vinyl, fiber cement and board-and-batten siding, new or replacement." },
        { title: "Siding repair", text: "Damaged or loose panels replaced and matched to the rest of your home." },
        { title: "Soffit and fascia", text: "New soffit and fascia that close up the roof edge and keep pests out." },
        { title: "Trim and exterior finishes", text: "Window and door trim and the finish work that completes your siding project." },
      ]}
      products={["Vinyl siding", "Fiber cement siding", "Board-and-batten siding", "Materials chosen with you during your free estimate"]}
      warranty={[
        { label: "Labor", value: "2 years" },
        { label: "Materials", value: "Per manufacturer" },
      ]}
      gallery={[
        { src: "/images/siding/board-batten-rear.jpg", alt: "Board-and-batten gable siding above brick" },
        { src: "/images/siding/board-batten-dormer.jpg", alt: "Board-and-batten siding on a dormer" },
        { src: "/images/siding/siding-install.jpg", alt: "Crew member installing gable siding from a ladder" },
      ]}
      related={[
        {
          title: "Other services",
          links: services.filter((s) => s.slug !== "siding-exteriors").map((s) => ({ href: `/${s.slug}`, label: s.name })),
        },
      ]}
    />
  );
}
