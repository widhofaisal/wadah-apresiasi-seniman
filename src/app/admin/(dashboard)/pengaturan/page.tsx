import { updateSettings } from "@/actions/settings";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SettingsForm } from "@/components/admin/settings-form";
import { prisma } from "@/lib/db";

export default async function PengaturanPage() {
  const settings = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  return (
    <div>
      <AdminPageHeader
        title="Pengaturan"
        description="Kelola informasi kontak, Google Maps, dan tautan media sosial."
      />
      <SettingsForm action={updateSettings} defaultValues={settings} />
    </div>
  );
}
