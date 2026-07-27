import { Pencil, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { deleteNews } from "@/actions/news";
import { AdminDataTable } from "@/components/admin/data-table";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";

export default async function BeritaPage() {
  const news = await prisma.news.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div>
      <AdminPageHeader
        title="Berita"
        description="Kelola artikel berita WAPRES."
        actions={
          <Button render={<Link href="/admin/berita/baru" />} nativeButton={false}>
            <Plus className="size-4" /> Tambah Berita
          </Button>
        }
      />
      <AdminDataTable
        rows={news}
        emptyMessage="Belum ada berita."
        columns={[
          {
            header: "Sampul",
            cell: (n) => (
              <div className="relative h-12 w-16 overflow-hidden rounded bg-muted">
                {n.coverImage ? (
                  <Image src={n.coverImage} alt={n.title} fill className="object-cover" />
                ) : null}
              </div>
            ),
          },
          {
            header: "Judul",
            cell: (n) => (
              <div>
                <p className="font-medium">{n.title}</p>
                <p className="text-xs text-muted-foreground">
                  {n.category.name}
                  {n.source === "IMPORTED" ? " · Impor" : ""}
                </p>
              </div>
            ),
          },
          { header: "Status", cell: (n) => <StatusBadge status={n.status} /> },
          {
            header: "Tanggal",
            cell: (n) =>
              n.publishedAt
                ? new Date(n.publishedAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "-",
          },
          {
            header: "Aksi",
            className: "text-right",
            cell: (n) => (
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={<Link href={`/admin/berita/${n.id}`} aria-label={`Edit ${n.title}`} />}
                  nativeButton={false}
                >
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton action={deleteNews.bind(null, n.id)} itemLabel={n.title} />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
