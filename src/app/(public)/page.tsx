import { ArrowRight, CalendarDays, Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/public/empty-state";
import { EventRow } from "@/components/public/event-row";
import { Hero, type HeroSlide } from "@/components/public/hero";
import { NewsCard } from "@/components/public/news-card";
import { Reveal } from "@/components/public/reveal";
import { SectionHeading } from "@/components/public/section-heading";
import { WaveDivider } from "@/components/public/wave-divider";
import { prisma } from "@/lib/db";
import { getSiteSettings } from "@/lib/settings";

export const revalidate = 60;

async function getHomeData() {
  const [banners, news, events, gallery, settings, memberCount, newsCount, eventCount] =
    await Promise.all([
      prisma.banner.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
      prisma.news.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        take: 7,
        include: { category: true },
      }),
      prisma.event.findMany({
        where: { status: "PUBLISHED", startAt: { gte: new Date() } },
        orderBy: { startAt: "asc" },
        take: 4,
      }),
      prisma.galleryItem.findMany({
        where: { type: "PHOTO" },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        take: 6,
      }),
      getSiteSettings(),
      prisma.member.count(),
      prisma.news.count({ where: { status: "PUBLISHED" } }),
      prisma.event.count({ where: { status: "PUBLISHED" } }),
    ]);
  return { banners, news, events, gallery, settings, memberCount, newsCount, eventCount };
}

