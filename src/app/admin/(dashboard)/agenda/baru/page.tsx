import { createEvent } from "@/actions/event";
import { AdminPageHeader } from "@/components/admin/page-header";
import { EventForm } from "@/components/admin/event-form";

export default function NewEventPage() {
  return (
    <div>
      <AdminPageHeader title="Tambah Agenda" />
      <EventForm action={createEvent} />
    </div>
  );
}
