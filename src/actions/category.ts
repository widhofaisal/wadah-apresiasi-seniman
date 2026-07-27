"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { slugify, uniqueSlug } from "@/lib/slug";
import { categorySchema, type CategoryFormState } from "@/lib/validations/category";

export async function createCategory(
  _prevState: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  await assertAdmin();
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined,
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const slug = await uniqueSlug(parsed.data.name, async (candidate) => {
    const existing = await prisma.category.findUnique({ where: { slug: candidate } });
    return !!existing;
  });

  await prisma.category.create({
    data: { name: parsed.data.name, description: parsed.data.description, slug },
  });

  revalidatePath("/admin/kategori");
  revalidatePath("/berita");
  redirect("/admin/kategori");
}

export async function updateCategory(
  id: string,
  _prevState: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  await assertAdmin();
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined,
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.category.findUnique({ where: { id } });
  if (!current) {
    return { message: "Kategori tidak ditemukan." };
  }

  let slug = current.slug;
  if (slugify(parsed.data.name) !== current.slug) {
    slug = await uniqueSlug(parsed.data.name, async (candidate) => {
      const existing = await prisma.category.findUnique({ where: { slug: candidate } });
      return !!existing && existing.id !== id;
    });
  }

  await prisma.category.update({
    where: { id },
    data: { name: parsed.data.name, description: parsed.data.description, slug },
  });

  revalidatePath("/admin/kategori");
  revalidatePath("/berita");
  redirect("/admin/kategori");
}

export async function deleteCategory(id: string): Promise<{ error?: string } | void> {
  await assertAdmin();
  const newsCount = await prisma.news.count({ where: { categoryId: id } });
  if (newsCount > 0) {
    return {
      error: `Kategori masih dipakai oleh ${newsCount} berita. Pindahkan atau hapus berita tersebut dulu.`,
    };
  }

  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/kategori");
  revalidatePath("/berita");
}
