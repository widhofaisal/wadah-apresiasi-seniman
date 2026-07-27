import type { Metadata } from "next";
import Link from "next/link";
import { NewsCard } from "@/components/public/news-card";
import { PublicPageHeader } from "@/components/public/page-header";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Berita",
  description: "Portal berita dan publikasi kegiatan WAPRES (Wadah Apresiasi Seniman).",
};

const PAGE_SIZE = 9;

export default async function BeritaPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; page?: string }>;
}) {
  const { kategori, page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  const [categories, category] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    kategori ? prisma.category.findUnique({ where: { slug: kategori } }) : null,
  ]);

  const where = {
    status: "PUBLISHED" as const,
    ...(category ? { categoryId: category.id } : {}),
  };

  const [news, total] = await Promise.all([
    prisma.news.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      include: { category: true },
      skip: (currentPage - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.news.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div>
      <PublicPageHeader
        eyebrow="Portal Media"
        title="Berita"
        description="Kabar dan publikasi seputar kegiatan WAPRES."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border pb-4">
          <Link
            href="/berita"
            className={cn(
              "text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary",
              !kategori ? "text-primary" : "text-muted-foreground",
            )}
          >
            Semua
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/berita?kategori=${c.slug}`}
              className={cn(
                "text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary",
                kategori === c.slug ? "text-primary" : "text-muted-foreground",
              )}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {news.length === 0 ? (
          <p className="text-center text-muted-foreground">Belum ada berita.</p>
        ) : (
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <NewsCard key={item.slug} news={item} />
            ))}
          </div>
        )}

        {totalPages > 1 ? (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={p === currentPage ? "default" : "outline"}
                size="sm"
                render={
                  <Link
                    href={`/berita?${new URLSearchParams({
                      ...(kategori ? { kategori } : {}),
                      page: String(p),
                    }).toString()}`}
                  />
                }
              >
                {p}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
