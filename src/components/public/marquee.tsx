import { cn } from "@/lib/utils";

/**
 * Gig-poster style scrolling strip. The phrase list is duplicated so the
 * -50% keyframe loops seamlessly; the copy is hidden from assistive tech
 * to avoid reading the same words twice.
 */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y border-gold/25 bg-ink py-2.5 select-none",
        className,
      )}
    >
      <div className="marquee-track flex shrink-0 items-center gap-8 pr-8">
        {items.map((item, i) => (
          <Item key={`a-${i}`} label={item} />
        ))}
      </div>
      <div className="marquee-track flex shrink-0 items-center gap-8 pr-8" aria-hidden>
        {items.map((item, i) => (
          <Item key={`b-${i}`} label={item} />
        ))}
      </div>
    </div>
  );
}

function Item({ label }: { label: string }) {
  return (
    <span className="flex shrink-0 items-center gap-8">
      <span className="text-[0.7rem] font-semibold tracking-[0.3em] text-gold/90 uppercase">
        {label}
      </span>
      <span className="size-1 shrink-0 rotate-45 bg-gold/50" />
    </span>
  );
}
