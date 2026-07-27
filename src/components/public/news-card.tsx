import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type NewsCardItem = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  publishedAt: Date | null;
  category: { name: string; slug: string };
};

export function NewsCard({
  news,
  index,
  className,
}: {
  news: NewsCardItem;
  index?: number;
  className?: string;
}) {
  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <Link href={`/berita/${news.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-4/3 w-full overflow-hidden bg-secondary">
          {news.coverImage ? (
            <Image
              src={news.coverImage}
              alt={news.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-primary/90">
              <span className="font-heading text-4xl text-primary-foreground/25">W</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {index !== undefined ? (
            <span className="font-heading absolute right-0 bottom-0 flex size-11 items-center justify-center bg-gold text-base font-semibold text-gold-foreground">
              {String(index).padStart(2, "0")}
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-primary uppercase">
            {news.category.name}
          </p>
          <h3 className="font-heading mt-2.5 line-clamp-3 text-xl leading-[1.25] font-semibold text-balance transition-colors duration-300 group-hover:text-primary">
            {news.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {news.excerpt}
          </p>
          {news.publishedAt ? (
            <p className="mt-auto flex items-center gap-3 pt-5 text-xs tracking-wide text-muted-foreground/75">
              <span className="h-px w-6 bg-gold" />
              {new Date(news.publishedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
