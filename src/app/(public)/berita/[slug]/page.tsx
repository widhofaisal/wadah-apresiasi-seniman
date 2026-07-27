import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";

export const revalidate = 60;

async function getNews(slug: string) {
  return prisma.news.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { category: true },
  });
}

export async function generateStaticParams() {
  const news = await prisma.news.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true },
    take: 50,
  });
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNews(slug);
  if (!news) return {};

  return {
    title: news.seoTitle || news.title,
    description: news.seoDescription || news.excerpt,
    openGraph: {
      title: news.seoTitle || news.title,
      description: news.seoDescription || news.excerpt,
      images: news.coverImage ? [{ url: news.coverImage }] : undefined,
      type: "article",
      publishedTime: news.publishedAt?.toISOString(),
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = await getNews(slug);
  if (!news) notFound();

  return (
    <article>
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:pt-16">
        <Link
          href={`/berita?kategori=${news.category.slug}`}
          className="text-xs font-semibold tracking-[0.2em] text-primary uppercase hover:underline"
        >
          {news.category.name}
        </Link>
        <h1 className="font-heading mt-4 text-3xl leading-tight font-semibold text-balance sm:text-5xl">
          {news.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-border pb-6 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{news.authorName}</span>
          {news.publishedAt ? (
            <>
              <span aria-hidden>&middot;</span>
              <time dateTime={news.publishedAt.toISOString()}>
                {news.publishedAt.toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </>
          ) : null}
        </div>
      </div>

      {news.coverImage ? (
        <div className="relative mt-8 aspect-16/9 w-full overflow-hidden bg-muted sm:mt-10">
          <Image
            src={news.coverImage}
            alt={news.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
      ) : null}

      <div className="mx-auto max-w-3xl px-4 pt-10 pb-16 sm:pb-24">
        <div
          className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-semibold prose-p:text-foreground/90 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-blockquote:border-l-primary prose-blockquote:font-heading prose-blockquote:text-xl prose-blockquote:font-normal prose-blockquote:text-foreground/80 prose-blockquote:not-italic prose-img:rounded-none"
          dangerouslySetInnerHTML={{ __html: news.content }}
        />
      </div>
    </article>
  );
}
