"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { galleryItemSchema, type GalleryFormState } from "@/lib/validations/gallery";

function parseGalleryForm(formData: FormData) {
  return galleryItemSchema.safeParse({
    type: formData.get("type"),
    title: formData.get("title"),
    caption: formData.get("caption") || undefined,
    videoUrl: formData.get("videoUrl") || undefined,
    order: formData.get("order") || 0,
  });
}

export async function createGalleryItem(
  _prevState: GalleryFormState,
  formData: FormData,
): Promise<GalleryFormState> {
  await assertAdmin();
  const parsed = parseGalleryForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const imageFile = formData.get("image");
  const hasImage = imageFile instanceof File && imageFile.size > 0;

  if (parsed.data.type === "PHOTO" && !hasImage) {
    return { errors: { image: ["Foto wajib diunggah."] } };
  }
  if (parsed.data.type === "VIDEO" && !parsed.data.videoUrl) {
    return { errors: { videoUrl: ["Link video wajib diisi."] } };
  }

  const imagePath = hasImage ? await saveUploadedFile(imageFile as File, "gallery") : undefined;

  await prisma.galleryItem.create({
    data: {
      type: parsed.data.type,
      title: parsed.data.title,
      caption: parsed.data.caption,
      order: parsed.data.order,
      imagePath: parsed.data.type === "PHOTO" ? imagePath : undefined,
      videoUrl: parsed.data.type === "VIDEO" ? parsed.data.videoUrl : undefined,
    },
  });

  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
  redirect("/admin/galeri");
}

export async function updateGalleryItem(
  id: string,
  _prevState: GalleryFormState,
  formData: FormData,
): Promise<GalleryFormState> {
  await assertAdmin();
  const parsed = parseGalleryForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.galleryItem.findUnique({ where: { id } });
  if (!current) {
    return { message: "Item galeri tidak ditemukan." };
  }

  const imageFile = formData.get("image");
  const hasNewImage = imageFile instanceof File && imageFile.size > 0;

  if (parsed.data.type === "VIDEO" && !parsed.data.videoUrl) {
    return { errors: { videoUrl: ["Link video wajib diisi."] } };
  }
  if (parsed.data.type === "PHOTO" && !hasNewImage && !current.imagePath) {
    return { errors: { image: ["Foto wajib diunggah."] } };
  }

  let imagePath = current.imagePath;
  if (hasNewImage) {
    await deleteUploadedFile(current.imagePath);
    imagePath = await saveUploadedFile(imageFile as File, "gallery");
  }

  await prisma.galleryItem.update({
    where: { id },
    data: {
      type: parsed.data.type,
      title: parsed.data.title,
      caption: parsed.data.caption,
      order: parsed.data.order,
      imagePath: parsed.data.type === "PHOTO" ? imagePath : null,
      videoUrl: parsed.data.type === "VIDEO" ? parsed.data.videoUrl : null,
    },
  });

  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
  redirect("/admin/galeri");
}

export async function deleteGalleryItem(id: string): Promise<{ error?: string } | void> {
  await assertAdmin();
  const item = await prisma.galleryItem.findUnique({ where: { id } });
  if (!item) return;

  await prisma.galleryItem.delete({ where: { id } });
  await deleteUploadedFile(item.imagePath);

  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
}
