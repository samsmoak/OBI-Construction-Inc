const items = [
  "General Construction",
  "Concrete & Cement",
  "Commercial Builds",
  "Residential Projects",
  "Alexandria VA",
  "Northern Virginia",
  "DC Metro",
  "Built Different",
];

export function StatsTicker() {
  const repeated = [...items, ...items];
  return (
    <div className="relative flex w-full overflow-hidden border-y border-[var(--color-border)] bg-[#070707] py-5">
      <div className="flex shrink-0 animate-marquee gap-10 whitespace-nowrap pr-10">
        {repeated.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-[family-name:var(--font-accent)] text-[13px] tracking-[0.4em] uppercase text-white/60"
          >
            {t}
            <span className="text-[var(--color-gold)]">✦</span>
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="flex shrink-0 animate-marquee gap-10 whitespace-nowrap pr-10"
      >
        {repeated.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-[family-name:var(--font-accent)] text-[13px] tracking-[0.4em] uppercase text-white/60"
          >
            {t}
            <span className="text-[var(--color-gold)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
