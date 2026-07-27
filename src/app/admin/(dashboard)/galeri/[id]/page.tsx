import { notFound } from "next/navigation";
import { updateGalleryItem } from "@/actions/gallery";
import { GalleryForm } from "@/components/admin/gallery-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { prisma } from "@/lib/db";

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.galleryItem.findUnique({ where: { id } });
  if (!item) notFound();

  return (
    <div>
      <AdminPageHeader title={`Edit Item Galeri: ${item.title}`} />
      <GalleryForm action={updateGalleryItem.bind(null, id)} defaultValues={item} />
    </div>
  );
}
