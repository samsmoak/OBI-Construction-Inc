"use client";
import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/types";

interface Props {
  project: Project | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ project, onClose, onPrev, onNext }: Props) {
  React.useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0a0a0a]/95 backdrop-blur-md p-6 md:p-12"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full max-w-6xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close"
              onClick={onClose}
              data-cursor="link"
              className="absolute -top-2 right-0 z-20 flex h-10 w-10 items-center justify-center text-white hover:text-[var(--color-gold)] md:-top-10"
            >
              <X size={28} />
            </button>
            <button
              aria-label="Previous"
              onClick={onPrev}
              data-cursor="link"
              className="absolute left-0 top-1/2 z-20 -translate-y-1/2 -translate-x-4 flex h-12 w-12 items-center justify-center border border-[var(--color-gold)]/50 text-[var(--color-gold)] transition-all hover:bg-[var(--color-gold)] hover:text-[#0a0a0a] md:-translate-x-16"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              aria-label="Next"
              onClick={onNext}
              data-cursor="link"
              className="absolute right-0 top-1/2 z-20 -translate-y-1/2 translate-x-4 flex h-12 w-12 items-center justify-center border border-[var(--color-gold)]/50 text-[var(--color-gold)] transition-all hover:bg-[var(--color-gold)] hover:text-[#0a0a0a] md:translate-x-16"
            >
              <ChevronRight size={24} />
            </button>

            <div className="relative flex-1 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="mt-6 flex flex-col gap-2 border-t border-[var(--color-border)] pt-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="font-[family-name:var(--font-accent)] text-[10px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
                  {project.category} · {project.location} · {project.year}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-white md:text-4xl">
                  {project.title}
                </h3>
              </div>
              <p className="max-w-md font-[family-name:var(--font-body)] text-sm text-[var(--color-muted)]">
                {project.summary}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
