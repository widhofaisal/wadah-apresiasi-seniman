import type { Metadata } from "next";
import { EventCard } from "@/components/public/event-card";
import { PublicPageHeader } from "@/components/public/page-header";
import { prisma } from "@/lib/db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Agenda",
  description: "Jadwal pertunjukan dan kegiatan WAPRES di Kota Lama Semarang.",
};

export default async function AgendaPage() {
  const now = new Date();
  const [upcoming, past] = await Promise.all([
    prisma.event.findMany({
      where: { status: "PUBLISHED", startAt: { gte: now } },
      orderBy: { startAt: "asc" },
    }),
    prisma.event.findMany({
      where: { status: "PUBLISHED", startAt: { lt: now } },
      orderBy: { startAt: "desc" },
      take: 6,
    }),
  ]);

  return (
    <div>
      <PublicPageHeader
        eyebrow="Panggung Kami"
        title="Agenda"
        description="Jangan lewatkan pertunjukan dan kegiatan WAPRES berikutnya."
      />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:py-20">
        <section>
          <p className="mb-6 border-b border-border pb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Akan Datang
          </p>
          {upcoming.length === 0 ? (
            <p className="text-muted-foreground">Belum ada agenda mendatang.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          )}
        </section>

        {past.length > 0 ? (
          <section>
            <p className="mb-6 border-b border-border pb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Sudah Berlangsung
            </p>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
