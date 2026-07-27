import { z } from "zod";

export const galleryItemSchema = z.object({
  type: z.enum(["PHOTO", "VIDEO"]),
  title: z.string().min(2, "Judul minimal 2 karakter."),
  caption: z.string().optional(),
  videoUrl: z.string().optional(),
  order: z.coerce.number().int().default(0),
});

export type GalleryFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
