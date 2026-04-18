"use client";
import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const milestones = [
  {
    year: "2014",
    title: "Founded in Alexandria",
    body: "OBI Construction is founded on a single promise: the person who quotes the work is the person who finishes it.",
  },
  {
    year: "2016",
    title: "First Commercial Contract",
    body: "Delivered a multi-phase commercial tenant fit-out ahead of schedule — building the repeat-client base we still work with today.",
  },
  {
    year: "2018",
    title: "Concrete Division Expands",
    body: "Grew the in-house concrete crew to handle structural foundations, stamped finishes, and retaining systems.",
  },
  {
    year: "2021",
    title: "Crossed 100 Projects",
    body: "Hit one hundred completed projects across Alexandria, Arlington, and Fairfax — all with the same crew standards.",
  },
  {
    year: "2024",
    title: "Serving the DC Metro",
    body: "Expanded service area across the DC metro with dedicated project leads for residential, commercial, and site-prep work.",
  },
];

export function Timeline() {
  const root = React.useRef<HTMLElement | null>(null);
  const line = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    if (!root.current || !line.current) return;
    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(line.current, { scaleY: 1 });
        return;
      }
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );
      gsap.from(root.current!.querySelectorAll("[data-node]"), {
        opacity: 0,
        y: 40,
        ease: "expo.out",
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative border-y border-[var(--color-border)] bg-[#070707] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <div className="mb-16 max-w-xl">
          <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Milestones
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-6xl">
            The Road So Far.
          </h2>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-6 top-0 h-full w-px bg-[var(--color-border)] md:left-1/2"
          />
          <div
            ref={line}
            aria-hidden
            className="absolute left-6 top-0 h-full w-px origin-top bg-[var(--color-gold)] md:left-1/2"
          />

          <ol className="relative space-y-14">
            {milestones.map((m, i) => {
              const isRight = i % 2 === 1;
              return (
                <li
                  key={m.year}
                  data-node
                  className="relative grid grid-cols-[auto_1fr] gap-6 md:grid-cols-2 md:gap-16"
                >
                  <span
                    aria-hidden
                    className="absolute left-6 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--color-gold)] shadow-[0_0_0_6px_#070707,0_0_30px_rgba(201,168,76,0.6)] md:left-1/2"
                  />
                  <div className={isRight ? "md:order-2 md:pl-16" : "md:pr-16 md:text-right"}>
                    <p className="font-[family-name:var(--font-display)] text-5xl text-[var(--color-gold)]">
                      {m.year}
                    </p>
                  </div>
                  <div className={isRight ? "md:pr-16 md:text-right" : "md:pl-16"}>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl text-white md:text-3xl">
                      {m.title}
                    </h3>
                    <p className="mt-3 font-[family-name:var(--font-body)] text-sm leading-relaxed text-[var(--color-muted)]">
                      {m.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
