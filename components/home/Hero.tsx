"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { R3FHero } from "@/components/three/R3FBackground";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-[#0a0a0a]">
      <R3FHero />

      <div className="absolute inset-0 z-[5]">
        <Image
          src="/images/hero/hero-1.jpg"
          alt="Dramatic construction site at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/30 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 to-transparent" />
      </div>

      {/* Secondary R3F layer on top of image, blended in so wireframe threads through */}
      <div className="pointer-events-none absolute inset-0 z-[6] opacity-40 mix-blend-screen">
        <R3FHero />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-center px-6 pt-24 lg:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-[var(--color-gold)]" />
          <span className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Alexandria, VA · Since Day One
          </span>
        </motion.div>

        <AnimatedHeading
          as="h1"
          className="font-light text-white leading-[0.95] text-[clamp(3.4rem,9.5vw,7.5rem)]"
          stagger={0.09}
          delay={0.1}
        >
          OBI Construction
        </AnimatedHeading>
        <AnimatedHeading
          as="h1"
          className="italic font-light text-[var(--color-gold)] leading-[0.95] text-[clamp(3.4rem,9.5vw,7.5rem)]"
          stagger={0.09}
          delay={0.55}
        >
          Built Different.
        </AnimatedHeading>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
          className="mt-8 max-w-xl font-[family-name:var(--font-sub)] text-base leading-relaxed text-white/75 md:text-lg"
        >
          Premium general construction, concrete, and cement services across
          Northern Virginia and the DC Metro Area.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.9 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href="/gallery"
            data-cursor="link"
            className="pulse-glow group inline-flex h-14 items-center justify-center gap-3 bg-[var(--color-gold)] px-9 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.25em] text-[#0a0a0a] transition-all hover:bg-[var(--color-gold-light)]"
          >
            View Our Work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/contact"
            data-cursor="link"
            className="group inline-flex h-14 items-center justify-center gap-3 border border-white/90 px-9 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.25em] text-white transition-all hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[#0a0a0a]"
          >
            Get a Quote
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.4em] text-white/60">
          Scroll
        </span>
        <div className="relative h-16 w-px overflow-hidden bg-white/15">
          <span className="absolute left-0 top-0 h-4 w-px animate-scroll-down bg-[var(--color-gold)]" />
        </div>
      </motion.div>

      {/* Phone corner badge */}
      <div className="absolute right-6 bottom-8 z-10 hidden items-center gap-3 lg:flex">
        <span className="font-[family-name:var(--font-accent)] text-[11px] uppercase tracking-[0.3em] text-white/50">
          Call
        </span>
        <a
          href="tel:+17039286109"
          data-cursor="link"
          className="gold-underline font-[family-name:var(--font-sub)] text-sm text-white"
        >
          (703) 928-6109
        </a>
      </div>
    </section>
  );
}
