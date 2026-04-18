"use client";
import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "link" | "view";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.45 });

  const [mode, setMode] = React.useState<CursorMode>("default");
  const [enabled, setEnabled] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const el = document.elementFromPoint(
        e.clientX,
        e.clientY,
      ) as HTMLElement | null;
      if (!el) {
        setMode("default");
        return;
      }
      const closest = el.closest<HTMLElement>("[data-cursor]");
      const attr = closest?.dataset.cursor as CursorMode | undefined;
      if (attr === "view") setMode("view");
      else if (attr === "link") setMode("link");
      else if (
        el.tagName === "A" ||
        el.tagName === "BUTTON" ||
        el.closest("a, button, [role=button]")
      )
        setMode("link");
      else setMode("default");
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, visible, x, y]);

  if (!enabled) return null;

  const ringSize = mode === "view" ? 80 : mode === "link" ? 64 : 32;
  const ringBg =
    mode === "view" || mode === "link"
      ? "rgba(201,168,76,0.18)"
      : "transparent";
  const ringBorder =
    mode === "default"
      ? "rgba(201,168,76,0.85)"
      : "rgba(201,168,76,1)";

  return (
    <>
      <motion.div
        aria-hidden
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          borderColor: ringBorder,
          background: ringBg,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "tween", duration: 0.2 }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center text-[10px] tracking-[0.25em] font-[family-name:var(--font-accent)] text-[var(--color-gold)]"
      >
        {mode === "view" && "VIEW"}
      </motion.div>
      <motion.div
        aria-hidden
        style={{
          x,
          y,
          opacity: visible && mode === "default" ? 1 : 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[4px] -mt-[4px] h-2 w-2 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
