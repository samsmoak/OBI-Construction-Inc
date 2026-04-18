"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/cn";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  // Close mobile nav on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[var(--color-border)]"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-10">
          <Link
            href="/"
            data-cursor="link"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white"
          >
            OBI<span className="text-[var(--color-gold)]">.</span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => {
              const active =
                l.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  data-cursor="link"
                  className="group relative py-1 font-[family-name:var(--font-sub)] text-[13px] uppercase tracking-[0.22em] text-white/85 transition-colors hover:text-[var(--color-gold)]"
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute left-0 right-0 -bottom-1 h-px origin-left bg-[var(--color-gold)] transition-transform duration-500",
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              data-cursor="link"
              className="inline-flex h-11 items-center px-6 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.22em] text-[#0a0a0a] bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] transition-colors"
            >
              Free Quote
            </Link>
          </div>

          <button
            data-cursor="link"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="lg:hidden text-white"
          >
            <Menu size={28} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col bg-[var(--color-gold)] px-8 py-10 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[#0a0a0a]">
                OBI<span className="text-white">.</span>
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                data-cursor="link"
                className="text-[#0a0a0a]"
              >
                <X size={30} />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
              }}
              className="mt-14 flex flex-col gap-6"
            >
              {links.map((l) => (
                <motion.div
                  key={l.href}
                  variants={{
                    hidden: { y: 40, opacity: 0 },
                    show: { y: 0, opacity: 1 },
                  }}
                >
                  <Link
                    href={l.href}
                    data-cursor="link"
                    className="block font-[family-name:var(--font-display)] text-5xl text-[#0a0a0a]"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { y: 40, opacity: 0 },
                  show: { y: 0, opacity: 1 },
                }}
                className="mt-6"
              >
                <Link
                  href="/contact"
                  data-cursor="link"
                  className="inline-block border border-[#0a0a0a] px-6 py-3 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.22em] text-[#0a0a0a]"
                >
                  Free Quote →
                </Link>
              </motion.div>
            </motion.nav>
            <div className="mt-auto font-[family-name:var(--font-sub)] text-sm text-[#0a0a0a]/80">
              (703) 928-6109 · Alexandria, VA
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
