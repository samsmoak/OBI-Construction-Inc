import Link from "next/link";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-gold)] py-20 md:py-28">
      {/* Animated geometric pattern background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent 0 30px, #0a0a0a 30px 31px), repeating-linear-gradient(-45deg, transparent 0 30px, #0a0a0a 30px 31px)",
        }}
      />
      <div
        aria-hidden
        className="absolute -top-20 -right-20 h-[340px] w-[340px] rounded-full bg-[#0a0a0a]/10 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-10 px-6 md:flex-row md:items-center lg:px-10">
        <div className="max-w-xl">
          <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[#0a0a0a]/80">
            Start Your Project
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl text-[#0a0a0a] md:text-6xl">
            Ready to Build Something Great?
          </h2>
          <p className="mt-5 font-[family-name:var(--font-body)] text-[#0a0a0a]/85 md:text-lg">
            Contact OBI Construction today for a free estimate. Shaun personally
            reviews every project request — you'll hear back within 24 hours.
          </p>
        </div>
        <Link
          href="/contact"
          data-cursor="link"
          className="group relative inline-flex h-14 items-center gap-3 bg-[#0a0a0a] px-8 font-[family-name:var(--font-accent)] text-sm uppercase tracking-[0.25em] text-white transition-all hover:bg-[#1a1a1a]"
        >
          Get Your Free Quote
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
