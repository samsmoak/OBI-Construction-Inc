import Link from "next/link";
import { siteConfig } from "@/lib/stats";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-[#070707]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent opacity-40" />
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              data-cursor="link"
              className="inline-block font-[family-name:var(--font-display)] text-4xl font-semibold text-white"
            >
              OBI<span className="text-[var(--color-gold)]">.</span>
            </Link>
            <p className="mt-4 max-w-md font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-muted)]">
              {siteConfig.tagline} Premium general construction, concrete, and
              cement work across Northern Virginia and the DC metro area.
            </p>
            <p className="mt-6 font-[family-name:var(--font-accent)] text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Licensed & Insured · Serving Northern Virginia Since Day One
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-accent)] text-[11px] uppercase tracking-[0.3em] text-white">
              Navigate
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    data-cursor="link"
                    className="gold-underline font-[family-name:var(--font-sub)] text-sm text-[var(--color-muted)] hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-accent)] text-[11px] uppercase tracking-[0.3em] text-white">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 font-[family-name:var(--font-sub)] text-sm text-[var(--color-muted)]">
              <li>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  data-cursor="link"
                  className="gold-underline text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>{siteConfig.address}</li>
              <li>
                <span className="text-[var(--color-gold)]">●</span>{" "}
                {siteConfig.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted-2)] md:flex-row md:items-center">
          <span>
            © {new Date().getFullYear()} OBI Construction Inc. All Rights
            Reserved.
          </span>
          <span className="font-[family-name:var(--font-accent)] tracking-[0.22em] uppercase">
            Built in Alexandria, VA
          </span>
        </div>
      </div>
    </footer>
  );
}
