"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionReveal, RevealItem } from "@/components/shared/SectionReveal";
import { services } from "@/lib/services";
import { Hammer, Ruler, Building2 } from "lucide-react";

const preview = [
  {
    slug: services[0].slug,
    title: services[0].title,
    blurb:
      "Full-scope build management — permitting, crews, materials, scheduling, and a single accountable lead.",
    Icon: Hammer,
  },
  {
    slug: services[1].slug,
    title: "Concrete & Cement Work",
    blurb:
      "Foundations, slabs, stamped finishes, retaining walls — precision concrete that lasts beyond the warranty.",
    Icon: Ruler,
  },
  {
    slug: services[3].slug,
    title: "Commercial & Residential",
    blurb:
      "Ground-up builds, tenant fit-outs, additions, and custom homes delivered across the DC metro.",
    Icon: Building2,
  },
];

export function ServicesPreview() {
  return (
    <section className="relative border-y border-[var(--color-border)] bg-[#0a0a0a] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-col items-end justify-between gap-10 md:flex-row">
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
              Our Services
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-7xl">
              What We <span className="italic">Build.</span>
            </h2>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 block h-px w-40 origin-left bg-[var(--color-gold)]"
            />
          </div>
          <p className="max-w-md font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-muted)]">
            Six disciplines under one roof, one phone number, one crew that
            shows up on time. From raw site prep through final finishes.
          </p>
        </div>

        <SectionReveal className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {preview.map(({ slug, title, blurb, Icon }) => (
            <RevealItem key={slug}>
              <Link
                href="/services"
                data-cursor="link"
                className="group relative block h-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-gold)]/60 hover:shadow-[0_30px_80px_-20px_rgba(201,168,76,0.25)]"
              >
                <span className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-gold)]" />
                <Icon
                  size={34}
                  className="text-[var(--color-gold)]"
                  strokeWidth={1.3}
                />
                <h3 className="mt-8 font-[family-name:var(--font-display)] text-3xl">
                  {title}
                </h3>
                <p className="mt-4 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-muted)]">
                  {blurb}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-[family-name:var(--font-accent)] text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
                  Learn More
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
