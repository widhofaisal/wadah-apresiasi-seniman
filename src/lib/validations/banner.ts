import { z } from "zod";

export const bannerSchema = z.object({
  title: z.string().min(2, "Judul minimal 2 karakter."),
  linkUrl: z.string().optional(),
  order: z.coerce.number().int().default(0),
  isActive: z.coerce.boolean().default(true),
});

export type BannerFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
