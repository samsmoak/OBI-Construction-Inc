"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionReveal, RevealItem } from "@/components/shared/SectionReveal";
import { projects } from "@/lib/projects";

export function FeaturedProjects() {
  const featured = projects.slice(0, 3);
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
              Featured Work
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-7xl">
              Selected Work.
            </h2>
          </div>
          <Link
            href="/gallery"
            data-cursor="link"
            className="group inline-flex items-center gap-3 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]"
          >
            View All Projects
            <motion.span
              aria-hidden
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </Link>
        </div>

        <SectionReveal className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {featured.map((p, i) => (
            <RevealItem
              key={p.id}
              className={i === 1 ? "md:translate-y-16" : ""}
            >
              <Link
                href="/gallery"
                data-cursor="view"
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-[var(--color-surface)]"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 bg-[var(--color-gold)] px-3 py-1.5 font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]">
                  {p.category}
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 translate-y-10 p-6 transition-transform duration-[0.7s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                  <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
                    {p.location} · {p.year}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl md:text-3xl">
                    {p.title}
                  </h3>
                </div>
              </Link>
            </RevealItem>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
