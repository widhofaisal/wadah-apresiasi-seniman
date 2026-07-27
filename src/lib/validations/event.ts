import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().min(5, "Judul minimal 5 karakter."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
  startAt: z.string().min(1, "Tanggal & waktu mulai wajib diisi."),
  endAt: z.string().optional(),
  location: z.string().min(3, "Lokasi wajib diisi."),
  status: z.enum(["DRAFT", "PUBLISHED"]),
});

export type EventFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
