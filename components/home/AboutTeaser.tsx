"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AboutTeaser() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const imgRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(imgRef.current, {
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
      gsap.from(contentRef.current?.querySelectorAll("[data-reveal]") || [], {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:gap-20 lg:px-10">
        <div ref={imgRef} className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/about/site.jpg"
              alt="Active OBI Construction site in Alexandria"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-[var(--color-gold)]/60" />
          </div>
          <div className="absolute -bottom-6 left-6 inline-flex items-center gap-2 bg-[var(--color-gold)] px-5 py-3 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.3em] text-[#0a0a0a] shadow-[0_10px_40px_rgba(201,168,76,0.25)] md:-bottom-8 md:-left-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]" />
            Est. Alexandria, VA
          </div>
        </div>

        <div ref={contentRef}>
          <p
            data-reveal
            className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]"
          >
            Who We Are
          </p>
          <h2
            data-reveal
            className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-[1.05] md:text-6xl"
          >
            A Legacy Built <span className="italic text-[var(--color-gold)]">One Project</span> at a Time.
          </h2>
          <p
            data-reveal
            className="mt-8 font-[family-name:var(--font-body)] leading-relaxed text-white/75"
          >
            OBI Construction is a general contractor based in Alexandria,
            Virginia. We've spent the last decade quietly building the kind of
            reputation that only comes from showing up, doing the work, and
            standing behind it. Every foundation poured, every wall framed,
            every finish set.
          </p>
          <p
            data-reveal
            className="mt-4 font-[family-name:var(--font-body)] leading-relaxed text-white/60"
          >
            We run residential additions, commercial tenant improvements, and
            heavy concrete work across Alexandria, Arlington, Fairfax, and the
            broader DC metro — with the same crew, the same standards, and the
            same phone number from the first call to the final punchlist.
          </p>

          <div data-reveal className="mt-8 h-px w-24 bg-[var(--color-gold)]" />

          <p
            data-reveal
            className="mt-6 font-[family-name:var(--font-sub)] text-sm italic text-white/80"
          >
            Led by Shaun — your project's dedicated point of contact from start
            to finish.
          </p>

          <div data-reveal className="mt-10">
            <Link
              href="/about"
              data-cursor="link"
              className="gold-underline group inline-flex items-center gap-3 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]"
            >
              Meet The Team
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
