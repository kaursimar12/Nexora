"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Search, ArrowLeftRight, Store, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo";
import { cn, ease } from "@/lib/utils";
import { joinWaitlist, type JoinIntent } from "@/lib/waitlist";

const intents: Array<{ value: JoinIntent; label: string; hint: string; icon: typeof Store }> = [
  { value: "offer", label: "Offer something", hint: "Skills, services, products", icon: Store },
  { value: "discover", label: "Find something", hint: "People, services, resources", icon: Search },
  { value: "both", label: "Both", hint: "Most people do", icon: ArrowLeftRight },
];

type JoinDialogProps = { open: boolean; initialIntent: JoinIntent; onClose: () => void };

export function JoinDialog({ open, initialIntent, onClose }: JoinDialogProps) {
  return (
    <AnimatePresence>
      {open && <DialogBody key="join" initialIntent={initialIntent} onClose={onClose} />}
    </AnimatePresence>
  );
}

function DialogBody({ initialIntent, onClose }: Omit<JoinDialogProps, "open">) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const [intent, setIntent] = useState<JoinIntent>(initialIntent);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  // Escape to close, focus trap, scroll lock, focus restore.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, input, [href], [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    setPending(true);
    await joinWaitlist({
      intent,
      name,
      email: String(data.get("email") ?? "").trim(),
      offering: String(data.get("offering") ?? "").trim() || undefined,
    });
    setPending(false);
    setSubmitted(name.split(" ")[0] || "there");
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-line bg-paper p-6 shadow-lift sm:p-8"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.45, ease }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-ink-3 transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="py-6 text-center"
            >
              <div className="mx-auto grid size-12 place-items-center rounded-full bg-accent-soft text-accent">
                <Check className="size-5" />
              </div>
              <h2 id={titleId} className="mt-5 text-2xl font-medium tracking-tight">
                Thanks, {submitted}.
              </h2>
              <p className="mx-auto mt-2 max-w-xs text-ink-2">
                Nexora is opening soon. We&apos;ve noted your interest and will be in touch when early access begins.
              </p>
              <Button variant="primary" className="mt-6" onClick={onClose}>
                Back to the page
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <LogoMark className="text-ink" />
              <h2 id={titleId} className="mt-4 text-2xl font-medium tracking-tight">
                Join Nexora early
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-2">
                We&apos;re opening soon. Tell us how you&apos;d like to take part.
              </p>

              <fieldset className="mt-6">
                <legend className="text-xs font-medium uppercase tracking-[0.14em] text-ink-3">I want to</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {intents.map(({ value, label, hint, icon: Icon }) => (
                    <label
                      key={value}
                      className={cn(
                        "relative flex cursor-pointer flex-col gap-1 rounded-2xl border p-3 text-left transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                        intent === value ? "border-ink bg-canvas" : "border-line hover:border-ink/25",
                      )}
                    >
                      <input
                        type="radio"
                        name="intent"
                        value={value}
                        checked={intent === value}
                        onChange={() => setIntent(value)}
                        className="sr-only"
                      />
                      <Icon className={cn("size-4", intent === value ? "text-accent" : "text-ink-3")} aria-hidden />
                      <span className="text-[13px] font-medium leading-tight">{label}</span>
                      <span className="text-[11px] leading-tight text-ink-3">{hint}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 space-y-3">
                <Field label="Your name" name="name" autoComplete="name" inputRef={firstFieldRef} />
                <Field label="Email" name="email" type="email" autoComplete="email" />
                <AnimatePresence initial={false}>
                  {intent !== "discover" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <Field label="What do you offer?" name="offering" placeholder="e.g. Food boxes, catering, equipment repair" required={false} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Button type="submit" variant="accent" size="lg" className="mt-6 w-full" disabled={pending}>
                {pending ? "Saving…" : "Request early access"}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
};

function Field({ label, name, type = "text", autoComplete, placeholder, required = true, inputRef }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-[13px] font-medium text-ink-2">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-1.5 h-11 w-full rounded-xl border border-line bg-canvas/60 px-3.5 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-ink-3 focus:border-ink/40 focus:bg-paper focus:shadow-[0_0_0_4px_rgb(228_87_46/0.12)]"
      />
    </div>
  );
}
