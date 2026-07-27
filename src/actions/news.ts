"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { uniqueSlug } from "@/lib/slug";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { newsSchema, type NewsFormState } from "@/lib/validations/news";

function parseNewsForm(formData: FormData) {
  return newsSchema.safeParse({
    title: formData.get("title"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    categoryId: formData.get("categoryId"),
    status: formData.get("status"),
    seoTitle: formData.get("seoTitle") || undefined,
    seoDescription: formData.get("seoDescription") || undefined,
  });
}

export async function createNews(
  _prevState: NewsFormState,
  formData: FormData,
): Promise<NewsFormState> {
  await assertAdmin();
  const parsed = parseNewsForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const slug = await uniqueSlug(parsed.data.title, async (candidate) => {
    const existing = await prisma.news.findUnique({ where: { slug: candidate } });
    return !!existing;
  });

  let coverImage: string | undefined;
  const coverFile = formData.get("coverImage");
  if (coverFile instanceof File && coverFile.size > 0) {
    coverImage = await saveUploadedFile(coverFile, "news");
  }

  await prisma.news.create({
    data: {
      title: parsed.data.title,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      categoryId: parsed.data.categoryId,
      status: parsed.data.status,
      seoTitle: parsed.data.seoTitle,
      seoDescription: parsed.data.seoDescription,
      slug,
      coverImage,
      publishedAt: parsed.data.status === "PUBLISHED" ? new Date() : null,
    },
  });

  revalidatePath("/admin/berita");
  revalidatePath("/berita");
  revalidatePath("/");
  redirect("/admin/berita");
}

export async function updateNews(
  id: string,
  _prevState: NewsFormState,
  formData: FormData,
): Promise<NewsFormState> {
  await assertAdmin();
  const parsed = parseNewsForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.news.findUnique({ where: { id } });
  if (!current) {
    return { message: "Berita tidak ditemukan." };
  }

  let coverImage = current.coverImage;
  const coverFile = formData.get("coverImage");
  if (coverFile instanceof File && coverFile.size > 0) {
    await deleteUploadedFile(current.coverImage);
    coverImage = await saveUploadedFile(coverFile, "news");
  }

  const willBePublished = parsed.data.status === "PUBLISHED";
  const publishedAt =
    current.status !== "PUBLISHED" && willBePublished ? new Date() : current.publishedAt;

  await prisma.news.update({
    where: { id },
    data: {
      title: parsed.data.title,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      categoryId: parsed.data.categoryId,
      status: parsed.data.status,
      seoTitle: parsed.data.seoTitle,
      seoDescription: parsed.data.seoDescription,
      coverImage,
      publishedAt,
    },
  });

  revalidatePath("/admin/berita");
  revalidatePath("/berita");
  revalidatePath(`/berita/${current.slug}`);
  revalidatePath("/");
  redirect("/admin/berita");
}

export async function deleteNews(id: string): Promise<{ error?: string } | void> {
  await assertAdmin();
  const news = await prisma.news.findUnique({ where: { id } });
  if (!news) return;

  await prisma.news.delete({ where: { id } });
  await deleteUploadedFile(news.coverImage);

  revalidatePath("/admin/berita");
  revalidatePath("/berita");
  revalidatePath("/");
}
