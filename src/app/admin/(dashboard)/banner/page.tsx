import { Pencil, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { deleteBanner } from "@/actions/banner";
import { AdminDataTable } from "@/components/admin/data-table";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";

export default async function BannerPage() {
  const banners = await prisma.banner.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] });

  return (
    <div>
      <AdminPageHeader
        title="Banner"
        description="Kelola banner/slider yang tampil di beranda."
        actions={
          <Button render={<Link href="/admin/banner/baru" />} nativeButton={false}>
            <Plus className="size-4" /> Tambah Banner
          </Button>
        }
      />
      <AdminDataTable
        rows={banners}
        emptyMessage="Belum ada banner."
        columns={[
          {
            header: "Gambar",
            cell: (b) => (
              <div className="relative h-12 w-20 overflow-hidden rounded bg-muted">
                <Image src={b.imagePath} alt={b.title} fill className="object-cover" />
              </div>
            ),
          },
          { header: "Judul", cell: (b) => <span className="font-medium">{b.title}</span> },
          { header: "Urutan", cell: (b) => b.order },
          {
            header: "Status",
            cell: (b) => (
              <Badge variant={b.isActive ? "default" : "secondary"}>
                {b.isActive ? "Aktif" : "Nonaktif"}
              </Badge>
            ),
          },
          {
            header: "Aksi",
            className: "text-right",
            cell: (b) => (
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={<Link href={`/admin/banner/${b.id}`} aria-label={`Edit ${b.title}`} />}
                  nativeButton={false}
                >
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton action={deleteBanner.bind(null, b.id)} itemLabel={b.title} />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
