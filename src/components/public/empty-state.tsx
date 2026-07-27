import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center border border-dashed border-border bg-secondary/40 px-6 py-20 text-center">
      <span className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary/8 text-primary">
        <Icon className="size-6" />
      </span>
      <p className="font-heading text-xl font-semibold">{title}</p>
      {description ? (
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
