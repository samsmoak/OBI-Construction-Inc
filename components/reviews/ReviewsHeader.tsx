"use client";
import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";

export function ReviewsHeader() {
  return (
    <section className="relative border-b border-[var(--color-border)] bg-[#0a0a0a] pt-40 pb-20 md:pt-52 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--color-gold)]" />
              <span className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
                Testimonials
              </span>
            </div>
            <AnimatedHeading
              as="h1"
              className="font-light leading-[0.95] text-[clamp(2.8rem,8vw,6rem)]"
              stagger={0.07}
            >
              What Our Clients Say.
            </AnimatedHeading>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex flex-col items-start gap-4 md:items-end md:text-right"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-[family-name:var(--font-display)] text-[7rem] leading-none text-[var(--color-gold)]">
                4.8
              </span>
              <span className="font-[family-name:var(--font-display)] text-3xl text-white/50">
                / 5
              </span>
            </div>
            <div className="flex items-center gap-1 text-[var(--color-gold)] text-xl">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.1, ease: "backOut" }}
                >
                  ★
                </motion.span>
              ))}
            </div>
            <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.35em] text-[var(--color-muted)]">
              Based on Google Reviews
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
