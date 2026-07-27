import { createNews } from "@/actions/news";
import { AdminPageHeader } from "@/components/admin/page-header";
import { NewsForm } from "@/components/admin/news-form";
import { prisma } from "@/lib/db";

export default async function NewNewsPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <AdminPageHeader title="Tambah Berita" />
      <NewsForm action={createNews} categories={categories} />
    </div>
  );
}
