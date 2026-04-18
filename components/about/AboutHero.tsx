"use client";
import Image from "next/image";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { motion } from "framer-motion";

export function AboutHero() {
  return (
    <section className="relative h-[80svh] min-h-[620px] w-full overflow-hidden border-b border-[var(--color-border)] bg-[#0a0a0a]">
      <Image
        src="/images/about/team.jpg"
        alt="OBI Construction crew on-site"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a]" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-16 pt-40 md:pb-24 md:pt-52 lg:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-[var(--color-gold)]" />
          <span className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Who We Are
          </span>
        </motion.div>
        <AnimatedHeading
          as="h1"
          className="max-w-5xl font-light leading-[0.95] text-[clamp(2.8rem,8.5vw,6.5rem)]"
          stagger={0.07}
        >
          About OBI Construction.
        </AnimatedHeading>
      </div>
    </section>
  );
}
