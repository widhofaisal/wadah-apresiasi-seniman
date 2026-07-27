import { notFound } from "next/navigation";
import { updateMember } from "@/actions/member";
import { MemberForm } from "@/components/admin/member-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { prisma } from "@/lib/db";

export default async function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await prisma.member.findUnique({ where: { id } });
  if (!member) notFound();

  return (
    <div>
      <AdminPageHeader title={`Edit: ${member.name}`} />
      <MemberForm action={updateMember.bind(null, id)} defaultValues={member} />
    </div>
  );
}
