import { createCategory } from "@/actions/category";
import { CategoryForm } from "@/components/admin/category-form";
import { AdminPageHeader } from "@/components/admin/page-header";

export default function NewCategoryPage() {
  return (
    <div>
      <AdminPageHeader title="Tambah Kategori" />
      <CategoryForm action={createCategory} />
    </div>
  );
}
