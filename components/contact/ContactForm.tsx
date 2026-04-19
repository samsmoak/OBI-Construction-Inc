"use client";
import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { FloatingField } from "@/components/ui/field";

const projectTypes = [
  { value: "general", label: "General Construction" },
  { value: "concrete", label: "Concrete & Cement" },
  { value: "commercial", label: "Commercial Build" },
  { value: "residential", label: "Residential Build" },
  { value: "renovation", label: "Renovation / Addition" },
  { value: "excavation", label: "Site Preparation" },
];

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [botcheck, setBotcheck] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  const submit = async () => {
    setError(null);

    if (!name || !phone || !email || !type || !details) {
      setError("Please fill out all fields so Shaun can follow up.");
      return;
    }
    if (botcheck) {
      // honeypot tripped — silently succeed to avoid signaling to bot
      setSent(true);
      return;
    }
    if (!accessKey) {
      setError(
        "Email service isn't configured yet. Please call (703) 928-6109 directly.",
      );
      return;
    }

    setSending(true);

    const typeLabel =
      projectTypes.find((t) => t.value === type)?.label ?? type;

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Lead — ${name} · ${typeLabel}`,
          from_name: "OBI Construction Website",
          name,
          email,
          phone,
          project_type: typeLabel,
          message: details,
          replyto: email,
          botcheck,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (res.ok && data?.success) {
        setSent(true);
      } else {
        setError(
          data?.message ??
            "Something went wrong sending your message. Please call (703) 928-6109 or try again.",
        );
      }
    } catch {
      setError(
        "Network error. Please check your connection or call (703) 928-6109.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div role="group" aria-label="Contact OBI Construction" className="relative">
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FloatingField id="name" label="Full Name" value={name} onChange={setName} required />
              <FloatingField id="phone" label="Phone" value={phone} onChange={setPhone} type="tel" required />
            </div>
            <FloatingField id="email" label="Email" value={email} onChange={setEmail} type="email" required />
            <FloatingField
              id="project-type"
              label="Project Type"
              value={type}
              onChange={setType}
              options={projectTypes}
              required
            />
            <FloatingField
              id="details"
              label="Project Details"
              value={details}
              onChange={setDetails}
              multiline
              required
            />

            {/* Honeypot — bots will fill it in, humans never see it */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              checked={!!botcheck}
              onChange={(e) => setBotcheck(e.target.checked ? "true" : "")}
              style={{ position: "absolute", left: "-9999px", opacity: 0 }}
              aria-hidden="true"
            />

            {error && (
              <p className="font-[family-name:var(--font-sub)] text-xs text-red-400">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={submit}
              disabled={sending}
              data-cursor="link"
              className="group relative inline-flex h-14 w-full items-center justify-center gap-3 bg-[var(--color-gold)] px-6 font-[family-name:var(--font-accent)] text-xs uppercase tracking-[0.25em] text-[#0a0a0a] transition-all hover:bg-[var(--color-gold-light)] disabled:opacity-60"
            >
              {sending ? (
                <span className="inline-flex items-center gap-3">
                  <span className="inline-block h-3 w-3 animate-spin border border-[#0a0a0a] border-t-transparent" />
                  Sending...
                </span>
              ) : (
                <>
                  Send Message
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </>
              )}
            </button>

            <p className="mt-3 font-[family-name:var(--font-sub)] text-[11px] text-[var(--color-muted)]">
              By submitting you agree to be contacted by OBI Construction. We
              never share your details.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6 border border-[var(--color-gold)]/50 bg-[var(--color-surface)] p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 14 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-gold)] text-[#0a0a0a]"
            >
              <Check size={32} strokeWidth={3} />
            </motion.div>
            <h3 className="font-[family-name:var(--font-display)] text-3xl">
              Message received.
            </h3>
            <p className="max-w-sm font-[family-name:var(--font-body)] text-sm text-white/70">
              We&apos;ll be in touch within 24 hours. Shaun personally reviews
              every inbound project request.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