export default async function HomePage() {
  const { banners, news, events, gallery, settings, memberCount, newsCount, eventCount } =
    await getHomeData();

  // Banners drive the hero; if none exist, fall back to the newest article images
  // so the page still opens on something visual instead of a bare colour block.
  const slides: HeroSlide[] =
    banners.length > 0
      ? banners.map((b) => ({
          id: b.id,
          title: b.title,
          image: b.imagePath,
          href: b.linkUrl,
        }))
      : news
          .filter((n) => n.coverImage)
          .slice(0, 3)
          .map((n) => ({
            id: n.id,
            title: n.title,
            image: n.coverImage as string,
            href: `/berita/${n.slug}`,
          }));

  const [featured, ...restNews] = news;
  const secondary = restNews.slice(0, 3);

  const stats = [
    { value: memberCount, label: "Pengurus & Anggota" },
    { value: newsCount, label: "Publikasi Berita" },
    { value: eventCount, label: "Agenda Digelar" },
  ];

  return (
    <div>
      <Hero slides={slides} siteTitle={settings.siteTitle} tagline={settings.siteTagline} />

      {/* ---------- Manifesto + statistik ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="mb-5 flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.28em] text-gold uppercase">
              <span className="size-1.5 rotate-45 bg-gold" />
              Tentang Kami
            </p>
            <h2 className="font-heading text-3xl leading-[1.12] font-semibold text-balance sm:text-[2.75rem]">
              Merawat panggung dan apresiasi seni di jantung{" "}
              <span className="text-primary italic">Kota Lama Semarang</span>
            </h2>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-between gap-8 lg:col-span-5">
            <p className="border-l-2 border-gold pl-5 text-base leading-relaxed text-muted-foreground">
              {settings.aboutText ??
                "WAPRES adalah kelompok musisi yang aktif menggelar pertunjukan di kawasan Kota Lama Semarang, mewadahi apresiasi seni dan kolaborasi antar pelaku seni."}
            </p>
            <Link
              href="/profil"
              className="group inline-flex w-fit items-center gap-2.5 border-b-2 border-primary pb-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase"
            >
              Kenali Kami Lebih Jauh
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-16 grid grid-cols-3 gap-4 border-t border-border pt-10">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-4xl leading-none font-semibold text-primary sm:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[0.68rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      <WaveDivider className="pb-4" />

      {/* ---------- Berita ---------- */}
      <section className="border-t border-border bg-secondary/40 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              eyebrow="Portal Media"
              title="Berita Terbaru"
              action={{ href: "/berita", label: "Semua Berita" }}
            />
          </Reveal>

          {featured ? (
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Featured */}
              <Reveal className="lg:col-span-7">
                <article className="group">
                  <Link href={`/berita/${featured.slug}`}>
                    <div className="relative aspect-16/11 w-full overflow-hidden bg-secondary">
                      {featured.coverImage ? (
                        <Image
                          src={featured.coverImage}
                          alt={featured.title}
                          fill
                          priority
                          sizes="(min-width: 1024px) 58vw, 100vw"
                          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                        />
                      ) : null}
                      <span className="absolute top-0 left-0 bg-primary px-4 py-2 text-[0.62rem] font-semibold tracking-[0.2em] text-primary-foreground uppercase">
                        Sorotan
                      </span>
                    </div>
                    <div className="pt-6">
                      <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-primary uppercase">
                        {featured.category.name}
                      </p>
                      <h3 className="font-heading mt-3 text-2xl leading-[1.15] font-semibold text-balance transition-colors duration-300 group-hover:text-primary sm:text-4xl">
                        {featured.title}
                      </h3>
                      <p className="mt-4 line-clamp-3 leading-relaxed text-muted-foreground">
                        {featured.excerpt}
                      </p>
                      {featured.publishedAt ? (
                        <p className="mt-5 flex items-center gap-3 text-xs tracking-wide text-muted-foreground/75">
                          <span className="h-px w-8 bg-gold" />
                          {new Date(featured.publishedAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                </article>
              </Reveal>

              {/* Indexed list */}
              <div className="lg:col-span-5">
                {secondary.length > 0 ? (
                  <ol className="divide-y divide-border border-t border-border">
                    {secondary.map((item, i) => (
                      <Reveal as="li" key={item.slug} delay={100 + i * 90}>
                        <Link href={`/berita/${item.slug}`} className="group flex gap-5 py-6">
                          <span className="font-heading w-8 shrink-0 pt-1 text-lg font-semibold text-gold tabular-nums">
                            {String(i + 2).padStart(2, "0")}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[0.62rem] font-semibold tracking-[0.2em] text-primary uppercase">
                              {item.category.name}
                            </p>
                            <h4 className="font-heading mt-2 line-clamp-2 text-lg leading-snug font-semibold text-balance transition-colors duration-300 group-hover:text-primary">
                              {item.title}
                            </h4>
                            {item.publishedAt ? (
                              <p className="mt-2 text-xs text-muted-foreground/75">
                                {new Date(item.publishedAt).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </p>
                            ) : null}
                          </div>
                          {item.coverImage ? (
                            <div className="relative aspect-square w-20 shrink-0 overflow-hidden bg-secondary sm:w-24">
                              <Image
                                src={item.coverImage}
                                alt={item.title}
                                fill
                                sizes="96px"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                            </div>
                          ) : null}
                        </Link>
                      </Reveal>
                    ))}
                  </ol>
                ) : (
                  <div className="flex h-full items-center border-t border-border pt-6">
                    <p className="text-sm text-muted-foreground">
                      Berita lainnya akan tampil di sini seiring bertambahnya publikasi.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <EmptyState
              icon={ArrowRight}
              title="Belum ada berita"
              description="Publikasi kegiatan WAPRES akan tampil di sini."
            />
          )}
        </div>
      </section>

      {/* ---------- Agenda ---------- */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal>
            <SectionHeading
              eyebrow="Panggung Kami"
              title="Agenda Mendatang"
              action={{ href: "/agenda", label: "Semua Agenda" }}
            />
          </Reveal>

          {events.length > 0 ? (
            <div className="border-t border-border">
              {events.map((event, i) => (
                <Reveal key={event.slug} delay={i * 90}>
                  <EventRow event={event} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={CalendarDays}
              title="Belum ada agenda mendatang"
              description="Jadwal pertunjukan berikutnya akan diumumkan di halaman ini."
            />
          )}
        </div>
      </section>

      {/* ---------- Galeri ---------- */}
      {gallery.length > 0 ? (
        <section className="border-t border-border bg-secondary/40 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <SectionHeading
                eyebrow="Dokumentasi"
                title="Dari Panggung Kami"
                action={{ href: "/galeri", label: "Buka Galeri" }}
              />
            </Reveal>
            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
                {gallery.map((item) => (
                  <Link
                    key={item.id}
                    href="/galeri"
                    className="group relative aspect-square overflow-hidden bg-secondary"
                  >
                    {item.imagePath ? (
                      <Image
                        src={item.imagePath}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : null}
                    <span className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/25" />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* ---------- CTA ---------- */}
      <section className="stage-glow grain relative overflow-hidden bg-ink py-20 text-primary-foreground sm:py-28">
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <Images className="mx-auto mb-6 size-8 text-gold" strokeWidth={1.5} />
          <h2 className="font-heading text-3xl leading-tight font-semibold text-balance text-white sm:text-5xl">
            Ingin berkolaborasi atau mengundang WAPRES tampil?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-white/60">
            Kami terbuka untuk kolaborasi lintas komunitas, undangan pentas, dan
            liputan media.
          </p>
          <Link
            href="/kontak"
            className="group mt-9 inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-xs font-semibold tracking-[0.16em] text-gold-foreground uppercase transition-colors hover:bg-white"
          >
            Hubungi Kami
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
