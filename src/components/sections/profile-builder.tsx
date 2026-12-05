"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Bell, CalendarCheck, Check, Eye, Image as ImageIcon, Layers, MapPin, Tag, UserPlus, Wallet } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { CountUp, DrawnAccent, WordReveal } from "@/components/motion/text";
import { Shine, TiltCard } from "@/components/motion/card";
import { people } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

const priya = people.priya;

const steps = [
  {
    title: "She lists her services",
    text: "Business websites, online menus, small online shops: exactly what she does, in plain words.",
    icon: Layers,
  },
  {
    title: "She shows her past work",
    text: "Three websites she built, so customers can see the quality before they get in touch.",
    icon: ImageIcon,
  },
  {
    title: "She sets her area, timing and price",
    text: "Where she works, when she's free and what she charges, so there are no surprises later.",
    icon: MapPin,
  },
  {
    title: "Customers start finding her",
    text: "Her profile goes live. When someone searches for what she offers, Nexora shows them Priya.",
    icon: Eye,
  },
];

const services = ["Business websites", "Online menus & booking", "E-commerce stores", "Website care plans"];

const work = [
  { name: "Tulsi Café", kind: "Website & menu", tone: "from-amber-200 to-orange-300" },
  { name: "Gulmohar Florists", kind: "Online shop", tone: "from-rose-200 to-pink-300" },
  { name: "Shakti Fitness", kind: "Class booking", tone: "from-sky-200 to-indigo-300" },
];

const details = [
  { icon: MapPin, label: "Area", value: "Bengaluru · works remotely across India" },
  { icon: CalendarCheck, label: "Availability", value: "Taking projects from next month" },
  { icon: Wallet, label: "Pricing", value: "From ₹2,500 / hr · fixed-price packages" },
];

const notifications = [
  { icon: Eye, title: "You're showing up in searches", text: "for “web designer” and “café website”" },
  { icon: Bell, title: "A new request matches your services", text: "Website for a second café · Mumbai" },
  { icon: UserPlus, title: "Arjun Mehta wants to connect", text: "Café owner · Mumbai", person: true },
];

type Step = 0 | 1 | 2 | 3;

/**
 * The provider's side of the story: Priya fills in her profile while the visitor
 * scrolls, and the platform starts bringing customers to her.
 */
