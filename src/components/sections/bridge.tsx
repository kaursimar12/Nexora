"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Camera,
  Check,
  Code,
  Croissant,
  Dumbbell,
  GraduationCap,
  MapPin,
  PartyPopper,
  Search,
  Store,
  Wrench,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ProfileCard } from "@/components/ui/profile-card";
import { RequestChip } from "@/components/ui/request-chip";
import { LogoMark } from "@/components/ui/logo";
import { DrawnAccent, WordReveal } from "@/components/motion/text";
import { Shine, TiltCard } from "@/components/motion/card";
import { people, type Person } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

/** 0 = idle; 1–4 = one search each. */
type Step = 0 | 1 | 2 | 3 | 4;

type Scenario = {
  who: Person;
  /** Plain-language narration shown while this search plays. */
  story: string;
  request: string;
  query: string;
  filters: string[];
  matches: Array<{ person: Person; why: string }>;
  y: number; // request position on the stage, in %
  tilt: number;
  scatter: number;
};

const scenarios: Record<Exclude<Step, 0>, Scenario> = {
  1: {
    who: people.arjun,
    story:
      "Arjun is opening a second café and needs a website. He types what he needs, and Nexora shows him web designers who fit, including Priya.",
    request: "Searching for a web designer",
    query: "web designer for a café",
    filters: ["Remote or Mumbai", "Small business", "Starts next month"],
    matches: [
      { person: people.priya, why: "Websites for local businesses" },
      { person: people.rahul, why: "Web & UX design · Remote" },
      { person: people.vikram, why: "Branding & web · Remote" },
    ],
    y: 20,
    tilt: -4,
    scatter: -90,
  },
  2: {
    who: people.nikhil,
    story: "Nikhil is getting married in February. He finds wedding photographers around Jaipur who are free on his date.",
    request: "Looking for a wedding photographer",
    query: "wedding photographer",
    filters: ["Jaipur area", "Weddings", "Available in February"],
    matches: [
      { person: people.harpreet, why: "Weddings · Jaipur" },
      { person: people.sneha, why: "Events · Udaipur" },
      { person: people.aditya, why: "Pre-wedding · Jaipur" },
    ],
    y: 40,
    tilt: 3,
    scatter: -50,
  },
  3: {
    who: people.sunita,
    story: "Sunita's granddaughter needs help with Class 10 maths. She finds tutors who teach online or in Lucknow, on weekday evenings.",
    request: "Need a maths tutor",
    query: "maths tutor",
    filters: ["Class 10", "Online or Lucknow", "Weekday evenings"],
    matches: [
      { person: people.ananya, why: "CBSE · Online" },
      { person: people.karan, why: "Maths & physics · Lucknow" },
      { person: people.fatima, why: "Classes 3–10 · Online" },
    ],
    y: 60,
    tilt: -2,
    scatter: -110,
  },
  4: {
    who: people.raj,
    story: "Rajesh's AC has stopped working in the middle of summer. He finds technicians in Hyderabad who can visit this week.",
    request: "Need someone to repair my AC",
    query: "AC repair near me",
    filters: ["Hyderabad", "This week", "Home visit"],
    matches: [
      { person: people.suresh, why: "Repairs & AC · Hyderabad" },
      { person: people.imran, why: "AC specialist · Hyderabad" },
      { person: people.divya, why: "Same-week visits · Secunderabad" },
    ],
    y: 80,
    tilt: 4,
    scatter: -70,
  },
};

const scenarioSteps = [1, 2, 3, 4] as const;

/** Before any search: providers scattered on the right, waiting. */
const waiting = [
  { person: people.harpreet, y: 12, tilt: 3, scatter: 80 },
  { person: people.priya, y: 27, tilt: -3, scatter: 120 },
  { person: people.ananya, y: 42, tilt: 2, scatter: 60 },
  { person: people.suresh, y: 58, tilt: -4, scatter: 100 },
  { person: people.sneha, y: 73, tilt: 3, scatter: 70 },
  { person: people.rahul, y: 88, tilt: -2, scatter: 110 },
];

