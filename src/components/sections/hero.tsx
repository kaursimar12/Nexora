"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, Check, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo";
import { WordReveal } from "@/components/motion/text";
import { Mark } from "@/components/story/entity";
import { useJoin } from "@/components/join/join-provider";
import { entities, heroScenarios } from "@/lib/story";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn, ease, scrollToId } from "@/lib/utils";

const who = ["Entrepreneurs", "Manufacturers", "Professionals", "Service providers", "Families", "Property owners", "Businesses", "Organisations"];

export function Hero() {
  const { openJoin } = useJoin();
  const reduce = usePrefersReducedMotion();

  // As the visitor scrolls on, the copy and the demo drift up and fade at different speeds.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const demoY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // The demo card leans gently toward the pointer.
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 18 });
  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5);
  };
  const endTilt = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section ref={sectionRef} id="top" className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-10 pt-24 md:pt-28 lg:pb-12">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
        {/* Two soft lights, one for each side, drifting slowly */}
        <motion.div
          className="absolute left-[8%] top-[18%] size-[420px] rounded-full bg-need/15 blur-[110px]"
          animate={reduce ? undefined : { x: [0, 90, -30, 0], y: [0, 60, 120, 0] }}
          transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.div
          className="absolute right-[6%] top-[30%] size-[480px] rounded-full bg-accent/15 blur-[120px]"
          animate={reduce ? undefined : { x: [0, -110, 20, 0], y: [0, -50, 70, 0] }}
          transition={{ duration: 26, ease: "easeInOut", repeat: Infinity }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 sm:px-8 lg:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        <motion.div style={reduce ? undefined : { y: copyY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 py-1 pl-1.5 pr-3.5 text-[13px] text-ink-2"
          >
            <span className="relative rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-strong">
              <span className="absolute -right-0.5 -top-0.5 flex size-2" aria-hidden>
                <span className="absolute inset-0 animate-ping-soft rounded-full bg-accent" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              Early access
            </span>
            Discover. Connect. Grow.
          </motion.p>

          <h1 className="mt-6 text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-[1] tracking-[-0.045em]">
            <WordReveal trigger="mount" delay={0.1} stagger={0.07} className="block">
              Where people find <Underline tone="need" delay={1.05}>services</Underline>,
            </WordReveal>
            <WordReveal trigger="mount" delay={0.35} stagger={0.07} className="block text-accent">
              and services find <Underline tone="offer" delay={1.35}>people</Underline>.
            </WordReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-2"
          >
            Nexora brings people, businesses and organisations together. Say what you{" "}
            <span className="font-medium text-need">need</span>, show what you{" "}
            <span className="font-medium text-accent-strong">offer</span>, and find the right connection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button size="lg" variant="primary" onClick={() => scrollToId("story")}>
              See how it works
              <motion.span
                className="inline-flex"
                animate={reduce ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
              >
                <ArrowDown className="size-4" aria-hidden />
              </motion.span>
            </Button>
            <Button size="lg" variant="secondary" onClick={() => openJoin("both")}>
              Join early access
            </Button>
          </motion.div>

          <WhoChips reduce={reduce} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          style={reduce ? undefined : { y: demoY }}
        >
          <motion.div
            onPointerMove={onTilt}
            onPointerLeave={endTilt}
            style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1400 }}
            className="relative"
          >
            {/* A slow, turning glow behind the card */}
            <div aria-hidden className="pointer-events-none absolute -inset-4 top-8 overflow-hidden rounded-[36px] opacity-50 blur-2xl">
              <motion.div
                className="absolute inset-[-60%] bg-[conic-gradient(from_0deg,var(--color-need),transparent_30%,var(--color-accent),transparent_70%,var(--color-need))]"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 14, ease: "linear", repeat: Infinity }}
              />
            </div>
            <div className="relative">
              <MatchDemo />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/** A hand-drawn stroke that draws itself under a word once the headline is in. */
function Underline({ children, tone, delay }: { children: React.ReactNode; tone: "need" | "offer"; delay: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg aria-hidden viewBox="0 0 200 16" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.22em] w-full overflow-visible">
        <motion.path
          d="M3 11 C 45 4, 95 3, 140 7 S 190 9, 197 5"
          fill="none"
          stroke={tone === "need" ? "var(--color-need)" : "var(--color-accent)"}
          strokeWidth={5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ pathLength: { duration: 0.8, ease, delay }, opacity: { duration: 0.01, delay } }}
        />
      </svg>
    </span>
  );
}

