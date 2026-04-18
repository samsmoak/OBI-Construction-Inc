import type { Metadata } from "next";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CTABanner } from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Selected work from OBI Construction — commercial, residential, and concrete projects across Northern Virginia.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-[#0a0a0a] pt-40 pb-16 md:pt-52 md:pb-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--color-gold)]" />
            <span className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
              Selected Projects
            </span>
          </div>
          <AnimatedHeading
            as="h1"
            mode="char"
            stagger={0.02}
            className="font-light leading-[0.95] text-[clamp(3rem,9vw,7rem)]"
          >
            Our Work.
          </AnimatedHeading>
          <p className="mt-6 max-w-2xl font-[family-name:var(--font-sub)] text-lg text-[var(--color-muted)]">
            A decade of foundations, renovations, and fit-outs across Alexandria,
            Arlington, Fairfax, and the DC metro.
          </p>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <GalleryGrid />
      </section>
      <CTABanner />
    </>
  );
}