/** Where the three matches sit on the right during a search. */
const matchSlots = [24, 50, 76];

const categoryTiles = [
  { label: "Tutors", icon: GraduationCap },
  { label: "Photo & video", icon: Camera },
  { label: "Tech", icon: Code },
  { label: "Repairs", icon: Wrench },
  { label: "Food", icon: Croissant },
  { label: "Fitness", icon: Dumbbell },
  { label: "Events", icon: PartyPopper },
  { label: "Local shops", icon: Store },
];

// Scroll progress → step. The first slice is the "arrival", then each search gets an equal share.
const INTRO = 0.14;
const SLICE = (1 - INTRO) / 4;
const stepFor = (p: number): Step => (p < INTRO ? 0 : (Math.min(4, 1 + Math.floor((p - INTRO) / SLICE)) as Step));

export function Bridge() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState<Step>(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(stepFor(p)));

  const converge = useTransform(scrollYProgress, [0, INTRO], [1, 0]);
  const panelScale = useTransform(scrollYProgress, [0, INTRO], [0.94, 1]);
  const panelOpacity = useTransform(scrollYProgress, [0, INTRO * 0.6], [0.4, 1]);
  const scenario = step === 0 ? null : scenarios[step];

  return (
    <section
      ref={ref}
      id="bridge"
      data-chapter="If you need"
      aria-labelledby="bridge-title"
      className="relative h-[400vh] lg:h-[460vh]"
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[55%] size-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(228_87_46/0.10),transparent)]" />

        <header className="relative mx-auto w-full max-w-3xl px-5 pt-20 text-center sm:px-8 md:pt-24 [@media(max-height:760px)]:pt-[4.5rem]">
          <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
            <span className="text-accent">03</span>
            <span className="h-px w-6 bg-line" aria-hidden />
            If you need something
          </p>
          <h2
            id="bridge-title"
            className="mt-3 text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em] text-balance [@media(max-height:760px)]:mt-2 [@media(max-height:760px)]:text-[2rem]"
          >
            <WordReveal>
              Tell us what you need. We&apos;ll show you <DrawnAccent className="text-accent">who can help.</DrawnAccent>
            </WordReveal>
          </h2>
          <StepCounter step={step} />
          <Narration step={step} />
        </header>

        {/* Desktop stage */}
        <div className="relative mx-auto hidden w-full max-w-6xl flex-1 px-8 pb-10 pt-6 lg:block">
          <div className="relative h-full max-h-[540px] w-full">
            <StageLines step={step} />

            {scenarioSteps.map((s) => {
              const sc = scenarios[s];
              return (
                <SideItem key={s} side="left" y={sc.y} tilt={sc.tilt} scatter={sc.scatter} converge={converge} dim={step !== 0 && s !== step}>
                  <RequestChip wrap who={sc.who} text={sc.request} active={s === step} className="w-full" />
                </SideItem>
              );
            })}

            <motion.div style={{ scale: panelScale, opacity: panelOpacity }} className="absolute left-[31%] top-[2%] h-[96%] w-[38%]">
              <TiltCard max={3} radius="rounded-[1.75rem]" className="h-full">
                <PlatformPanel step={step} />
              </TiltCard>
            </motion.div>

            {/* Right side: waiting providers, then the matches for each search */}
            <AnimatePresence mode="popLayout">
              {scenario
                ? scenario.matches.map(({ person }, i) => (
                    <motion.div
                      key={`${step}-${person.id}`}
                      className="absolute right-0 w-[24%]"
                      style={{ top: `${matchSlots[i]}%` }}
                      initial={{ opacity: 0, x: 60, y: "-50%", scale: 0.85, rotate: 4 }}
                      animate={{ opacity: 1, x: 0, y: "-50%", scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, x: 24, y: "-50%", scale: 0.95, transition: { duration: 0.25 } }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.5 + i * 0.12 }}
                    >
                      <TiltCard max={10}>
                      <Shine delay={1.2 + i * 0.12} />
                      <ProfileCard
                        highlight
                        person={person}
                        variant="compact"
                        badge={
                          <motion.span
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.35, ease, delay: 1.1 + i * 0.12 }}
                            className="grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white"
                          >
                            <Check className="size-3" strokeWidth={3} aria-label="Match" />
                          </motion.span>
                        }
                      />
                      </TiltCard>
                    </motion.div>
                  ))
                : waiting.map((item) => (
                    <motion.div key={`wait-${item.person.id}`} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
                      <SideItem side="right" y={item.y} tilt={item.tilt} scatter={item.scatter} converge={converge} dim={false}>
                        <ProfileCard person={item.person} variant="compact" />
                      </SideItem>
                    </motion.div>
                  ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / tablet stage */}
        <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-3 px-5 pb-8 pt-4 lg:hidden">
          <AnimatePresence mode="wait">
            {scenario && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.4, ease }}
                className="flex justify-center"
              >
                <RequestChip active who={scenario.who} text={scenario.request} />
              </motion.div>
            )}
          </AnimatePresence>
          <div className="h-[min(430px,56svh)]">
            <PlatformPanel step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCounter({ step }: { step: Step }) {
  return (
    <div className="mt-4 flex items-center justify-center gap-2 [@media(max-height:760px)]:hidden" aria-hidden>
      {scenarioSteps.map((s) => (
        <span key={s} className="relative h-1 w-10 overflow-hidden rounded-full bg-line">
          <motion.span
            className="absolute inset-0 origin-left rounded-full bg-accent"
            animate={{ scaleX: step >= s ? 1 : 0 }}
            transition={{ duration: 0.5, ease }}
          />
        </span>
      ))}
    </div>
  );
}

