import type { Metadata } from "next";
import { pageMetadata } from "@/components/seo";
import GalleryClient from './GalleryClient';

export const metadata: Metadata = pageMetadata("/gallery", "Project Gallery | JP Pro Services", "Photos of recent JP Pro Services roofing, deck, siding and remodeling projects around Nashville, from new roofs and copper gutters to decks and porches.");

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function Page() {
  return <GalleryClient />;
}

