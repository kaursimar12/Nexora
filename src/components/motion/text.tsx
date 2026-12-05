"use client";

import { Children, isValidElement, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { Accent } from "@/components/ui/section-intro";
import { cn, ease } from "@/lib/utils";

const word: Variants = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(10px)" },
  show: { opacity: 1, y: "0em", filter: "blur(0px)", transition: { duration: 0.75, ease } },
};

/** Split strings into words; keep elements (like <Accent>) as single units. */
function units(children: ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  Children.forEach(children, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      String(child)
        .split(/(\s+)/)
        .forEach((part) => part && out.push(part));
    } else if (isValidElement(child)) {
      out.push(child);
    }
  });
  return out;
}

/**
 * Reveals text word by word: each word rises out of a soft blur.
 * "inView" plays once when scrolled to; "mount" plays immediately (use with a `key` to replay).
 */
export function WordReveal({
  children,
  id,
  className,
  delay = 0,
  stagger = 0.055,
  trigger = "inView",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "inView" | "mount";
}) {
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const play = trigger === "mount" ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.6 } };
  return (
    <motion.span id={id} className={className} variants={container} initial="hidden" {...play}>
      {units(children).map((u, i) =>
        typeof u === "string" && /^\s+$/.test(u) ? (
          u
        ) : (
          <motion.span key={i} variants={word} className="inline-block will-change-transform">
            {u}
          </motion.span>
        ),
      )}
    </motion.span>
  );
}

/** A serif accent with a hand-drawn underline that draws itself in. */
export function DrawnAccent({
  children,
  className,
  delay = 0.7,
  trigger = "inView",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  trigger?: "inView" | "mount";
}) {
  const play =
    trigger === "mount"
      ? { animate: { pathLength: 1, opacity: 1 } }
      : { whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true, amount: 0.8 } };
  return (
    <span className="relative inline-block whitespace-nowrap">
      <Accent className={className}>{children}</Accent>
      <svg
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.14em] left-[2%] h-[0.3em] w-[96%] overflow-visible text-accent"
        aria-hidden
      >
        <motion.path
          d="M3 9 C 42 3, 86 2, 118 6 S 172 12, 197 5"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          {...play}
          transition={{ duration: 0.9, ease, delay }}
        />
      </svg>
    </span>
  );
}

/** Cycles through words in place, each one rising in from a blur. */
export function WordRotator({ words, interval = 2200, className }: { words: string[]; interval?: number; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, interval, words.length]);

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          aria-hidden
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease }}
          className="inline-block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** A number that counts smoothly to its new value. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `${Math.round(v)}${suffix}`);
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.8, ease });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}
