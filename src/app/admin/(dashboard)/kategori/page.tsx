import { Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { deleteCategory } from "@/actions/category";
import { AdminDataTable } from "@/components/admin/data-table";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";

export default async function KategoriPage() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { news: true } } },
  });

  return (
    <div>
      <AdminPageHeader
        title="Kategori Berita"
        description="Kelola kategori yang dipakai untuk mengelompokkan berita."
        actions={
          <Button render={<Link href="/admin/kategori/baru" />} nativeButton={false}>
            <Plus className="size-4" /> Tambah Kategori
          </Button>
        }
      />
      <AdminDataTable
        rows={categories}
        emptyMessage="Belum ada kategori."
        columns={[
          { header: "Nama", cell: (c) => <span className="font-medium">{c.name}</span> },
          {
            header: "Slug",
            cell: (c) => <span className="text-muted-foreground">{c.slug}</span>,
          },
          { header: "Jumlah Berita", cell: (c) => c._count.news },
          {
            header: "Aksi",
            className: "text-right",
            cell: (c) => (
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={<Link href={`/admin/kategori/${c.id}`} aria-label={`Edit ${c.name}`} />}
                  nativeButton={false}
                >
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton
                  action={deleteCategory.bind(null, c.id)}
                  itemLabel={c.name}
                />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
