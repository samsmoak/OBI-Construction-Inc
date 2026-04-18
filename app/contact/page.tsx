import type { Metadata } from "next";
import { AnimatedHeading } from "@/components/shared/AnimatedHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { R3FContactCorner } from "@/components/three/R3FBackground";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact OBI Construction for a free estimate. Based in Alexandria, VA — serving Arlington, Fairfax, Northern Virginia, and the DC Metro.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-52 md:pb-32">
      <R3FContactCorner />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-[var(--color-gold)]" />
          <span className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Start Your Project
          </span>
        </div>
        <AnimatedHeading
          as="h1"
          className="font-light leading-[0.95] text-[clamp(2.8rem,8.5vw,6.5rem)]"
          stagger={0.08}
        >
          Let's Build Together.
        </AnimatedHeading>
        <p className="mt-8 max-w-2xl font-[family-name:var(--font-sub)] text-lg text-[var(--color-muted)]">
          Reach out for a free estimate on your next project. Shaun personally
          reviews every request — you'll hear back within 24 hours.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">
          <div className="order-2 md:order-1">
            <ContactForm />
          </div>
          <div className="order-1 space-y-12 md:order-2">
            <ContactInfo />
            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
