import type { Review } from "@/types";
import { cn } from "@/lib/cn";

export function ReviewCard({
  review,
  compact = false,
}: {
  review: Review;
  compact?: boolean;
}) {
  return (
    <article
      className={cn(
        "glass-card flex h-full flex-col justify-between p-7",
        compact ? "min-w-[320px] max-w-[380px]" : "w-full",
      )}
    >
      <div>
        <div className="flex items-center gap-1 text-[var(--color-gold)]">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={
                i < review.rating ? "text-[var(--color-gold)]" : "text-white/15"
              }
            >
              ★
            </span>
          ))}
          {review.real && (
            <span className="ml-3 font-[family-name:var(--font-accent)] text-[9px] uppercase tracking-[0.3em] text-[var(--color-gold)]/70">
              Google Review
            </span>
          )}
        </div>
        <p className="mt-4 font-[family-name:var(--font-body)] text-[15px] leading-relaxed text-white/85">
          &ldquo;{review.body}&rdquo;
        </p>
      </div>
      <div className="mt-6 border-t border-white/10 pt-4">
        <p className="font-[family-name:var(--font-sub)] text-sm text-white">
          {review.name}
        </p>
        <p className="mt-1 font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
          {review.role ? `${review.role} · ` : ""}
          {review.timeAgo}
        </p>
      </div>
    </article>
  );
}
