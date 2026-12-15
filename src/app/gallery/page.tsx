import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import GalleryBoard from "@/features/gallery/GalleryBoard";
import { getGallery, getStats } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Screens and demo videos from Rivaldo Rizky Habibie's client, campus, school and design work.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const items = getGallery();
  const stats = getStats();
  return (
    <div className="mx-auto max-w-site px-4 pb-24 sm:px-6">
      <PageHeader eyebrow={`Gallery · ${items.length} items`} title="Screens and recordings, up close.">
        {stats.galleryImages} screenshots and {stats.galleryVideos} demo videos from client systems, campus platforms,
        school builds and design entries. Open any item to see it full size.
      </PageHeader>
      <GalleryBoard items={items} />
    </div>
  );
}
