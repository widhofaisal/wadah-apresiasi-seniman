import { createGalleryItem } from "@/actions/gallery";
import { GalleryForm } from "@/components/admin/gallery-form";
import { AdminPageHeader } from "@/components/admin/page-header";

export default function NewGalleryItemPage() {
  return (
    <div>
      <AdminPageHeader title="Tambah Item Galeri" />
      <GalleryForm action={createGalleryItem} />
    </div>
  );
}
