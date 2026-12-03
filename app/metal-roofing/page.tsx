import type { Metadata } from "next";

import ServicePage from "@/components/ServicePage";
import { pageMetadata } from "@/components/seo";
import { roofingPages, secondaryRoofingPages } from "@/components/services";

export const metadata: Metadata = pageMetadata(
  "/metal-roofing",
  "Metal Roofing in Nashville | JP Pro Services",
  "Standing seam and metal panel roofs installed and repaired for homes and businesses within 50 miles of Nashville, with a 5-year labor warranty.",
);

export default function Page() {
  return (
    <ServicePage
      path="/metal-roofing"
      name="Metal Roofing"
      headline="Metal Roofing Done Right"
      intro="Metal roof installation and repair for homes and businesses within 50 miles of Nashville."
      heroImage={null}
      offerings={[
        { title: "Standing seam roofs", text: "Clean, continuous seams with hidden fasteners, for a clean, modern look." },
        { title: "Metal panel roofs", text: "Exposed-fastener panels for homes, garages, barns and outbuildings." },
        { title: "Porches and accents", text: "Metal roofs over porches, bay windows and patio covers, paired with your shingle roof." },
        { title: "Metal roof repair", text: "Leaks, loose fasteners and flashing on existing metal roofs." },
      ]}
      products={["Metal roofing panels and trim, chosen with you during your free estimate"]}
      warranty={[
        { label: "Labor", value: "5 years" },
        { label: "Materials", value: "Per manufacturer" },
      ]}
      gallery={[]}
      related={[
        { title: "More roofing", links: [{ href: "/roofing-gutters", label: "All Roofing & Gutters" }, ...roofingPages.filter((l) => l.href !== "/metal-roofing")] },
        { title: "Also available", links: secondaryRoofingPages.filter((l) => l.href !== "/metal-roofing") },
      ]}
    />
  );
}
