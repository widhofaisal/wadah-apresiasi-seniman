export function PublicPageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-border/70 bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-gold uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-primary-foreground/75">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
