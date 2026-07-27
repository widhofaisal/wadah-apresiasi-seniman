"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  id: string;
  title: string;
  image: string;
  href: string | null;
};

export function Hero({
  slides,
  siteTitle,
  tagline,
}: {
  slides: HeroSlide[];
  siteTitle: string;
  tagline: string;
}) {
  const [index, setIndex] = useState(0);
  const hasSlides = slides.length > 0;

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const active = hasSlides ? slides[index] : null;

  return (
    <section className="stage-glow grain relative isolate flex min-h-[560px] items-end overflow-hidden bg-ink h-[86svh] max-h-[860px]">
      {/* Backdrop */}
      {active ? (
        <>
          {slides.map((slide, i) => (
            <Image
              key={slide.id}
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              aria-hidden
              className={cn(
                "-z-10 object-cover transition-opacity duration-[1200ms] ease-out",
                i === index ? "opacity-100" : "opacity-0",
              )}
              style={
                i === index
                  ? { animation: "kenburns 14s ease-out forwards" }
                  : undefined
              }
            />
          ))}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-transparent to-transparent" />
        </>
      ) : null}

      {/* Content */}
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">
            <span className="h-px w-10 bg-gold" />
            Portal Media &amp; Komunitas Seniman
          </p>

          {active ? (
            <>
              <h1 className="font-heading text-shadow-stage text-4xl leading-[1.02] font-semibold text-balance text-white sm:text-6xl lg:text-7xl">
                {active.title}
              </h1>
              <p className="mt-5 max-w-md text-base text-white/65 sm:text-lg">
                {siteTitle} &mdash; {tagline}
              </p>
            </>
          ) : (
            <>
              <h1 className="font-heading text-shadow-stage text-5xl leading-[0.98] font-semibold text-white sm:text-7xl lg:text-8xl">
                {siteTitle}
              </h1>
              <p className="mt-5 max-w-md text-lg text-white/70">{tagline}</p>
            </>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={active?.href ?? "/berita"}
              className="group inline-flex items-center gap-2.5 bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-gold-foreground uppercase transition-colors hover:bg-white"
            >
              {active?.href ? "Baca Selengkapnya" : "Lihat Berita"}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/agenda"
              className="inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-gold hover:text-gold"
            >
              Jadwal Pentas
            </Link>
          </div>
        </div>

        {/* Slide controls */}
        {slides.length > 1 ? (
          <div className="mt-12 flex items-center gap-5 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Sorotan sebelumnya"
                onClick={() =>
                  setIndex((c) => (c - 1 + slides.length) % slides.length)
                }
                className="flex size-9 items-center justify-center border border-white/20 text-white/70 transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Sorotan berikutnya"
                onClick={() => setIndex((c) => (c + 1) % slides.length)}
                className="flex size-9 items-center justify-center border border-white/20 text-white/70 transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            <div className="flex flex-1 items-center gap-1.5">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Sorotan ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-0.5 flex-1 max-w-16 transition-colors duration-500",
                    i === index ? "bg-gold" : "bg-white/25 hover:bg-white/50",
                  )}
                />
              ))}
            </div>

            <p className="font-heading shrink-0 text-sm text-white/50 tabular-nums">
              <span className="text-gold">{String(index + 1).padStart(2, "0")}</span>
              {" / "}
              {String(slides.length).padStart(2, "0")}
            </p>
          </div>
        ) : null}
      </div>

      <style>{`
        @keyframes kenburns {
          from { transform: scale(1.02); }
          to   { transform: scale(1.11); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes kenburns { from { transform: none; } to { transform: none; } }
        }
      `}</style>
    </section>
  );
}
