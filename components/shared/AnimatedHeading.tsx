"use client";
import * as React from "react";
import gsap from "gsap";
import { cn } from "@/lib/cn";

interface Props {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  mode?: "word" | "char";
  stagger?: number;
  delay?: number;
}

export function AnimatedHeading({
  children,
  className,
  as = "h2",
  mode = "word",
  stagger = 0.06,
  delay = 0,
}: Props) {
  const ref = React.useRef<HTMLHeadingElement | null>(null);

  React.useLayoutEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    // Split children text into spans
    const text = children;
    const parts =
      mode === "char"
        ? Array.from(text).map((c) => (c === " " ? "\u00A0" : c))
        : text.split(" ");

    el.innerHTML = "";
    const inner: HTMLSpanElement[] = [];
    parts.forEach((part, i) => {
      const wrap = document.createElement("span");
      wrap.style.display = "inline-block";
      wrap.style.overflow = "hidden";
      wrap.style.verticalAlign = "top";
      wrap.style.lineHeight = "1";
      wrap.style.paddingBottom = "0.18em";
      const child = document.createElement("span");
      child.style.display = "inline-block";
      child.style.willChange = "transform, opacity";
      child.textContent =
        mode === "char" ? part : part + (i < parts.length - 1 ? "\u00A0" : "");
      wrap.appendChild(child);
      el.appendChild(wrap);
      inner.push(child);
    });

    const ctx = gsap.context(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(inner, { y: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        inner,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger,
          delay,
        },
      );
    }, el);

    return () => ctx.revert();
  }, [children, mode, stagger, delay]);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={cn(
        "font-[family-name:var(--font-display)] text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
