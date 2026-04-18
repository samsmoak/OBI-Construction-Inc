"use client";
import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { projects as allProjects } from "@/lib/projects";
import type { Project, ProjectCategory } from "@/types";
import { Lightbox } from "./Lightbox";
import { cn } from "@/lib/cn";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", "Commercial", "Residential", "Concrete"];

export function GalleryGrid() {
  const [filter, setFilter] = React.useState<Filter>("All");
  const [active, setActive] = React.useState<Project | null>(null);

  const filtered =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  const activeIndex = active ? filtered.findIndex((p) => p.id === active.id) : -1;

  const close = () => setActive(null);
  const prev = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex - 1 + filtered.length) % filtered.length;
    setActive(filtered[nextIdx]);
  };
  const next = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filtered.length;
    setActive(filtered[nextIdx]);
  };

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <LayoutGroup>
          <div className="flex flex-wrap items-center gap-6 border-b border-[var(--color-border)] pb-5">
            {filters.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  data-cursor="link"
                  className={cn(
                    "relative py-2 font-[family-name:var(--font-accent)] text-sm uppercase tracking-[0.3em] transition-colors",
                    isActive ? "text-white" : "text-[var(--color-muted)] hover:text-white",
                  )}
                >
                  {f}
                  {isActive && (
                    <motion.span
                      layoutId="gallery-underline"
                      className="absolute inset-x-0 -bottom-5 h-[2px] bg-[var(--color-gold)]"
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.button
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: i * 0.04,
                }}
                onClick={() => setActive(p)}
                data-cursor="view"
                className={cn(
                  "group relative block w-full overflow-hidden bg-[var(--color-surface)] text-left",
                  i % 5 === 0 || i % 5 === 3
                    ? "aspect-[3/4]"
                    : "aspect-square",
                )}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span className="absolute left-3 top-3 z-10 inline-flex bg-[var(--color-gold)] px-3 py-1 font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]">
                  {p.category}
                </span>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-[var(--color-gold)]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-[#0a0a0a] to-transparent p-5 pt-16 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
                    {p.location} · {p.year}
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl text-white">
                    {p.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        project={active}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </>
  );
}
