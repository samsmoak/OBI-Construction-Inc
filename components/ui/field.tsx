"use client";
import * as React from "react";
import { cn } from "@/lib/cn";

interface FloatingFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  multiline?: boolean;
  options?: { value: string; label: string }[];
  required?: boolean;
}

export function FloatingField({
  id,
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
  options,
  required,
}: FloatingFieldProps) {
  const [focused, setFocused] = React.useState(false);
  const floated = focused || value.length > 0;

  const base =
    "peer w-full bg-transparent border border-[var(--color-border)] px-4 pt-6 pb-2 text-white outline-none transition-all duration-300 font-[family-name:var(--font-body)] text-sm";
  const active =
    "focus:border-[var(--color-gold)] focus:shadow-[0_0_0_1px_var(--color-gold),0_0_24px_rgba(201,168,76,0.25)]";

  return (
    <div className="relative w-full" data-cursor="link">
      {options ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          className={cn(base, active, "h-14 pr-10 appearance-none")}
        >
          <option value=""></option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-[#0a0a0a]">
              {o.label}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          rows={5}
          required={required}
          className={cn(base, active, "resize-none")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          className={cn(base, active, "h-14")}
        />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 font-[family-name:var(--font-accent)] uppercase tracking-[0.22em] text-[10px] transition-all duration-300",
          floated
            ? "top-2 text-[var(--color-gold)]"
            : "top-5 text-[var(--color-muted)] text-xs",
        )}
      >
        {label}
        {required && <span className="ml-1 text-[var(--color-gold)]">*</span>}
      </label>
      {options && (
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-gold)]">
          ▾
        </span>
      )}
    </div>
  );
}
