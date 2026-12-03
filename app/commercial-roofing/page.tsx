import type { Metadata } from "next";

import ServicePage from "@/components/ServicePage";
import { pageMetadata } from "@/components/seo";
import { roofingPages, secondaryRoofingPages } from "@/components/services";

export const metadata: Metadata = pageMetadata(
  "/commercial-roofing",
  "Commercial Roofing in Nashville | JP Pro Services",
  "Commercial roof replacement, repair and maintenance within 50 miles of Nashville: TPO, EPDM rubber, PVC, metal and shingle roofs, with free estimates.",
);

export default function Page() {
  return (
    <ServicePage
      path="/commercial-roofing"
      name="Commercial Roofing"
      headline="Commercial Roofing Done Right"
      intro="Roof replacement, repair and maintenance for commercial buildings within 50 miles of Nashville."
      heroImage={null}
      offerings={[
        { title: "Roof replacement", text: "Tear-off and a new roof system, with an estimate before any work begins." },
        { title: "Roof repair", text: "Leaks, open seams, flashing and storm damage." },
        { title: "Inspections and maintenance", text: "Regular checks that catch small problems before they become leaks." },
        { title: "Roof systems", text: "TPO, EPDM rubber, PVC, metal and shingle roofs." },
      ]}
      products={["TPO, EPDM rubber and PVC membranes", "Metal roofing", "GAF shingles for sloped roofs"]}
      warranty={[
        { label: "Labor", value: "5 years" },
        { label: "Materials", value: "Per manufacturer" },
      ]}
      gallery={[]}
      related={[
        { title: "More roofing", links: [{ href: "/roofing-gutters", label: "All Roofing & Gutters" }, ...roofingPages.filter((l) => l.href !== "/commercial-roofing")] },
        { title: "Also available", links: secondaryRoofingPages.filter((l) => l.href !== "/commercial-roofing") },
      ]}
    />
  );
}
