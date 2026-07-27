import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { isPastDate } from "@/lib/date";
import { cn } from "@/lib/utils";

export type EventRowItem = {
  slug: string;
  title: string;
  location: string;
  startAt: Date;
  posterImage: string | null;
};

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

/**
 * Tour-date style listing. Reads well whether there is one show or twenty,
 * which the previous poster grid did not.
 */
export function EventRow({ event }: { event: EventRowItem }) {
  const isPast = isPastDate(event.startAt);
  const day = event.startAt.getDate();
  const month = MONTHS_ID[event.startAt.getMonth()];
  const year = event.startAt.getFullYear();
  const time = event.startAt.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Link
      href={`/agenda/${event.slug}`}
      className={cn(
        "group relative flex items-center gap-5 border-b border-border py-6 transition-colors duration-300 sm:gap-8",
        isPast && "opacity-65 hover:opacity-100",
      )}
    >
      {/* Date block */}
      <div
        className={cn(
          "flex w-16 shrink-0 flex-col items-center border-r border-border pr-4 text-center sm:w-20 sm:pr-6",
          isPast ? "text-muted-foreground" : "text-primary",
        )}
      >
        <span className="font-heading text-3xl leading-none font-semibold sm:text-4xl">
          {day}
        </span>
        <span className="mt-1.5 text-[0.68rem] font-semibold tracking-[0.2em] uppercase">
          {month}
        </span>
        <span className="mt-0.5 text-[0.62rem] tracking-wide text-muted-foreground/70">
          {year}
        </span>
      </div>

      {/* Poster thumbnail */}
      {event.posterImage ? (
        <div className="relative hidden aspect-square w-20 shrink-0 overflow-hidden bg-secondary sm:block">
          <Image
            src={event.posterImage}
            alt={event.title}
            fill
            sizes="80px"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      ) : null}

      {/* Detail */}
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "mb-1.5 text-[0.62rem] font-semibold tracking-[0.24em] uppercase",
            isPast ? "text-muted-foreground" : "text-gold",
          )}
        >
          {isPast ? "Selesai" : "Akan Datang"}
        </p>
        <h3 className="font-heading line-clamp-2 text-lg leading-snug font-semibold text-balance transition-colors duration-300 group-hover:text-primary sm:text-2xl">
          {event.title}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground sm:text-sm">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5 shrink-0" />
            {time} WIB
          </span>
        </div>
      </div>

      <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary sm:size-6" />
    </Link>
  );
}
