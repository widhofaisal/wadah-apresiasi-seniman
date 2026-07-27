import { createBanner } from "@/actions/banner";
import { BannerForm } from "@/components/admin/banner-form";
import { AdminPageHeader } from "@/components/admin/page-header";

export default function NewBannerPage() {
  return (
    <div>
      <AdminPageHeader title="Tambah Banner" />
      <BannerForm action={createBanner} />
    </div>
  );
}
