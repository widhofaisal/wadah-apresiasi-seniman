import { cn } from "@/lib/utils";

// Fixed amplitudes keep server and client markup identical (no hydration drift).
const BARS = [
  12, 26, 44, 30, 58, 74, 46, 88, 62, 34, 20, 48, 70, 96, 66, 40, 24, 52, 80, 60,
  36, 18, 42, 68, 92, 72, 50, 28, 16, 38, 64, 86, 58, 32, 22, 46, 76, 54, 30, 14,
  40, 66, 90, 62, 38, 20, 44, 72, 84, 56, 34, 18, 30, 52, 78, 48, 26, 14, 22, 12,
];

/**
 * Soundwave rule used to separate major sections — the strongest "this is a
 * music collective" signal on the page without adding an image request.
 */
export function WaveDivider({
  className,
  tone = "muted",
}: {
  className?: string;
  tone?: "muted" | "gold";
}) {
  return (
    <div className={cn("flex w-full justify-center overflow-hidden px-4", className)} aria-hidden>
      <svg
        viewBox="0 0 600 100"
        preserveAspectRatio="none"
        className={cn(
          "h-10 w-full max-w-4xl sm:h-14",
          tone === "gold" ? "text-gold/70" : "text-primary/25",
        )}
        role="presentation"
      >
        {BARS.map((amplitude, i) => (
          <rect
            key={i}
            x={i * 10 + 3}
            y={50 - amplitude / 2}
            width={3}
            height={amplitude}
            rx={1.5}
            fill="currentColor"
          />
        ))}
      </svg>
    </div>
  );
}
