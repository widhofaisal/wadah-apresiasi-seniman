"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { assertAdmin } from "@/lib/session";
import { changePasswordSchema, type ChangePasswordState } from "@/lib/validations/password";

export async function changePasswordAction(
  _prevState: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const admin = await assertAdmin();

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const user = await prisma.adminUser.findUnique({ where: { id: admin.id } });
  if (!user) {
    return { message: "Akun tidak ditemukan." };
  }

  const valid = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
  if (!valid) {
    return { errors: { currentPassword: ["Password saat ini salah."] } };
  }

  const passwordHash = await bcrypt.hash(parsed.data.newPassword, 10);
  await prisma.adminUser.update({ where: { id: user.id }, data: { passwordHash } });

  return { success: true, message: "Password berhasil diubah." };
}
