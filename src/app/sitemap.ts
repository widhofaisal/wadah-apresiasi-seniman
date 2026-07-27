import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";

const BASE_URL = process.env.NEXTAUTH_URL || "http://localhost:3000";

const STATIC_PATHS = [
  "",
  "profil",
  "visi-misi",
  "struktur-organisasi",
  "pengurus",
  "berita",
  "agenda",
  "galeri",
  "kontak",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [news, events] = await Promise.all([
    prisma.news.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.event.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: new Date(),
  }));

  const newsEntries: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${BASE_URL}/berita/${item.slug}`,
    lastModified: item.updatedAt,
  }));

  const eventEntries: MetadataRoute.Sitemap = events.map((item) => ({
    url: `${BASE_URL}/agenda/${item.slug}`,
    lastModified: item.updatedAt,
  }));

  return [...staticEntries, ...newsEntries, ...eventEntries];
}
