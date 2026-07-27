import { Pencil, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { deleteGalleryItem } from "@/actions/gallery";
import { AdminDataTable } from "@/components/admin/data-table";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";

export default async function GaleriPage() {
  const items = await prisma.galleryItem.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] });

  return (
    <div>
      <AdminPageHeader
        title="Galeri"
        description="Kelola foto dan video kegiatan WAPRES."
        actions={
          <Button render={<Link href="/admin/galeri/baru" />} nativeButton={false}>
            <Plus className="size-4" /> Tambah Item
          </Button>
        }
      />
      <AdminDataTable
        rows={items}
        emptyMessage="Belum ada item galeri."
        columns={[
          {
            header: "Pratinjau",
            cell: (item) => (
              <div className="relative h-12 w-16 overflow-hidden rounded bg-muted">
                {item.type === "PHOTO" && item.imagePath ? (
                  <Image src={item.imagePath} alt={item.title} fill className="object-cover" />
                ) : null}
              </div>
            ),
          },
          {
            header: "Judul",
            cell: (item) => (
              <div>
                <p className="font-medium">{item.title}</p>
                <Badge variant="secondary">{item.type === "PHOTO" ? "Foto" : "Video"}</Badge>
              </div>
            ),
          },
          { header: "Urutan", cell: (item) => item.order },
          {
            header: "Aksi",
            className: "text-right",
            cell: (item) => (
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={<Link href={`/admin/galeri/${item.id}`} aria-label={`Edit ${item.title}`} />}
                  nativeButton={false}
                >
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton
                  action={deleteGalleryItem.bind(null, item.id)}
                  itemLabel={item.title}
                />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
