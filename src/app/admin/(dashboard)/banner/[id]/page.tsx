import { notFound } from "next/navigation";
import { updateBanner } from "@/actions/banner";
import { BannerForm } from "@/components/admin/banner-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { prisma } from "@/lib/db";

export default async function EditBannerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const banner = await prisma.banner.findUnique({ where: { id } });
  if (!banner) notFound();

  return (
    <div>
      <AdminPageHeader title={`Edit Banner: ${banner.title}`} />
      <BannerForm action={updateBanner.bind(null, id)} defaultValues={banner} />
    </div>
  );
}
