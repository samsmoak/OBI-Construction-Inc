"use client";
import { StatCounter } from "@/components/shared/StatCounter";
import { stats } from "@/lib/stats";
import { SectionReveal, RevealItem } from "@/components/shared/SectionReveal";

export function TrustBar() {
  return (
    <section className="relative border-b border-[var(--color-border)] bg-[#0c0c0c]">
      <SectionReveal className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-10 px-6 py-14 md:grid-cols-4 md:gap-y-0 md:py-20 lg:px-10">
        {stats.map((s, i) => (
          <RevealItem
            key={s.label}
            className={
              "flex flex-col items-start md:border-l md:border-[var(--color-border)] md:pl-8 " +
              (i === 0 ? "md:border-l-0 md:pl-0" : "")
            }
          >
            <StatCounter value={s.value} suffix={s.suffix} />
            <span className="mt-3 font-[family-name:var(--font-accent)] text-[11px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
              {s.label}
            </span>
          </RevealItem>
        ))}
      </SectionReveal>
    </section>
  );
}
