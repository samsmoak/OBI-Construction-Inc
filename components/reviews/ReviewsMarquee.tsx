import type { Review } from "@/types";
import { ReviewCard } from "./ReviewCard";

export function ReviewsMarquee({ reviews }: { reviews: Review[] }) {
  const top = reviews;
  const bottom = [...reviews].reverse();

  return (
    <div className="relative space-y-6 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent"
      />

      <div className="flex gap-6">
        <div className="flex shrink-0 animate-marquee-slow gap-6">
          {[...top, ...top].map((r, i) => (
            <ReviewCard key={`t-${i}`} review={r} compact />
          ))}
        </div>
      </div>
      <div className="flex gap-6">
        <div className="flex shrink-0 animate-marquee-reverse gap-6">
          {[...bottom, ...bottom].map((r, i) => (
            <ReviewCard key={`b-${i}`} review={r} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
