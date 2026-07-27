"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { settingsSchema, type SettingsFormState } from "@/lib/validations/settings";

export async function updateSettings(
  _prevState: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  await assertAdmin();
  const parsed = settingsSchema.safeParse({
    siteTitle: formData.get("siteTitle"),
    siteTagline: formData.get("siteTagline"),
    aboutText: formData.get("aboutText") || undefined,
    visionText: formData.get("visionText") || undefined,
    missionText: formData.get("missionText") || undefined,
    address: formData.get("address") || undefined,
    phone: formData.get("phone") || undefined,
    whatsapp: formData.get("whatsapp") || undefined,
    email: formData.get("email") || "",
    mapEmbedUrl: formData.get("mapEmbedUrl") || undefined,
    instagramUrl: formData.get("instagramUrl") || undefined,
    tiktokUrl: formData.get("tiktokUrl") || undefined,
    youtubeUrl: formData.get("youtubeUrl") || undefined,
    facebookUrl: formData.get("facebookUrl") || undefined,
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: parsed.data,
    create: { id: 1, ...parsed.data },
  });

  revalidatePath("/", "layout");

  return { success: true, message: "Pengaturan berhasil disimpan." };
}
