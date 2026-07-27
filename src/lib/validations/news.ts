import { z } from "zod";

export const newsSchema = z.object({
  title: z.string().min(5, "Judul minimal 5 karakter."),
  excerpt: z
    .string()
    .min(10, "Ringkasan minimal 10 karakter.")
    .max(300, "Ringkasan maksimal 300 karakter."),
  content: z.string().min(20, "Konten terlalu pendek."),
  categoryId: z.string().min(1, "Pilih kategori."),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export type NewsFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