/** One or two plain sentences explaining what's happening on the stage right now. */
function Narration({ step }: { step: Step }) {
  const scenario = step === 0 ? null : scenarios[step];
  const text = scenario
    ? scenario.story
    : "Now the other side: people who need something. Keep scrolling to follow four everyday searches.";
  return (
    <div className="mx-auto mt-4 min-h-[4.5rem] max-w-xl sm:min-h-[3.25rem] [@media(max-height:760px)]:mt-2" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={step}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -6, filter: "blur(6px)", transition: { duration: 0.2 } }}
          className="text-[15px] leading-snug text-ink-2 md:text-base"
        >
          {scenario && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease }}
              className="mr-1.5 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
            >
              Search {step} of 4
            </motion.span>
          )}
          <WordReveal trigger="mount" delay={0.1} stagger={0.03}>
            {text}
          </WordReveal>
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function SideItem({
  side,
  y,
  tilt,
  scatter,
  converge,
  dim,
  children,
}: {
  side: "left" | "right";
  y: number;
  tilt: number;
  scatter: number;
  converge: MotionValue<number>;
  dim: boolean;
  children: React.ReactNode;
}) {
  const x = useTransform(converge, (c) => c * scatter);
  const rotate = useTransform(converge, (c) => c * tilt);
  const yOffset = useTransform(converge, (c) => c * tilt * 6);
  return (
    <div className={cn("absolute w-[24%] -translate-y-1/2", side === "left" ? "left-0" : "right-0")} style={{ top: `${y}%` }}>
      <motion.div style={{ x, rotate, y: yOffset }}>
        <motion.div animate={{ opacity: dim ? 0.35 : 1 }} transition={{ duration: 0.5 }}>
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Connection lines in a 1000 × 500 design space: request → platform → matches. */
function StageLines({ step }: { step: Step }) {
  const scenario = step === 0 ? null : scenarios[step];
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden>
      {scenarioSteps.map((s) => {
        const y = scenarios[s].y * 5;
        return <path key={s} d={`M 240 ${y} C 280 ${y}, 280 150, 310 150`} fill="none" stroke="var(--color-ink)" strokeOpacity={0.1} />;
      })}
      {matchSlots.map((slot) => (
        <path key={slot} d={`M 690 300 C 730 300, 720 ${slot * 5}, 760 ${slot * 5}`} fill="none" stroke="var(--color-ink)" strokeOpacity={0.08} />
      ))}
      <AnimatePresence>
        {scenario && (
          <motion.path
            key={`req-${step}`}
            d={`M 240 ${scenario.y * 5} C 285 ${scenario.y * 5}, 275 150, 310 150`}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={2}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.6, ease }}
          />
        )}
        {scenario &&
          matchSlots.map((slot, i) => (
            <motion.path
              key={`m-${step}-${slot}`}
              d={`M 690 ${255 + i * 62} C 730 ${255 + i * 62}, 720 ${slot * 5}, 760 ${slot * 5}`}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={1.6}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.7, ease, delay: 0.9 + i * 0.12 }}
            />
          ))}
      </AnimatePresence>
    </svg>
  );
}

