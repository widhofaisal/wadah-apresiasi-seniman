import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  description: z.string().optional(),
});

export type CategoryFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
    }
  | undefined;
