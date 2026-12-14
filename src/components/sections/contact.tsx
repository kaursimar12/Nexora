"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Handshake, HelpCircle, Megaphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionIntro } from "@/components/ui/section-intro";
import { DrawnAccent, WordReveal } from "@/components/motion/text";
import { contactTopics, validateContact, type ContactErrors, type ContactTopic } from "@/lib/contact";
import { cn, ease } from "@/lib/utils";

const topicInfo: Record<ContactTopic, { icon: typeof HelpCircle; text: string }> = {
  "General question": { icon: HelpCircle, text: "How Nexora works and who it's for" },
  Partnership: { icon: Handshake, text: "Organisations, schools and communities" },
  "Press & media": { icon: Megaphone, text: "Stories, interviews and assets" },
  "Early access": { icon: Sparkles, text: "Joining, profiles and getting started" },
};

type Status = "idle" | "sending" | "sent" | "failed";

export function Contact() {
  const [topic, setTopic] = useState<ContactTopic>("General question");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const input = { name: fd.get("name"), email: fd.get("email"), topic, message: fd.get("message") };
    const { data, errors: found } = validateContact(input);
    setErrors(found);
    if (!data) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setSentTo(data.name.split(" ")[0]);
        setStatus("sent");
        form.reset();
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="contact" data-chapter="Contact" aria-labelledby="contact-title" className="relative flex min-h-svh flex-col justify-center pb-12 pt-24 md:pb-16">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)] gap-12 px-5 sm:px-8 lg:px-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionIntro
            size="md"
            index="04"
            label="Contact"
            title={
              <WordReveal id="contact-title">
                Want to be part of it? <DrawnAccent className="text-accent">Let&apos;s talk.</DrawnAccent>
              </WordReveal>
            }
            text="Whether you're launching a brand, running a factory or looking for your next office, Nexora is for you. Have a question, want early access or want to partner with us? Write to us and the team will get back to you."
          />
          <ul className="mt-10 space-y-3">
            {contactTopics.map((t, i) => {
              const { icon: Icon, text } = topicInfo[t];
              return (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.08 }}
                  className="group flex items-start gap-3"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-paper text-accent transition-[transform,background-color,color,border-color] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[15px] font-medium transition-transform duration-300 group-hover:translate-x-1">{t}</span>
                    <span className="block text-sm text-ink-3">{text}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease }}
          className="relative self-start overflow-hidden rounded-[2rem] border border-line bg-paper p-6 shadow-card sm:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
                role="status"
              >
                <span className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-6 text-2xl font-medium tracking-tight">Thanks, {sentTo}. Message received.</h3>
                <p className="mt-2 max-w-sm text-ink-2">We read every message and will reply to the email address you gave us.</p>
                <Button variant="secondary" className="mt-6" onClick={() => setStatus("idle")}>
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <motion.form key="form" noValidate onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <fieldset>
                  <legend className="text-[13px] font-medium text-ink-2">What&apos;s it about?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {contactTopics.map((t) => (
                      <label
                        key={t}
                        className={cn(
                          "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                          topic === t ? "border-ink bg-ink text-paper" : "border-line text-ink-2 hover:border-ink/25 hover:text-ink",
                        )}
                      >
                        <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" autoComplete="name" error={errors.name} />
                  <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
                </div>
                <div className="mt-4">
                  <Field label="Message" name="message" multiline error={errors.message} placeholder="Tell us a little about what you need…" />
                </div>

                <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs text-ink-3" aria-live="polite">
                    {status === "failed" ? (
                      <span className="text-accent-strong">Something went wrong sending your message. Please try again.</span>
                    ) : (
                      "We only use your details to reply to you."
                    )}
                  </p>
                  <Button type="submit" variant="primary" size="lg" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send message"}
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
  multiline,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  multiline?: boolean;
  error?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    placeholder,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    className: cn(
      "mt-1.5 w-full rounded-xl border bg-canvas/60 px-3.5 text-[15px] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-ink-3 focus:bg-paper focus:shadow-[0_0_0_4px_rgb(228_87_46/0.12)]",
      error ? "border-accent" : "border-line focus:border-ink/40",
      multiline ? "min-h-36 resize-y py-3" : "h-11",
    ),
  };
  return (
    <div>
      <label htmlFor={id} className="text-[13px] font-medium text-ink-2">
        {label}
      </label>
      {multiline ? <textarea {...shared} /> : <input {...shared} type={type} autoComplete={autoComplete} />}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-accent-strong">
          {error}
        </p>
      )}
    </div>
  );
}
