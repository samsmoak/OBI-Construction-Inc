"use client";
import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export function TeamShaun() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const rotX = useTransform(sy, [-50, 50], [8, -8]);
  const rotY = useTransform(sx, [-50, 50], [-8, 8]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-16 max-w-2xl">
          <p className="font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.35em] text-[var(--color-gold)]">
            The Team
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[1.02] md:text-6xl">
            Meet Shaun.
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={reset}
            style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
            className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden"
          >
            <div className="absolute -inset-3 border border-[var(--color-gold)]/60" />
            <div className="absolute inset-0 overflow-hidden bg-[var(--color-surface)]">
              <Image
                src="/images/team/shaun.jpg"
                alt="Shaun — OBI Construction Project Lead & Founder"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <span className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-white/80">
                ★ 4.8 Rated
              </span>
              <span className="inline-flex items-center bg-[var(--color-gold)] px-3 py-1 font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]">
                Project Lead
              </span>
            </div>
          </motion.div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-6xl md:text-7xl">
              Shaun
            </h3>
            <p className="mt-2 font-[family-name:var(--font-sub)] text-lg italic text-[var(--color-gold)]">
              Project Lead & Founder
            </p>
            <p className="mt-8 font-[family-name:var(--font-body)] leading-relaxed text-white/80">
              Shaun has spent more than a decade running concrete, commercial,
              and residential projects across the DC metro. He is your project's
              single point of contact — the person who walks the site with you,
              prices the work, runs the crew, and stands behind the punchlist.
            </p>
            <p className="mt-4 font-[family-name:var(--font-body)] leading-relaxed text-white/60">
              Clients describe him as "the only contractor who actually answers
              his phone." That phone number is above — we encourage you to use
              it.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-10">
              <div>
                <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
                  Direct
                </p>
                <a
                  href="tel:+17039286109"
                  data-cursor="link"
                  className="gold-underline mt-1 block font-[family-name:var(--font-sub)] text-white"
                >
                  (703) 928-6109
                </a>
              </div>
              <div>
                <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
                  Based In
                </p>
                <p className="mt-1 font-[family-name:var(--font-sub)] text-white">
                  Alexandria, VA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