export function ProfileBuilder() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState<Step>(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStep(Math.min(3, Math.max(0, Math.floor(p * 4))) as Step);
  });

  function goTo(i: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + span * ((i + 0.5) / 4), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section
      ref={ref}
      id="profile"
      data-chapter="If you offer"
      aria-labelledby="profile-title"
      className="relative h-[320vh]"
    >
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute right-[-10%] top-1/2 size-[48rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(228_87_46/0.10),transparent)]" />

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-6 px-5 pt-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:pt-10">
          {/* Story copy + steps */}
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
              <span className="text-accent">02</span>
              <span className="h-px w-6 bg-line" aria-hidden />
              If you offer something
            </p>
            <h2
              id="profile-title"
              className="mt-3 text-[clamp(1.5rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em] text-balance"
            >
              <WordReveal>
                Tell us what you do. We&apos;ll help the right customers <DrawnAccent className="text-accent">find you.</DrawnAccent>
              </WordReveal>
            </h2>
            <p className="mt-3 max-w-md text-sm text-ink-2 sm:hidden">
              Meet Priya. She builds websites for small businesses. Here&apos;s how she gets found on Nexora.
            </p>
            <p className="mt-4 hidden max-w-md text-ink-2 sm:block md:text-lg">
              Meet Priya. She builds websites for small businesses. She&apos;s good at her job, but new clients only reach
              her by word of mouth. Here&apos;s what happens when she joins Nexora.
            </p>

            {/* Desktop step list */}
            <ol className="mt-8 hidden space-y-1 lg:block">
              {steps.map((s, i) => {
                const active = i === step;
                const done = i < step;
                const Icon = s.icon;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "flex w-full items-start gap-4 rounded-2xl px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                        active ? "bg-paper shadow-card" : "hover:bg-paper/60",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-500",
                          active ? "border-accent bg-accent text-white" : done ? "border-ink/20 bg-paper text-ink" : "border-line text-ink-3",
                        )}
                      >
                        {done ? <Check className="size-4" strokeWidth={2.5} aria-hidden /> : <Icon className="size-4" aria-hidden />}
                      </span>
                      <span className="min-w-0">
                        <span className={cn("block text-[15px] font-medium transition-colors", active ? "text-ink" : "text-ink-2")}>
                          {s.title}
                        </span>
                        <AnimatePresence initial={false}>
                          {active && (
                            <motion.span
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease }}
                              className="block overflow-hidden text-sm text-ink-2"
                            >
                              <WordReveal trigger="mount" delay={0.15} stagger={0.02}>
                                {s.text}
                              </WordReveal>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Mobile step indicator */}
            <div className="mt-5 lg:hidden" aria-live="polite">
              <div className="flex gap-1.5" aria-hidden>
                {steps.map((s, i) => (
                  <span key={s.title} className={cn("h-1 flex-1 rounded-full transition-colors duration-500", i <= step ? "bg-accent" : "bg-line")} />
                ))}
              </div>
              <p className="mt-3 text-sm font-medium text-ink">
                <span className="font-normal text-ink-3">Step {step + 1} of 4 · </span>
                {steps[step].title}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-ink-2">
                <WordReveal key={step} trigger="mount" stagger={0.025}>
                  {steps[step].text}
                </WordReveal>
              </p>
            </div>
          </div>

          {/* The profile, building itself */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <TiltCard max={4} radius="rounded-[1.75rem]">
              <ProfileCard step={step} />
            </TiltCard>
            <Notifications show={step === 3} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileCard({ step }: { step: Step }) {
  const complete = (step + 1) / 4;
  const live = step === 3;
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper text-ink shadow-lift">
      {/* A sweep of light each time the profile gains something */}
      <Shine key={step} delay={0.35} radius="rounded-[1.75rem]" />
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <Avatar person={priya} size={48} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium leading-tight">{priya.name}</p>
          <p className="truncate text-sm text-ink-2">{priya.role}</p>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={live ? "live" : "draft"}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3, ease }}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium",
              live ? "bg-emerald-50 text-emerald-700" : "bg-canvas text-ink-3",
            )}
          >
            <span className={cn("size-1.5 rounded-full", live ? "bg-emerald-500" : "bg-ink-3")} />
            {live ? "Profile live" : "Draft"}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Completeness (phones already show step progress above the card) */}
      <div className="hidden px-5 pt-4 sm:block">
        <div className="flex items-center justify-between text-[11px] text-ink-3">
          <span>Profile strength</span>
          <CountUp value={Math.round(complete * 100)} suffix="%" />
        </div>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
          <motion.div className="h-full origin-left rounded-full bg-accent" animate={{ scaleX: complete }} transition={{ duration: 0.6, ease }} />
        </div>
      </div>

      <div className="space-y-4 p-5">
        {/* Services */}
        <Block label="Services" icon={Tag} filled={step >= 0} placeholder="Add your services">
          <ul className="flex flex-wrap gap-1.5">
            {services.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease, delay: 0.1 + i * 0.1 }}
                className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-xs text-accent-strong"
              >
                {s}
              </motion.li>
            ))}
          </ul>
        </Block>

        {/* Work */}
        <Block label="Work" icon={ImageIcon} filled={step >= 1} placeholder="Show your work">
          <ul className="grid grid-cols-3 gap-2">
            {work.map((w, i) => (
              <motion.li
                key={w.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease, delay: 0.1 + i * 0.12 }}
              >
                <div className={cn("relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br", w.tone)} aria-hidden>
                  {/* A tiny website mock-up */}
                  <div className="absolute inset-x-2 top-2 h-1.5 rounded-full bg-white/70" />
                  <div className="absolute left-2 top-5 h-2 w-2/3 rounded-sm bg-white/80" />
                  <div className="absolute left-2 top-8 h-1.5 w-1/2 rounded-sm bg-white/60" />
                  <div className="absolute bottom-2 left-2 right-2 grid grid-cols-3 gap-1">
                    <span className="h-3 rounded-sm bg-white/50" />
                    <span className="h-3 rounded-sm bg-white/50" />
                    <span className="h-3 rounded-sm bg-white/50" />
                  </div>
                </div>
                <p className="mt-1 truncate text-[11px] font-medium leading-tight">{w.name}</p>
                <p className="truncate text-[10px] text-ink-3">{w.kind}</p>
              </motion.li>
            ))}
          </ul>
        </Block>

        {/* Details */}
        <Block label="Area, availability & pricing" icon={MapPin} filled={step >= 2} placeholder="Set your area and pricing">
          <ul className="space-y-1.5">
            {details.map((d, i) => (
              <motion.li
                key={d.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease, delay: 0.1 + i * 0.1 }}
                className="flex items-center gap-2 text-[13px]"
              >
                <d.icon className="size-3.5 shrink-0 text-ink-3" aria-hidden />
                <span className="w-20 shrink-0 text-ink-3">{d.label}</span>
                <span className="min-w-0 truncate">{d.value}</span>
              </motion.li>
            ))}
          </ul>
        </Block>
      </div>
    </div>
  );
}

function Block({
  label,
  icon: Icon,
  filled,
  placeholder,
  children,
}: {
  label: string;
  icon: typeof Tag;
  filled: boolean;
  placeholder: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">{label}</p>
      <AnimatePresence mode="wait" initial={false}>
        {filled ? (
          <motion.div key="filled" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {children}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2 rounded-xl border border-dashed border-line px-3 py-3 text-[13px] text-ink-3"
          >
            <Icon className="size-4" aria-hidden />
            {placeholder}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Once the profile is live, customers start arriving. */
function Notifications({ show }: { show: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col gap-2 lg:-left-20 lg:right-auto lg:bottom-6 lg:w-[310px]" aria-live="polite">
      <AnimatePresence>
        {show &&
          notifications.map((n, i) => (
            <motion.div
              key={n.title}
              initial={{ opacity: 0, x: -36, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, x: -12, transition: { duration: 0.2, delay: 0 } }}
              transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.25 + i * 0.45 }}
              className={cn(
                "flex items-center gap-3 rounded-2xl border bg-paper/95 p-3 text-ink shadow-lift backdrop-blur",
                n.person ? "border-accent/50" : "border-line",
              )}
            >
              {n.person ? (
                <Avatar person={people.arjun} size={34} />
              ) : (
                <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <n.icon className="size-4" aria-hidden />
                </span>
              )}
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium leading-tight">{n.title}</span>
                <span className="block truncate text-[11px] text-ink-3">{n.text}</span>
              </span>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
