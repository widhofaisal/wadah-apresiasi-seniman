import { Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { deleteEvent } from "@/actions/event";
import { AdminDataTable } from "@/components/admin/data-table";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";

export default async function AgendaPage() {
  const events = await prisma.event.findMany({ orderBy: { startAt: "desc" } });

  return (
    <div>
      <AdminPageHeader
        title="Agenda"
        description="Kelola jadwal pertunjukan dan kegiatan WAPRES."
        actions={
          <Button render={<Link href="/admin/agenda/baru" />} nativeButton={false}>
            <Plus className="size-4" /> Tambah Agenda
          </Button>
        }
      />
      <AdminDataTable
        rows={events}
        emptyMessage="Belum ada agenda."
        columns={[
          { header: "Judul", cell: (e) => <span className="font-medium">{e.title}</span> },
          {
            header: "Tanggal",
            cell: (e) =>
              new Date(e.startAt).toLocaleString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }),
          },
          { header: "Lokasi", cell: (e) => e.location },
          { header: "Status", cell: (e) => <StatusBadge status={e.status} /> },
          {
            header: "Aksi",
            className: "text-right",
            cell: (e) => (
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={<Link href={`/admin/agenda/${e.id}`} aria-label={`Edit ${e.title}`} />}
                  nativeButton={false}
                >
                  <Pencil className="size-4" />
                </Button>
                <ConfirmDeleteButton action={deleteEvent.bind(null, e.id)} itemLabel={e.title} />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
