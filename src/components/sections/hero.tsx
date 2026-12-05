"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProfileCard } from "@/components/ui/profile-card";
import { RequestChip } from "@/components/ui/request-chip";
import { DrawnAccent, WordReveal, WordRotator } from "@/components/motion/text";
import { TiltCard } from "@/components/motion/card";
import { useJoin } from "@/components/join/join-provider";
import { people, type Person } from "@/lib/data";
import { cn, ease, scrollToId } from "@/lib/utils";

type Placed = {
  person: Person;
  variant: "full" | "compact";
  style: React.CSSProperties;
  className: string;
  depth: number;
  delay: number;
};

const placed: Placed[] = [
  { person: people.ananya, variant: "compact", style: { left: "0%", top: 40 }, className: "w-[232px] z-20", depth: 0.6, delay: 0.35 },
  { person: people.harpreet, variant: "full", style: { right: "0%", top: 0 }, className: "w-[252px] z-10", depth: 0.35, delay: 0.5 },
  { person: people.priya, variant: "full", style: { left: "21%", top: 150 }, className: "w-[276px] z-30", depth: 1, delay: 0.2 },
  { person: people.suresh, variant: "compact", style: { right: "0%", top: 384 }, className: "w-[226px] z-20", depth: 0.75, delay: 0.65 },
  { person: people.meera, variant: "compact", style: { left: "1%", top: 432 }, className: "w-[226px] z-20", depth: 0.5, delay: 0.8 },
  { person: people.arjun, variant: "compact", style: { right: "12%", top: 486 }, className: "w-[226px] z-10", depth: 0.4, delay: 0.95 },
];

const howItWorks = [
  { title: "People list what they offer", text: "Their services, past work and prices." },
  { title: "Others search for what they need", text: "A tutor, a photographer, a repair…" },
  { title: "Nexora connects them", text: "We show the people who fit best." },
];

export function Hero() {
  const { openJoin } = useJoin();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  return (
    <section ref={ref} id="top" data-chapter="Everyone" className="relative overflow-hidden pt-28 pb-20 md:pt-36 lg:pb-28">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
        <div className="absolute -right-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(228_87_46/0.14),transparent)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-6">
        {/* Copy */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 py-1 pl-1.5 pr-3.5 text-[13px] text-ink-2 backdrop-blur"
          >
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-strong">Early access</span>
            For everyone who offers — and everyone who needs
          </motion.p>

          <h1 className="mt-7 text-[clamp(2.9rem,5.6vw,4.9rem)] font-medium leading-[0.96] tracking-[-0.045em]">
            <WordReveal trigger="mount" delay={0.1} stagger={0.08} className="block">
              Everyone has
            </WordReveal>
            <WordReveal trigger="mount" delay={0.26} stagger={0.08} className="block">
              something to
            </WordReveal>
            <WordReveal trigger="mount" delay={0.42} className="block">
              <DrawnAccent trigger="mount" delay={1} className="text-accent">
                offer.
              </DrawnAccent>
            </WordReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.45 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-2 md:text-xl"
          >
            Nexora is one place where anyone can show what they offer (a skill, a service or a business) and anyone can
            find the person they need. Tutors, photographers, web designers, home bakers, repair experts and more.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-4 flex flex-wrap items-baseline gap-x-1.5 text-[15px] text-ink md:text-base"
          >
            <span className="relative mr-1 flex size-2 self-center" aria-hidden>
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-accent" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            Right now, someone near you is looking for a
            <WordRotator
              words={["maths tutor.", "wedding photographer.", "web designer.", "home baker.", "AC technician.", "yoga teacher."]}
              className="font-medium text-accent-strong"
            />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button size="lg" variant="primary" onClick={() => scrollToId("profile")}>
              See how it works
              <ArrowDown className="size-4 transition-transform group-hover/btn:translate-y-0.5" aria-hidden />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => openJoin("offer")}>
              Show What You Do
            </Button>
          </motion.div>

          <HowItWorks />
        </div>

        {/* Desktop composition */}
        <div className="relative hidden h-[640px] lg:block" aria-label="Example profiles on Nexora" role="img">
          <HeroThreads />
          {placed.map((p) => (
            <ParallaxCard key={p.person.id} item={p} progress={scrollYProgress} />
          ))}
          <ParallaxLayer progress={scrollYProgress} depth={1.2} className="absolute left-[16%] top-[582px] z-40">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease, delay: 1.1 }}
            >
              <div className="relative">
                <span className="absolute -left-1 -top-1 size-3 rounded-full bg-accent" aria-hidden>
                  <span className="absolute inset-0 animate-ping-soft rounded-full bg-accent" />
                </span>
                <RequestChip who={people.nikhil} text="Looking for a wedding photographer" status="Searching in Jaipur" />
              </div>
            </motion.div>
          </ParallaxLayer>
        </div>

        {/* Mobile / tablet composition */}
        <div className="relative lg:hidden" aria-label="Example profiles on Nexora" role="img">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[people.priya, people.harpreet, people.ananya, people.meera].map((person, i) => (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.5 + i * 0.1 }}
                className={cn(i > 1 && "hidden sm:block")}
              >
                <ProfileCard person={person} variant="compact" />
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1 }}
            className="mt-3 flex justify-center"
          >
            <RequestChip who={people.nikhil} text="Looking for a wedding photographer" status="Searching in Jaipur" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ParallaxLayer({
  progress,
  depth,
  className,
  style,
  children,
}: {
  progress: MotionValue<number>;
  depth: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [0, -140 * depth]);
  return (
    <motion.div className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}

function ParallaxCard({ item, progress }: { item: Placed; progress: MotionValue<number> }) {
  const isPhotographer = item.person.id === "harpreet";
  return (
    <ParallaxLayer progress={progress} depth={item.depth} className={cn("absolute", item.className)} style={item.style}>
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: item.delay }}
      >
        <div className="animate-float" style={{ animationDelay: `${-item.delay * 4}s` }}>
          <TiltCard max={item.variant === "full" ? 8 : 10} radius={item.variant === "full" ? "rounded-[1.25rem]" : "rounded-2xl"}>
          <ProfileCard
            person={item.person}
            variant={item.variant}
            priority
            badge={
              isPhotographer ? (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease, delay: 2.6 }}
                  className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-white"
                >
                  Match
                </motion.span>
              ) : item.person.id === "priya" ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Available
                </span>
              ) : undefined
            }
          />
          </TiltCard>
        </div>
      </motion.div>
    </ParallaxLayer>
  );
}

