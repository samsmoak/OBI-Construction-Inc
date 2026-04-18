import { siteConfig } from "@/lib/stats";

export function MapEmbed() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] grayscale contrast-125">
      <iframe
        title="OBI Construction Inc. — Alexandria VA"
        src={`https://www.google.com/maps?q=${siteConfig.googleMapsQuery}&output=embed`}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-[var(--color-gold)]/40" />
    </div>
  );
}
