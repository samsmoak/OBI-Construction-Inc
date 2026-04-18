"use client";
import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Service } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Props {
  service: Service;
  index: number;
}

export function ServiceSection({ service, index }: Props) {
  const root = React.useRef<HTMLElement | null>(null);

  React.useLayoutEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(root.current!.querySelectorAll("[data-reveal]"), {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
        },
      });
      gsap.fromTo(
        root.current!.querySelector("[data-img]"),
        { scale: 1.15 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const reversed = index % 2 === 1;

  return (
    <section
      ref={root}
      className="relative border-b border-[var(--color-border)] py-20 md:py-28"
    >
      <div
        className={
          "mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 md:grid-cols-12 md:gap-16 lg:px-10 " +
          (reversed ? "md:[&>div:first-child]:order-2" : "")
        }
      >
        <div className="md:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface)]">
            <div data-img className="absolute inset-0">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-[var(--color-gold)]/40" />
          </div>
        </div>
        <div className="flex flex-col justify-center md:col-span-6">
          <p
            data-reveal
            className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]"
          >
            0{index + 1} / 0{6}
          </p>
          <h2
            data-reveal
            className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-6xl"
          >
            {service.title}
          </h2>
          <p
            data-reveal
            className="mt-4 font-[family-name:var(--font-sub)] text-lg italic text-[var(--color-gold)]"
          >
            {service.tagline}
          </p>
          <p
            data-reveal
            className="mt-6 font-[family-name:var(--font-body)] leading-relaxed text-white/75"
          >
            {service.description}
          </p>
          <ul data-reveal className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 font-[family-name:var(--font-body)] text-sm text-white/80"
              >
                <span className="mt-[0.55rem] h-[6px] w-[6px] shrink-0 bg-[var(--color-gold)]" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
