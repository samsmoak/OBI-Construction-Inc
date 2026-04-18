"use client";
import * as React from "react";
import { useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { motion } from "framer-motion";

interface Props {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export function StatCounter({ value, suffix = "", decimals, duration = 2 }: Props) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const dec = decimals ?? (Number.isInteger(value) ? 0 : 1);
  const rounded = useTransform(count, (v) => v.toFixed(dec));

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, value, duration, count]);

  return (
    <span
      ref={ref}
      className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7vw,5.5rem)] text-white leading-none"
    >
      <motion.span>{rounded}</motion.span>
      <span className="text-[var(--color-gold)]">{suffix}</span>
    </span>
  );
}
