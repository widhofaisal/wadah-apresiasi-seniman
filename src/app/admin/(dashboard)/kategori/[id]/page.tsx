import { notFound } from "next/navigation";
import { updateCategory } from "@/actions/category";
import { CategoryForm } from "@/components/admin/category-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { prisma } from "@/lib/db";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) notFound();

  return (
    <div>
      <AdminPageHeader title={`Edit Kategori: ${category.name}`} />
      <CategoryForm action={updateCategory.bind(null, id)} defaultValues={category} />
    </div>
  );
}