function PlatformPanel({ step }: { step: Step }) {
  const scenario = step === 0 ? null : scenarios[step];
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper text-ink shadow-lift">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
          <LogoMark className="h-4 w-6" /> Nexora
        </span>
        <span className="rounded-full bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-2">Discover</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        <div
          className={cn(
            "flex h-11 items-center gap-2.5 rounded-xl border px-3.5 transition-[border-color,box-shadow] duration-500",
            scenario ? "border-accent/60 shadow-[0_0_0_4px_rgb(228_87_46/0.1)]" : "border-line",
          )}
        >
          <Search className={cn("size-4 shrink-0 transition-colors", scenario ? "text-accent" : "text-ink-3")} aria-hidden />
          <span className="truncate text-[15px]">
            {scenario ? <Typewriter key={step} text={scenario.query} /> : <span className="text-ink-3">What are you looking for?</span>}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {scenario ? (
            <motion.div
              key={`results-${step}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="mt-3 flex flex-wrap gap-1.5">
                {scenario.filters.map((f, i) => (
                  <motion.span
                    key={f}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease, delay: 0.4 + i * 0.06 }}
                    className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ink-2"
                  >
                    {f}
                  </motion.span>
                ))}
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-3">Relevant profiles</p>
              <ul className="mt-2 flex flex-col gap-2">
                {scenario.matches.map(({ person, why }, i) => (
                  <motion.li
                    key={person.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease, delay: 0.6 + i * 0.12 }}
                    className="flex items-center gap-3 rounded-xl border border-line p-2 pr-3"
                  >
                    <Avatar person={person} size={36} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium leading-tight">{person.role}</p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-ink-3">
                        <MapPin className="size-3 shrink-0" aria-hidden />
                        <span className="truncate">{why}</span>
                      </p>
                    </div>
                    <motion.span
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, ease, delay: 1 + i * 0.12 }}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent-strong"
                    >
                      <Check className="size-3" strokeWidth={3} aria-hidden /> Match
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-3">Browse</p>
              <ul className="mt-2 grid grid-cols-4 gap-2">
                {categoryTiles.map(({ label, icon: Icon }, i) => (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease, delay: i * 0.04 }}
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-line px-1 py-3 text-center"
                  >
                    <Icon className="size-4 text-ink-2" aria-hidden />
                    <span className="text-[10px] leading-tight text-ink-2">{label}</span>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-auto pt-4 text-center text-xs text-ink-3">Keep scrolling to watch four searches find their match</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Typewriter({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? text.length : 0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 38);
    return () => window.clearInterval(id);
  }, [text, reduce]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, count)}
        <span className="ml-px inline-block h-4 w-px translate-y-0.5 animate-blink bg-ink" />
      </span>
    </>
  );
}
