import type { Metadata } from "next";
import { GalleryGrid } from "@/components/public/gallery-grid";
import { PublicPageHeader } from "@/components/public/page-header";
import { prisma } from "@/lib/db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Galeri",
  description: "Dokumentasi foto dan video kegiatan WAPRES (Wadah Apresiasi Seniman).",
};

export default async function GaleriPage() {
  const items = await prisma.galleryItem.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <PublicPageHeader
        eyebrow="Dokumentasi"
        title="Galeri"
        description="Dokumentasi foto dan video kegiatan WAPRES."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground">Belum ada dokumentasi.</p>
        ) : (
          <GalleryGrid items={items} />
        )}
      </div>
    </div>
  );
}
