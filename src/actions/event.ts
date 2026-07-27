"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { uniqueSlug } from "@/lib/slug";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { eventSchema, type EventFormState } from "@/lib/validations/event";

function parseEventForm(formData: FormData) {
  return eventSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    startAt: formData.get("startAt"),
    endAt: formData.get("endAt") || undefined,
    location: formData.get("location"),
    status: formData.get("status"),
  });
}

export async function createEvent(
  _prevState: EventFormState,
  formData: FormData,
): Promise<EventFormState> {
  await assertAdmin();
  const parsed = parseEventForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const slug = await uniqueSlug(parsed.data.title, async (candidate) => {
    const existing = await prisma.event.findUnique({ where: { slug: candidate } });
    return !!existing;
  });

  let posterImage: string | undefined;
  const posterFile = formData.get("posterImage");
  if (posterFile instanceof File && posterFile.size > 0) {
    posterImage = await saveUploadedFile(posterFile, "events");
  }

  await prisma.event.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      location: parsed.data.location,
      status: parsed.data.status,
      startAt: new Date(parsed.data.startAt),
      endAt: parsed.data.endAt ? new Date(parsed.data.endAt) : null,
      slug,
      posterImage,
    },
  });

  revalidatePath("/admin/agenda");
  revalidatePath("/agenda");
  revalidatePath("/");
  redirect("/admin/agenda");
}

export async function updateEvent(
  id: string,
  _prevState: EventFormState,
  formData: FormData,
): Promise<EventFormState> {
  await assertAdmin();
  const parsed = parseEventForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.event.findUnique({ where: { id } });
  if (!current) {
    return { message: "Agenda tidak ditemukan." };
  }

  let posterImage = current.posterImage;
  const posterFile = formData.get("posterImage");
  if (posterFile instanceof File && posterFile.size > 0) {
    await deleteUploadedFile(current.posterImage);
    posterImage = await saveUploadedFile(posterFile, "events");
  }

  await prisma.event.update({
    where: { id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      location: parsed.data.location,
      status: parsed.data.status,
      startAt: new Date(parsed.data.startAt),
      endAt: parsed.data.endAt ? new Date(parsed.data.endAt) : null,
      posterImage,
    },
  });

  revalidatePath("/admin/agenda");
  revalidatePath("/agenda");
  revalidatePath(`/agenda/${current.slug}`);
  revalidatePath("/");
  redirect("/admin/agenda");
}

export async function deleteEvent(id: string): Promise<{ error?: string } | void> {
  await assertAdmin();
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) return;

  await prisma.event.delete({ where: { id } });
  await deleteUploadedFile(event.posterImage);

  revalidatePath("/admin/agenda");
  revalidatePath("/agenda");
  revalidatePath("/");
}
