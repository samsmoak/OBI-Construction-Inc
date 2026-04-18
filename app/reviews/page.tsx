import type { Metadata } from "next";
import Link from "next/link";
import { ReviewsHeader } from "@/components/reviews/ReviewsHeader";
import { ReviewsMarquee } from "@/components/reviews/ReviewsMarquee";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { reviews } from "@/lib/reviews";
import { siteConfig } from "@/lib/stats";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Client testimonials for OBI Construction. Rated 4.8 stars on Google with reviews from homeowners and commercial clients across Alexandria and Northern Virginia.",
};

export default function ReviewsPage() {
  return (
    <>
      <ReviewsHeader />

      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl">
              Highlighted Reviews.
            </h2>
            <span className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
              {reviews.length} Verified Voices
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 6).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-y border-[var(--color-border)] bg-[#070707] py-20">
        <div className="mx-auto mb-12 max-w-[1440px] px-6 lg:px-10">
          <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Continuously Updated
          </p>
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-4xl">
            Every voice, on an endless loop.
          </h3>
        </div>
        <ReviewsMarquee reviews={reviews} />
      </section>

      <section className="relative py-24 md:py-32">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 text-center lg:px-10">
          <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Share Your Experience
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-6xl">
            Worked with us? We'd love to hear about it.
          </h2>
          <p className="mt-6 max-w-xl font-[family-name:var(--font-body)] leading-relaxed text-white/70">
            Reviews help Shaun keep the crew accountable and help future clients
            know what to expect. It takes about ninety seconds.
          </p>
          <Link
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="link"
            className="group mt-10 inline-flex h-14 items-center gap-3 bg-[var(--color-gold)] px-9 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.25em] text-[#0a0a0a] hover:bg-[var(--color-gold-light)]"
          >
            Leave Us a Review on Google
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
