import { createMember } from "@/actions/member";
import { MemberForm } from "@/components/admin/member-form";
import { AdminPageHeader } from "@/components/admin/page-header";

export default function NewMemberPage() {
  return (
    <div>
      <AdminPageHeader title="Tambah Pengurus/Anggota" />
      <MemberForm action={createMember} />
    </div>
  );
}
