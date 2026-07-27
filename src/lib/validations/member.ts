import { z } from "zod";

export const memberSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  position: z.string().min(2, "Jabatan wajib diisi."),
  group: z.enum(["PENGURUS", "ANGGOTA"]),
  bio: z.string().optional(),
  order: z.coerce.number().int().default(0),
});

export type MemberFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
