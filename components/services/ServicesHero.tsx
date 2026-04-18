"use client";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { motion } from "framer-motion";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[#0a0a0a] pt-40 pb-24 md:pt-52 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0 80px, #C9A84C 80px 81px)",
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-[var(--color-gold)]" />
          <span className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            What We Build
          </span>
        </motion.div>
        <AnimatedHeading
          as="h1"
          mode="char"
          stagger={0.02}
          className="max-w-4xl font-light leading-[0.95] text-[clamp(3rem,9vw,7rem)]"
        >
          Our Services.
        </AnimatedHeading>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="mt-8 max-w-2xl font-[family-name:var(--font-sub)] text-lg text-[var(--color-muted)]"
        >
          Six construction disciplines. One team. One phone number. From site
          prep through final punchlist, we deliver premium work across
          Alexandria and the wider DC metro.
        </motion.p>
      </div>
    </section>
  );
}
