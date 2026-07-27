import { notFound } from "next/navigation";
import { updateNews } from "@/actions/news";
import { AdminPageHeader } from "@/components/admin/page-header";
import { NewsForm } from "@/components/admin/news-form";
import { prisma } from "@/lib/db";

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [news, categories] = await Promise.all([
    prisma.news.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!news) notFound();

  return (
    <div>
      <AdminPageHeader title={`Edit Berita: ${news.title}`} />
      <NewsForm action={updateNews.bind(null, id)} categories={categories} defaultValues={news} />
    </div>
  );
}
