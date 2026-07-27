import { cache } from "react";
import { prisma } from "@/lib/db";

export const getSiteSettings = cache(async function getSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (settings) return settings;

  return {
    id: 1,
    siteTitle: "WAPRES",
    siteTagline: "Wadah Apresiasi Seniman",
    aboutText: null as string | null,
    visionText: null as string | null,
    missionText: null as string | null,
    address: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null,
    email: null as string | null,
    mapEmbedUrl: null as string | null,
    instagramUrl: null as string | null,
    tiktokUrl: null as string | null,
    youtubeUrl: null as string | null,
    facebookUrl: null as string | null,
    updatedAt: new Date(),
  };
});
