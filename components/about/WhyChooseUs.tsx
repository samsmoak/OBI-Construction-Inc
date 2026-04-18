"use client";
import { SectionReveal, RevealItem } from "@/components/shared/SectionReveal";
import { ShieldCheck, Clock, Gem, Users } from "lucide-react";

const reasons = [
  {
    Icon: ShieldCheck,
    title: "Licensed & Insured",
    body: "Fully licensed, bonded, and insured for residential and commercial work across Virginia.",
  },
  {
    Icon: Clock,
    title: "On-Time Delivery",
    body: "We build your schedule before we break ground, and we deliver on it — or we communicate why.",
  },
  {
    Icon: Gem,
    title: "Quality Materials",
    body: "Every spec we write, we'd use in our own homes. No value-engineering the wrong things.",
  },
  {
    Icon: Users,
    title: "Client-First Approach",
    body: "Shaun is on your project from kickoff to final walkthrough — one point of contact, always.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative border-y border-[var(--color-border)] bg-[#0c0c0c] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Why Choose OBI
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-6xl">
            Four reasons homeowners and commercial clients keep calling.
          </h2>
        </div>

        <SectionReveal className="grid grid-cols-1 gap-px bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ Icon, title, body }) => (
            <RevealItem key={title}>
              <div className="group h-full bg-[#0c0c0c] p-8 transition-colors duration-500 hover:bg-[#141414]">
                <Icon
                  size={36}
                  strokeWidth={1.2}
                  className="text-[var(--color-gold)] transition-transform duration-500 group-hover:-translate-y-1"
                />
                <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl">
                  {title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-muted)]">
                  {body}
                </p>
              </div>
            </RevealItem>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
