"use client";
import { motion } from "framer-motion";

const statements = [
  "We finish what we start — on schedule, on budget, and on speaking terms.",
  "Craft is measured on a ten-year timeline, not a final walkthrough.",
  "The same crew, the same phone number, from the first call to the last punchlist.",
];

export function Values() {
  return (
    <section className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <p className="mb-14 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
          What We Believe
        </p>
        <ul className="space-y-14 md:space-y-20">
          {statements.map((s, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-6 md:gap-10"
            >
              <span className="mt-4 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]">
                0{i + 1}
              </span>
              <p className="font-[family-name:var(--font-display)] italic text-4xl leading-[1.15] text-white md:text-6xl">
                "{s}"
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
