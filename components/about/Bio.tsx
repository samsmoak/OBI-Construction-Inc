"use client";
import { motion } from "framer-motion";

export function Bio() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]"
        >
          Our Story
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-7xl"
        >
          A general contractor built on{" "}
          <span className="italic text-[var(--color-gold)]">showing up.</span>
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-[family-name:var(--font-body)] text-lg leading-[1.8] text-white/80"
          >
            OBI Construction Inc. is an Alexandria-based general contractor led
            by Shaun — a project lead with more than a decade of hands-on
            experience running concrete, commercial, and residential work across
            Northern Virginia. We were founded with a simple idea: the person
            who answers the phone should also be the person who owns the
            schedule, the budget, and the quality of the finish.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-[family-name:var(--font-body)] leading-[1.8] text-white/65"
          >
            Over the years we've poured foundations for warehouses, finished
            basements for families, delivered tenant fit-outs for retailers, and
            restored historic masonry. Every project runs through the same
            crew, the same standards, and the same phone number. That's the
            legacy we're building — one project at a time.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
