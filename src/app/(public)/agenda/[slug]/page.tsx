import { CalendarDays, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { isPastDate } from "@/lib/date";
import { prisma } from "@/lib/db";

export const revalidate = 60;

async function getEvent(slug: string) {
  return prisma.event.findFirst({ where: { slug, status: "PUBLISHED" } });
}

export async function generateStaticParams() {
  const events = await prisma.event.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true },
    take: 50,
  });
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};

  return {
    title: event.title,
    description: event.description.slice(0, 160),
    openGraph: {
      title: event.title,
      description: event.description.slice(0, 160),
      images: event.posterImage ? [{ url: event.posterImage }] : undefined,
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const isPast = isPastDate(event.startAt);
  const dateLabel = event.startAt.toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const timeRange = event.endAt
    ? `${dateLabel} – ${event.endAt.toLocaleString("id-ID", { hour: "2-digit", minute: "2-digit" })}`
    : dateLabel;

  return (
    <article>
      {event.posterImage ? (
        <div className="relative h-[56vh] max-h-[600px] min-h-[360px] w-full overflow-hidden bg-primary">
          <Image
            src={event.posterImage}
            alt={event.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-4xl px-4 pb-10 sm:pb-14">
              <Badge
                variant={isPast ? "secondary" : "default"}
                className="mb-3 rounded-sm bg-gold text-gold-foreground"
              >
                {isPast ? "Selesai" : "Akan Datang"}
              </Badge>
              <h1 className="font-heading text-3xl leading-tight font-semibold text-balance text-white sm:text-5xl">
                {event.title}
              </h1>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        {!event.posterImage ? (
          <>
            <Badge variant={isPast ? "secondary" : "default"} className="rounded-sm">
              {isPast ? "Selesai" : "Akan Datang"}
            </Badge>
            <h1 className="font-heading mt-4 text-3xl leading-tight font-semibold text-balance sm:text-5xl">
              {event.title}
            </h1>
          </>
        ) : null}

        <div className="mt-6 space-y-3 border-b border-border pb-8 text-foreground/90">
          <p className="flex items-center gap-2.5">
            <CalendarDays className="size-5 shrink-0 text-primary" />
            {timeRange}
          </p>
          <p className="flex items-center gap-2.5">
            <MapPin className="size-5 shrink-0 text-primary" />
            {event.location}
          </p>
        </div>

        <div className="prose prose-lg mt-8 max-w-none whitespace-pre-line prose-p:text-foreground/90">
          {event.description}
        </div>
      </div>
    </article>
  );
}
