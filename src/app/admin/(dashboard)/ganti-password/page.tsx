import { ChangePasswordForm } from "@/components/admin/change-password-form";
import { AdminPageHeader } from "@/components/admin/page-header";

export default function GantiPasswordPage() {
  return (
    <div>
      <AdminPageHeader title="Ganti Password" description="Perbarui password akun admin Anda." />
      <ChangePasswordForm />
    </div>
  );
}
