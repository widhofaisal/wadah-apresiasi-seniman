"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type HeroBanner = {
  id: string;
  title: string;
  imagePath: string;
  linkUrl: string | null;
};

export function HeroSlider({ banners }: { banners: HeroBanner[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (banners.length < 2) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % banners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (banners.length === 0) return null;

  const active = banners[index];
  const slide = (
    <div className="relative h-[68vh] max-h-[720px] min-h-[420px] w-full overflow-hidden bg-primary">
      <Image
        key={active.id}
        src={active.imagePath}
        alt={active.title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-6xl px-4 pb-12 sm:pb-16">
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-gold uppercase">
            Sorotan
          </p>
          <p className="font-heading max-w-2xl text-3xl leading-tight font-semibold text-balance text-white sm:text-5xl">
            {active.title}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative">
      {active.linkUrl ? (
        <Link href={active.linkUrl} aria-label={active.title}>
          {slide}
        </Link>
      ) : (
        slide
      )}

      {banners.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Sebelumnya"
            onClick={() => setIndex((current) => (current - 1 + banners.length) % banners.length)}
            className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white/10 sm:left-6"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Berikutnya"
            onClick={() => setIndex((current) => (current + 1) % banners.length)}
            className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white/10 sm:right-6"
          >
            <ChevronRight className="size-5" />
          </button>
          <div className="absolute right-0 bottom-6 left-0 mx-auto flex max-w-6xl justify-end gap-2 px-4 sm:bottom-8">
            {banners.map((banner, i) => (
              <button
                key={banner.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1 w-6 bg-white/40 transition-all",
                  i === index && "bg-gold",
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
