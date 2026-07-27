import { z } from "zod";

export const settingsSchema = z.object({
  siteTitle: z.string().min(2, "Nama situs wajib diisi."),
  siteTagline: z.string().min(2, "Tagline wajib diisi."),
  aboutText: z.string().optional(),
  visionText: z.string().optional(),
  missionText: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.union([z.string().email("Email tidak valid."), z.literal("")]).optional(),
  mapEmbedUrl: z.string().optional(),
  instagramUrl: z.string().optional(),
  tiktokUrl: z.string().optional(),
  youtubeUrl: z.string().optional(),
  facebookUrl: z.string().optional(),
});

export type SettingsFormState =
  | {
      errors?: Record<string, string[]>;
      message?: string;
      success?: boolean;
    }
  | undefined;
