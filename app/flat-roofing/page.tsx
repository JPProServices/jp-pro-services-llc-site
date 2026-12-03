import type { Metadata } from "next";

import ServicePage from "@/components/ServicePage";
import { pageMetadata } from "@/components/seo";
import { roofingPages, secondaryRoofingPages } from "@/components/services";

export const metadata: Metadata = pageMetadata(
  "/flat-roofing",
  "Flat Roofing in Nashville | JP Pro Services",
  "TPO, EPDM rubber and PVC flat roofs installed and repaired for homes and businesses within 50 miles of Nashville, with a 5-year labor warranty.",
);

export default function Page() {
  return (
    <ServicePage
      path="/flat-roofing"
      name="Flat Roofing"
      headline="Flat Roofs Done Right"
      intro="Flat and low-slope roofs installed and repaired for homes and businesses within 50 miles of Nashville."
      heroImage={null}
      offerings={[
        { title: "TPO roofing", text: "Single-ply TPO membranes for flat and low-slope roofs." },
        { title: "EPDM rubber roofing", text: "Rubber roofing for flat roofs, porches and garages." },
        { title: "PVC roofing", text: "PVC membranes with heat-welded seams." },
        { title: "Flat roof repair", text: "Leaks, open seams and areas where water collects." },
      ]}
      products={["TPO membranes", "EPDM rubber roofing", "PVC membranes"]}
      warranty={[
        { label: "Labor", value: "5 years" },
        { label: "Materials", value: "Per manufacturer" },
      ]}
      gallery={[]}
      related={[
        { title: "More roofing", links: [{ href: "/roofing-gutters", label: "All Roofing & Gutters" }, ...roofingPages.filter((l) => l.href !== "/flat-roofing")] },
        { title: "Also available", links: secondaryRoofingPages.filter((l) => l.href !== "/flat-roofing") },
      ]}
    />
  );
}
