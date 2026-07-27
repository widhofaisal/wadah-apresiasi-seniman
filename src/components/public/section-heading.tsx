import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  action,
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  action?: { href: string; label: string };
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";

  return (
    <div className={cn("mb-10", className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          {eyebrow ? (
            <p className="mb-2 flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.28em] text-gold uppercase">
              <span className="size-1.5 rotate-45 bg-gold" />
              {eyebrow}
            </p>
          ) : null}
          <h2
            className={cn(
              "font-heading text-3xl leading-[1.1] font-semibold text-balance sm:text-4xl",
              isDark && "text-primary-foreground",
            )}
          >
            {title}
          </h2>
        </div>

        {action ? (
          <Link
            href={action.href}
            className={cn(
              "group flex shrink-0 items-center gap-2 pb-1.5 text-sm font-semibold tracking-wide uppercase transition-colors",
              isDark
                ? "text-primary-foreground/70 hover:text-gold"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            {action.label}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        ) : null}
      </div>
      <div
        className={cn(
          "rule-fade mt-5 h-px w-full",
          isDark && "opacity-60",
        )}
      />
    </div>
  );
}
