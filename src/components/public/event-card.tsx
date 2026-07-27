import { CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { isPastDate } from "@/lib/date";

export type EventCardItem = {
  slug: string;
  title: string;
  location: string;
  startAt: Date;
  posterImage: string | null;
};

export function EventCard({ event }: { event: EventCardItem }) {
  const isPast = isPastDate(event.startAt);

  return (
    <article className="group">
      <Link href={`/agenda/${event.slug}`} className="block">
        <div className="relative aspect-3/4 w-full overflow-hidden bg-muted">
          {event.posterImage ? (
            <Image
              src={event.posterImage}
              alt={event.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-primary/90">
              <CalendarDays className="size-10 text-primary-foreground/50" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent" />
          <Badge
            variant={isPast ? "secondary" : "default"}
            className="absolute top-3 left-3 rounded-sm"
          >
            {isPast ? "Selesai" : "Akan Datang"}
          </Badge>
          <div className="absolute inset-x-0 bottom-0 space-y-1 p-4 text-white">
            <p className="flex items-center gap-1.5 text-xs font-medium text-white/80">
              <CalendarDays className="size-3.5 shrink-0" />
              {event.startAt.toLocaleString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h3 className="font-heading line-clamp-2 text-lg leading-snug font-semibold text-balance">
              {event.title}
            </h3>
            <p className="flex items-center gap-1.5 text-xs text-white/80">
              <MapPin className="size-3.5 shrink-0" />
              <span className="line-clamp-1">{event.location}</span>
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
