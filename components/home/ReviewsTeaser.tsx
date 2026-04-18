"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { reviews } from "@/lib/reviews";

export function ReviewsTeaser() {
  const featured = reviews.find((r) => r.id === "josh-anderson")!;
  return (
    <section className="relative overflow-hidden border-t border-[var(--color-border)] bg-[#070707] py-24 md:py-36">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 font-[family-name:var(--font-display)] text-[30rem] leading-none text-[var(--color-gold)]/10 select-none"
      >
        “
      </span>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center lg:px-10">
        <div className="flex items-center gap-1 text-[var(--color-gold)]">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5, ease: "backOut" }}
              className="text-xl"
            >
              ★
            </motion.span>
          ))}
        </div>
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="mt-8 font-[family-name:var(--font-display)] text-2xl leading-[1.35] text-balance md:text-4xl"
        >
          “{featured.body}”
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <span className="font-[family-name:var(--font-sub)] text-sm tracking-[0.25em] text-white">
            — {featured.name.toUpperCase()}
          </span>
          <span className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.35em] text-[var(--color-muted)]">
            4.8 Stars · 6 Google Reviews
          </span>
        </motion.div>

        <Link
          href="/reviews"
          data-cursor="link"
          className="gold-underline group mt-10 inline-flex items-center gap-3 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]"
        >
          Read All Reviews
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
