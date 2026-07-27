"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { memberSchema, type MemberFormState } from "@/lib/validations/member";

function parseMemberForm(formData: FormData) {
  return memberSchema.safeParse({
    name: formData.get("name"),
    position: formData.get("position"),
    group: formData.get("group"),
    bio: formData.get("bio") || undefined,
    order: formData.get("order") || 0,
  });
}

export async function createMember(
  _prevState: MemberFormState,
  formData: FormData,
): Promise<MemberFormState> {
  await assertAdmin();
  const parsed = parseMemberForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  let photo: string | undefined;
  const photoFile = formData.get("photo");
  if (photoFile instanceof File && photoFile.size > 0) {
    photo = await saveUploadedFile(photoFile, "members");
  }

  await prisma.member.create({
    data: { ...parsed.data, photo },
  });

  revalidatePath("/admin/pengurus");
  revalidatePath("/pengurus");
  revalidatePath("/struktur-organisasi");
  revalidatePath("/");
  redirect("/admin/pengurus");
}

export async function updateMember(
  id: string,
  _prevState: MemberFormState,
  formData: FormData,
): Promise<MemberFormState> {
  await assertAdmin();
  const parsed = parseMemberForm(formData);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const current = await prisma.member.findUnique({ where: { id } });
  if (!current) {
    return { message: "Data tidak ditemukan." };
  }

  let photo = current.photo;
  const photoFile = formData.get("photo");
  if (photoFile instanceof File && photoFile.size > 0) {
    await deleteUploadedFile(current.photo);
    photo = await saveUploadedFile(photoFile, "members");
  }

  await prisma.member.update({
    where: { id },
    data: { ...parsed.data, photo },
  });

  revalidatePath("/admin/pengurus");
  revalidatePath("/pengurus");
  revalidatePath("/struktur-organisasi");
  revalidatePath("/");
  redirect("/admin/pengurus");
}

export async function deleteMember(id: string): Promise<{ error?: string } | void> {
  await assertAdmin();
  const member = await prisma.member.findUnique({ where: { id } });
  if (!member) return;

  await prisma.member.delete({ where: { id } });
  await deleteUploadedFile(member.photo);

  revalidatePath("/admin/pengurus");
  revalidatePath("/pengurus");
  revalidatePath("/struktur-organisasi");
  revalidatePath("/");
}
