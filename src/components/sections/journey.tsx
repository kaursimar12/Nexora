"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Briefcase, Check, Coins, Eye, Handshake, MessageCircle, Search, UserPlus, UserRoundCheck } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ProfileCard } from "@/components/ui/profile-card";
import { SectionIntro, Accent } from "@/components/ui/section-intro";
import { people } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

const freelancer = people.priya;
const customer = people.arjun;

const steps = [
  { title: "Priya's profile is live", caption: "Her services, work and rates, all in one place.", icon: UserRoundCheck },
  { title: "Arjun discovers her work", caption: "His search for a web designer surfaces Priya.", icon: Eye },
  { title: "He sends a connection request", caption: "One request, with a clear brief.", icon: UserPlus },
  { title: "A conversation begins", caption: "They talk through what the café needs.", icon: MessageCircle },
  { title: "A project takes shape", caption: "The conversation becomes real work.", icon: Briefcase },
  { title: "They're connected", caption: "And the café's new website is under way.", icon: Handshake },
];

const STEP_MS = 3600;

export function Journey() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplay = inView && !paused && !reduce;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), active === steps.length - 1 ? STEP_MS * 1.6 : STEP_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, active]);

  return (
    <section id="journey" data-chapter="The connection" aria-labelledby="journey-title" className="relative bg-canvas">
      <div aria-hidden className="h-40 bg-gradient-to-b from-night to-canvas" />
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8 md:pb-32">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionIntro
              size="md"
            index="06"
              label="The connection"
              title={
                <span id="journey-title">
                  Every connection can create an <Accent className="text-accent">opportunity.</Accent>
                </span>
              }
              text="From finding a service to starting a project, the right connection can make all the difference."
            />

            <ol className="mt-10 space-y-1" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              {steps.map((s, i) => {
                const isActive = i === active;
                const Icon = s.icon;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => {
                        setActive(i);
                        setPaused(true);
                      }}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "relative flex w-full items-start gap-4 overflow-hidden rounded-2xl px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                        isActive ? "bg-paper shadow-card" : "hover:bg-paper/60",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
                          isActive ? "border-accent bg-accent text-white" : i < active ? "border-ink/20 text-ink" : "border-line text-ink-3",
                        )}
                      >
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className={cn("block text-[15px] font-medium", isActive ? "text-ink" : "text-ink-2")}>{s.title}</span>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.span
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease }}
                              className="block overflow-hidden text-sm text-ink-3"
                            >
                              {s.caption}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                      {isActive && autoplay && (
                        <motion.span
                          key={`bar-${active}`}
                          aria-hidden
                          className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent/70"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: (active === steps.length - 1 ? STEP_MS * 1.6 : STEP_MS) / 1000, ease: "linear" }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div ref={stageRef} className="lg:sticky lg:top-28 lg:self-start">
            <JourneyStage active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyStage({ active }: { active: number }) {
  const progress = active / (steps.length - 1);
  const connected = active === steps.length - 1;

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-paper p-5 shadow-card sm:p-8">
      <div aria-hidden className="absolute inset-0 bg-dots opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <span className="absolute right-5 top-5 rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
        Illustration
      </span>

      {/* The two people and the line that slowly joins them */}
      <div className="relative mt-6 flex items-center justify-between gap-3 sm:mt-2">
        <Person label="Freelancer" name={freelancer.name} active={active === 0 || connected} side="left">
          <Avatar person={freelancer} size={52} />
        </Person>
        <div className="relative mx-1 h-px flex-1 bg-line" aria-hidden>
          <motion.div
            className="absolute inset-y-0 left-0 w-full origin-left bg-accent"
            animate={{ scaleX: progress }}
            transition={{ duration: 0.8, ease }}
          />
          <AnimatePresence>
            {connected && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.5, ease, delay: 0.4 }}
                className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-white shadow-glow"
              >
                <Check className="size-3" strokeWidth={3} /> Connected
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <Person label="Café owner" name={customer.name} active={active > 0} side="right">
          <Avatar person={customer} size={52} />
        </Person>
      </div>

      <div className="relative mt-8 grid min-h-[300px] place-items-center sm:min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.5, ease }}
            className="w-full max-w-sm"
          >
            <StepView step={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Person({
  children,
  label,
  name,
  active,
  side,
}: {
  children: React.ReactNode;
  label: string;
  name: string;
  active: boolean;
  side: "left" | "right";
}) {
  return (
    <div className={cn("flex items-center gap-3", side === "right" && "flex-row-reverse text-right")}>
      <div className={cn("rounded-full p-0.5 transition-shadow duration-500", active && "shadow-[0_0_0_2px_var(--color-accent)]")}>{children}</div>
      <div className="hidden sm:block">
        <p className="text-sm font-medium leading-tight">{name.split(" ")[0]}</p>
        <p className="text-xs text-ink-3">{label}</p>
      </div>
    </div>
  );
}

function StepView({ step }: { step: number }) {
  switch (step) {
    case 0:
      return (
        <div className="space-y-3">
          <ProfileCard
            person={freelancer}
            badge={
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                <span className="size-1.5 rounded-full bg-emerald-500" /> Profile live
              </span>
            }
          />
        </div>
      );
    case 1:
      return (
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-accent/50 bg-paper px-3.5 py-2.5 shadow-card">
            <Search className="size-4 text-accent" aria-hidden />
            <span className="text-sm">web designer for a café</span>
          </div>
          <Stagger i={1}>
            <ProfileCard person={freelancer} variant="compact" highlight badge={<span className="text-[11px] font-medium text-accent">Viewed</span>} />
          </Stagger>
          <Stagger i={2}>
            <ProfileCard person={people.vikram} variant="compact" className="opacity-60" />
          </Stagger>
        </div>
      );
    case 2:
      return (
        <div className="rounded-2xl border border-line bg-paper p-4 shadow-lift">
          <div className="flex items-center gap-3">
            <Avatar person={customer} size={40} />
            <div className="min-w-0">
              <p className="text-sm font-medium">{customer.name} wants to connect</p>
              <p className="text-xs text-ink-3">{customer.role} · {customer.location}</p>
            </div>
          </div>
          <p className="mt-3 rounded-xl bg-canvas p-3 text-sm leading-relaxed text-ink-2">
            “Hi Priya, we&apos;re opening a second location and need a new website with an online menu.”
          </p>
          <div className="mt-3 flex items-center justify-between gap-2" aria-hidden>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-3">
              <Coins className="size-3.5" /> Sent using 1 connection credit
            </span>
            <span className="flex gap-1.5">
              <span className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-2">Later</span>
              <span className="rounded-full bg-ink px-3 py-1.5 text-xs text-paper">Accept</span>
            </span>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="space-y-2.5">
          <Bubble i={0} from="them">Could you show me a few café or restaurant sites you&apos;ve built?</Bubble>
          <Bubble i={1} from="me">Of course. Here are three, and a rough plan for yours.</Bubble>
          <Bubble i={2} from="them">This is exactly what we need. Can we start next month?</Bubble>
        </div>
      );
    case 4:
      return (
        <div className="rounded-2xl border border-line bg-paper p-5 shadow-lift">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent">
            <Briefcase className="size-4" aria-hidden /> Project opportunity
          </div>
          <p className="mt-3 text-lg font-medium tracking-tight">Website for Arjun&apos;s café</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              ["Scope", "5 pages + online menu"],
              ["Timeline", "Starts next month"],
              ["With", "Priya Nair"],
              ["For", "Arjun Mehta"],
            ].map(([k, v], i) => (
              <Stagger key={k} i={i}>
                <dt className="text-xs text-ink-3">{k}</dt>
                <dd className="mt-0.5 text-ink">{v}</dd>
              </Stagger>
            ))}
          </dl>
        </div>
      );
    default:
      return (
        <div className="flex flex-col items-center text-center">
          <div className="flex -space-x-3">
            <Avatar person={freelancer} size={64} />
            <Avatar person={customer} size={64} />
          </div>
          <p className="mt-5 text-xl font-medium tracking-tight">Priya and Arjun are now connected.</p>
          <p className="mt-2 max-w-xs text-sm text-ink-2">
            One search, one conversation, and a new project begins. Who could you meet next?
          </p>
        </div>
      );
  }
}

function Stagger({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease, delay: 0.15 + i * 0.12 }}>
      {children}
    </motion.div>
  );
}

function Bubble({ i, from, children }: { i: number; from: "me" | "them"; children: React.ReactNode }) {
  const person = from === "me" ? freelancer : customer;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease, delay: 0.2 + i * 0.55 }}
      className={cn("flex items-end gap-2", from === "me" && "flex-row-reverse")}
    >
      <Avatar person={person} size={28} />
      <p
        className={cn(
          "max-w-[78%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
          from === "me" ? "rounded-br-md bg-ink text-paper" : "rounded-bl-md border border-line bg-paper text-ink shadow-card",
        )}
      >
        {children}
      </p>
    </motion.div>
  );
}
