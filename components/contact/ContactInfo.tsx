import { Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/stats";

export function ContactInfo() {
  return (
    <div className="space-y-10">
      <div className="flex items-start gap-5">
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--color-gold)] text-[var(--color-gold)]">
          <Phone size={18} />
        </span>
        <div>
          <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Call Direct
          </p>
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            data-cursor="link"
            className="relative mt-2 inline-block font-[family-name:var(--font-display)] text-3xl text-white"
          >
            <span className="gold-underline">{siteConfig.phone}</span>
            <span className="absolute -right-5 top-2 inline-flex h-2 w-2 animate-ping rounded-full bg-[var(--color-gold)]" />
          </a>
        </div>
      </div>

      <div className="flex items-start gap-5">
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--color-gold)] text-[var(--color-gold)]">
          <MapPin size={18} />
        </span>
        <div>
          <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Headquarters
          </p>
          <p className="mt-2 font-[family-name:var(--font-sub)] text-lg text-white">
            {siteConfig.address}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-5">
        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--color-gold)] text-[var(--color-gold)]">
          <Clock size={18} />
        </span>
        <div>
          <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Hours
          </p>
          <p className="mt-2 font-[family-name:var(--font-sub)] text-lg text-white">
            {siteConfig.hours}
          </p>
        </div>
      </div>

      <div>
        <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
          Service Areas
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {siteConfig.serviceAreas.map((a) => (
            <span
              key={a}
              className="inline-flex items-center rounded-full border border-[var(--color-gold)]/40 px-4 py-1.5 font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]"
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
