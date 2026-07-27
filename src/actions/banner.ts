"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { bannerSchema, type BannerFormState } from "@/lib/validations/banner";

function parseBannerForm(formData: FormData) {
  return bannerSchema.safeParse({
    title: formData.get("title"),
    linkUrl: formData.get("linkUrl") || undefined,
    order: formData.get("order") || 0,
    isActive: formData.get("isActive"),
  });
}

export async function createBanner(
  _prevState: BannerFormState,
  formData: FormData,
): Promise<BannerFormState> {
  await assertAdmin();
  const parsed = parseBannerForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const imageFile = formData.get("image");
  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return { errors: { image: ["Gambar banner wajib diunggah."] } };
  }
  const imagePath = await saveUploadedFile(imageFile, "banners");

  await prisma.banner.create({
    data: { ...parsed.data, imagePath },
  });

  revalidatePath("/admin/banner");
  revalidatePath("/");
  redirect("/admin/banner");
}

export async function updateBanner(
  id: string,
  _prevState: BannerFormState,
  formData: FormData,
): Promise<BannerFormState> {
  await assertAdmin();
  const parsed = parseBannerForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.banner.findUnique({ where: { id } });
  if (!current) {
    return { message: "Banner tidak ditemukan." };
  }

  let imagePath = current.imagePath;
  const imageFile = formData.get("image");
  if (imageFile instanceof File && imageFile.size > 0) {
    await deleteUploadedFile(current.imagePath);
    imagePath = await saveUploadedFile(imageFile, "banners");
  }

  await prisma.banner.update({
    where: { id },
    data: { ...parsed.data, imagePath },
  });

  revalidatePath("/admin/banner");
  revalidatePath("/");
  redirect("/admin/banner");
}

export async function deleteBanner(id: string): Promise<{ error?: string } | void> {
  await assertAdmin();
  const banner = await prisma.banner.findUnique({ where: { id } });
  if (!banner) return;

  await prisma.banner.delete({ where: { id } });
  await deleteUploadedFile(banner.imagePath);

  revalidatePath("/admin/banner");
  revalidatePath("/");
}