/** Who Nexora is for: the chips pop in, then a highlight moves from one to the next. */
function WhoChips({ reduce }: { reduce: boolean }) {
  const [lit, setLit] = useState(-1);
  useEffect(() => {
    if (reduce) return;
    let id = 0;
    const start = window.setTimeout(() => {
      setLit(0);
      id = window.setInterval(() => setLit((i) => (i + 1) % who.length), 1500);
    }, 2200);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [reduce]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.75 }} className="mt-10">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-3">For everyone who needs or offers something</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {who.map((w, i) => (
          <motion.li
            key={w}
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease, delay: 0.85 + i * 0.06 }}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[12px] transition-colors duration-500",
              lit === i ? "border-accent/40 bg-accent-soft text-accent-strong" : "border-line bg-paper text-ink-2",
            )}
          >
            {w}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* The demo: post a requirement → matching offers → connect            */
/* ------------------------------------------------------------------ */

type Phase = 0 | 1 | 2 | 3 | 4; // typing, searching, results, best match, connected

function MatchDemo() {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setIndex((i) => (i + 1) % heroScenarios.length), []);

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="mb-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Examples">
        {heroScenarios.map((x, i) => (
          <button
            key={x.tab}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent",
              i === index ? "text-paper" : "text-ink-2 hover:text-ink",
            )}
          >
            {i === index && <motion.span layoutId="demo-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{x.tab}</span>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-lift">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="grid size-6 place-items-center rounded-full bg-ink text-paper">
            <LogoMark className="h-2.5 w-4" />
          </span>
          <span className="text-sm font-medium">Nexora</span>
          <span className="ml-auto rounded-full bg-canvas px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-3">
            Illustrative preview
          </span>
        </div>
        <div className="relative h-[488px]" aria-live="polite">
          <AnimatePresence mode="wait">
            <Scenario
              key={index}
              index={index}
              reduce={reduce}
              paused={paused}
              onDone={next}
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** One run of the demo. Remounts for each example, so it always starts from the beginning. */
function Scenario({ index, reduce, paused, onDone }: { index: number; reduce: boolean; paused: boolean; onDone: () => void }) {
  const s = heroScenarios[index];
  const seeker = entities[s.seeker];
  const best = s.results[0];
  const [phase, setPhase] = useState<Phase>(reduce ? 4 : 0);
  const [typed, setTyped] = useState(reduce ? s.need.length : 0);

  // Type → search → results → best match → connected.
  useEffect(() => {
    if (reduce) return;
    const timers = [
      window.setTimeout(() => setPhase(1), 1500),
      window.setTimeout(() => setPhase(2), 2300),
      window.setTimeout(() => setPhase(3), 3700),
      window.setTimeout(() => setPhase(4), 4700),
    ];
    const typer = window.setInterval(() => setTyped((t) => Math.min(s.need.length, t + 1)), 1300 / s.need.length);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(typer);
    };
  }, [reduce, s.need.length]);

  // Then move on to the next example.
  useEffect(() => {
    if (reduce || paused || phase !== 4) return;
    const id = window.setTimeout(onDone, 3400);
    return () => clearTimeout(id);
  }, [phase, paused, reduce, onDone]);

  // Where the connection line starts (the requirement) and ends (the best match).
  const bodyRef = useRef<HTMLDivElement>(null);
  const reqRef = useRef<HTMLDivElement>(null);
  const bestRef = useRef<HTMLLIElement>(null);
  const [line, setLine] = useState<{ y1: number; y2: number } | null>(null);
  useEffect(() => {
    const body = bodyRef.current;
    if (phase < 3 || !body) return;
    const ro = new ResizeObserver(() => {
      if (!reqRef.current || !bestRef.current) return;
      const top = body.getBoundingClientRect().top;
      const a = reqRef.current.getBoundingClientRect();
      const b = bestRef.current.getBoundingClientRect();
      setLine({ y1: a.top - top + 34, y2: b.top - top + b.height / 2 });
    });
    ro.observe(body);
    return () => ro.disconnect();
  }, [phase]);

  return (
    <motion.div
      ref={bodyRef}
      className="relative h-full p-4 pl-10 sm:p-5 sm:pl-12"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, ease }}
    >
      {/* Connection line from the requirement to the best match */}
      <svg className="pointer-events-none absolute left-0 top-0 h-full w-12" aria-hidden>
        <defs>
          <linearGradient id={`demo-line-${index}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-need)" />
            <stop offset="1" stopColor="var(--color-accent)" />
          </linearGradient>
        </defs>
        {phase >= 3 && line && (
          <motion.path
            d={`M 44 ${line.y1} C 14 ${line.y1}, 14 ${line.y2}, 44 ${line.y2}`}
            fill="none"
            stroke={`url(#demo-line-${index})`}
            strokeWidth={2.5}
            strokeLinecap="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease }}
          />
        )}
      </svg>

      {/* Requirement */}
      <div ref={reqRef} className="rounded-2xl border border-need/30 bg-need-soft/50 p-3.5">
        <div className="flex items-center gap-2.5">
          <Mark item={seeker} size={40} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-medium leading-tight">{seeker.name}</p>
            <p className="text-[11.5px] text-ink-3">{seeker.kind}</p>
          </div>
          <span className="rounded-full bg-need px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-on-accent">Requirement</span>
        </div>
        <p className="mt-3 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-need">Looking for</p>
        <p className="mt-0.5 min-h-[1.5rem] text-[16px] font-medium leading-snug tracking-tight">
          {s.need.slice(0, typed)}
          {phase === 0 && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-ink" />}
        </p>
        <p className="mt-1.5 flex items-center gap-1 text-[12px] text-ink-3">
          <MapPin className="size-3.5" aria-hidden /> {s.area}
        </p>
      </div>

      {/* Status */}
      <div className="mt-4 flex h-6 items-center gap-2 text-[12.5px] text-ink-2">
        {phase === 1 && (
          <>
            <Search className="size-3.5 text-ink-3" aria-hidden />
            Finding who offers this…
            <span className="relative ml-1 h-1 w-16 overflow-hidden rounded-full bg-line">
              <motion.span
                className="absolute inset-y-0 w-6 rounded-full bg-accent"
                initial={{ x: -24 }}
                animate={{ x: 64 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </>
        )}
        {phase >= 2 && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="font-medium text-ink">{s.results.length} offers</span> match this requirement
          </motion.span>
        )}
      </div>

      {/* Matching offers */}
      <ul className="mt-2 space-y-2">
        {phase >= 2 &&
          s.results.map((r, i) => {
            const isBest = i === 0 && phase >= 3;
            return (
              <motion.li
                key={r.id}
                ref={i === 0 ? bestRef : undefined}
                initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                animate={{ opacity: phase >= 3 && i > 0 ? 0.55 : 1, y: 0 }}
                transition={{ duration: 0.45, ease, delay: phase === 2 ? i * 0.15 : 0 }}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl border bg-paper p-2.5 transition-[box-shadow,border-color] duration-300",
                  isBest ? "border-accent shadow-glow" : "border-line",
                )}
              >
                <Mark item={r} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="flex min-w-0 items-center gap-1.5 text-[13.5px] font-medium leading-tight">
                    <span className="truncate">{r.name}</span>
                    {isBest && (
                      <span className="hidden shrink-0 rounded-full bg-accent-soft px-1.5 py-px text-[9.5px] font-medium text-accent-strong min-[420px]:inline">
                        Best match
                      </span>
                    )}
                  </p>
                  <p className="truncate text-[12px] text-ink-2">
                    <span className="text-accent-strong">Offers</span> {r.offer}
                  </p>
                </div>
                <span className="hidden shrink-0 text-[11px] text-ink-3 sm:block">{r.distance}</span>
                {i === 0 && phase >= 3 && (
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-300",
                      phase === 4 ? "bg-emerald-600 text-white" : "bg-ink text-paper",
                    )}
                  >
                    {phase === 4 ? (
                      <>
                        <Check className="size-3" strokeWidth={3} aria-hidden /> Connected
                      </>
                    ) : (
                      "Connect"
                    )}
                  </span>
                )}
              </motion.li>
            );
          })}
      </ul>

      {/* Result */}
      {phase === 4 && (
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.15 }}
          className="mt-4 flex items-center gap-3 rounded-2xl bg-ink px-3.5 py-3 text-paper"
        >
          <span className="flex -space-x-2">
            <Mark item={seeker} size={28} className="ring-2 ring-ink" />
            <Mark item={best} size={28} className="ring-2 ring-ink" />
          </span>
          <p className="text-[12.5px] leading-snug">
            <span className="font-medium">{seeker.name}</span> and <span className="font-medium">{best.name}</span> are now connected.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
