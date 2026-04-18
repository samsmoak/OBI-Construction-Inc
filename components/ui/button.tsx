"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "gold" | "ghost" | "dark" | "link";
type Size = "sm" | "md" | "lg";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const variants: Record<Variant, string> = {
  gold:
    "bg-[var(--color-gold)] text-[#0a0a0a] hover:bg-[var(--color-gold-light)] pulse-glow",
  ghost:
    "border border-white text-white hover:bg-[var(--color-gold)] hover:text-[#0a0a0a] hover:border-[var(--color-gold)]",
  dark:
    "bg-[#0a0a0a] text-white hover:bg-[#1a1a1a] border border-[var(--color-border)]",
  link: "text-[var(--color-gold)] hover:text-[var(--color-gold-light)] px-0 py-0",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.18em]",
  md: "h-12 px-7 text-xs tracking-[0.22em]",
  lg: "h-14 px-9 text-sm tracking-[0.22em]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "gold", size = "md", className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        data-cursor="link"
        className={cn(
          "relative inline-flex items-center justify-center gap-2 font-[family-name:var(--font-accent)] uppercase transition-all duration-300",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]",
          "disabled:opacity-50 disabled:pointer-events-none",
          variant !== "link" && sizes[size],
          variants[variant],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