/**
 * The three-step idea. Cards stagger in, then a highlight walks 1 → 2 → 3 on a loop
 * (with a filling progress line) so the flow reads at a glance.
 */
function HowItWorks() {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const STEP_MS = 2400;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % howItWorks.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <motion.ol
      aria-label="How Nexora works"
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } } }}
      className="mt-10 grid max-w-lg gap-2 sm:grid-cols-3"
    >
      {howItWorks.map((s, i) => {
        const on = !reduce && i === active;
        return (
          <motion.li
            key={s.title}
            variants={{
              hidden: { opacity: 0, y: 18, scale: 0.96 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
            }}
          >
            <TiltCard max={8} className="h-full">
              <div
                className={cn(
                  "relative flex h-full gap-3 overflow-hidden rounded-2xl border bg-paper/80 p-3 backdrop-blur transition-[border-color,box-shadow,transform] duration-500 sm:flex-col sm:gap-2",
                  on ? "-translate-y-0.5 border-accent/50 shadow-card" : "border-line",
                )}
              >
                <motion.span
                  animate={on ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                  transition={{ duration: 0.5, ease }}
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full font-mono text-[11px] font-medium transition-colors duration-500",
                    on ? "bg-accent text-white" : "bg-accent-soft text-accent-strong",
                  )}
                >
                  {i + 1}
                </motion.span>
                <span>
                  <span className="block text-sm font-medium leading-snug">{s.title}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-ink-3">{s.text}</span>
                </span>
                {/* Progress line while this step is active */}
                {on && (
                  <motion.span
                    key={`bar-${active}`}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                  />
                )}
              </div>
            </TiltCard>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}

/** Faint threads behind the cards, plus one accent thread that "finds" the photographer. */
function HeroThreads() {
  // Coordinates are in the composition's design space (600 × 640).
  const faint = [
    "M 120 70 C 180 128, 204 154, 252 192",
    "M 226 462 C 260 480, 280 500, 302 512",
    "M 400 300 C 430 330, 440 360, 470 400",
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 640" preserveAspectRatio="none" aria-hidden>
      {faint.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="var(--color-ink)"
          strokeOpacity={0.12}
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.9 + i * 0.2 }}
        />
      ))}
      <motion.path
        d="M 392 604 C 560 590, 600 400, 520 212"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={1.5}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease, delay: 1.5 }}
      />
    </svg>
  );
}
