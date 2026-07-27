import { Pencil, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { deleteMember } from "@/actions/member";
import { AdminDataTable } from "@/components/admin/data-table";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";

export default async function PengurusPage() {
  const members = await prisma.member.findMany({ orderBy: [{ order: "asc" }, { name: "asc" }] });

  return (
    <div>
      <AdminPageHeader
        title="Pengurus & Anggota"
        description="Kelola data pengurus dan anggota WAPRES."
        actions={
          <Button render={<Link href="/admin/pengurus/baru" />} nativeButton={false}>
            <Plus className="size-4" /> Tambah Orang
          </Button>
        }
      />
      <AdminDataTable
        rows={members}
        emptyMessage="Belum ada data pengurus/anggota."
        columns={[
          {
            header: "Foto",
            cell: (m) => (
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-muted">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} fill className="object-cover" />
                ) : null}
              </div>
            ),
          },
          {
            header: "Nama",
            cell: (m) => (
              <div>
                <p className="font-medium">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.position}</p>
              </div>
            ),
          },
          {
            header: "Kelompok",
            cell: (m) => (
              <Badge variant={m.group === "PENGURUS" ? "default" : "secondary"}>
                {m.group === "PENGURUS" ? "Pengurus" : "Anggota"}
              </Badge>
            ),
          },
          { header: "Urutan", cell: (m) => m.order },
          {
            header: "Aksi",
            className: "text-right",
            cell: (m) => (
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={<Link href={`/admin/pengurus/${m.id}`} aria-label={`Edit ${m.name}`} />}
                  nativeButton={false}
                >
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton action={deleteMember.bind(null, m.id)} itemLabel={m.name} />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
