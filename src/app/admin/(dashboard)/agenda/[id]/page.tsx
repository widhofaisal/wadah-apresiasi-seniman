import { notFound } from "next/navigation";
import { updateEvent } from "@/actions/event";
import { AdminPageHeader } from "@/components/admin/page-header";
import { EventForm } from "@/components/admin/event-form";
import { prisma } from "@/lib/db";

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) notFound();

  return (
    <div>
      <AdminPageHeader title={`Edit Agenda: ${event.title}`} />
      <EventForm action={updateEvent.bind(null, id)} defaultValues={event} />
    </div>
  );
}
