"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { LogoMark } from "@/components/ui/logo";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn, ease } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Timing                                                              */
/* ------------------------------------------------------------------ */

/**
 * A scene's internal timeline. Returns how many of the `times` (ms after the
 * scene appears) have passed. With reduced motion, everything has happened.
 * `times` must be a module-level constant.
 */
export function useTimeline(times: readonly number[]) {
  const reduce = usePrefersReducedMotion();
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const ids = times.map((t, i) => setTimeout(() => setPhase(i + 1), t));
    return () => ids.forEach(clearTimeout);
  }, [reduce, times]);
  return reduce ? times.length : phase;
}

/** Text typed out one character at a time, starting `delay` ms after mount. */
export function useTyped(text: string, delay: number, perChar = 45) {
  const reduce = usePrefersReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let iv: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length && iv) clearInterval(iv);
      }, perChar);
    }, delay);
    return () => {
      clearTimeout(t);
      if (iv) clearInterval(iv);
    };
  }, [reduce, text, delay, perChar]);
  return reduce ? text : text.slice(0, n);
}

/* ------------------------------------------------------------------ */
/* Scroll: one gesture = one step                                      */
/* ------------------------------------------------------------------ */

/**
 * The page never scrolls itself. When the story reaches the top of the screen
 * on the way down, the page holds still and each scroll gesture (wheel flick,
 * trackpad swipe or touch swipe) plays the next step in place; the rest of that
 * gesture's momentum is absorbed. After the last step, the page is released and
 * scrolls on normally. Scrolling up is never held. The story only moves
 * forward and starts over only on a page reload. `skip` jumps to the end.
 */
/**
 * `hold` (ms, optional): how long each step's animation takes. While it plays, further scrolling
 * is held but ignored, so a fast scroll still shows every step in full, one after another.
 */
export function useStepLock(
  ref: RefObject<HTMLElement | null>,
  count: number,
  setStep: (n: number) => void,
  hold = 0,
) {
  const skipRef = useRef<() => void>(() => {});
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const last = count - 1;
    let step = 0;
    let busyUntil = 0; // the current step is still settling in
    let lastWheel = 0;
    let lastInput = 0;
    let consumed = false; // this gesture already did its job
    let lastSize = 0;
    let steppedAt = 0;
    // Set once the story has been lined up; cleared only when the visitor really leaves it,
    // so a small layout shift above the story is not mistaken for arriving.
    let inside = false;
    // While the page glides the story into place, every other scroll correction stands aside.
    let gliding = 0;

    const finished = () => step >= last && performance.now() >= busyUntil;
    const top = () => el.getBoundingClientRect().top;
    /** Should a downward scroll of `delta` px be held here? */
    const holds = (delta: number) => {
      if (finished()) return false;
      const t = top();
      return t <= delta + 1 && t > -window.innerHeight * 0.5;
    };
    /** Line the story up exactly with the top of the screen. */
    const align = () => {
      const t = top();
      if (Math.abs(t) > 0.5) window.scrollTo({ top: window.scrollY + t, behavior: "instant" });
    };
    /**
     * Arriving: instead of letting momentum overshoot and snapping back (which shakes),
     * take over once the story is close and ease it up to the top of the screen.
     */
    const approaching = () => {
      if (finished()) return false;
      const t = top();
      return t > 1 && t < window.innerHeight * 0.6;
    };
    const glide = () => {
      if (gliding) return;
      const from = window.scrollY;
      const dist = top();
      const dur = reduce ? 0 : Math.min(750, 380 + dist * 0.6);
      const start = performance.now();
      const frame = (now: number) => {
        // The first frame's timestamp can predate `start`; never let progress go negative.
        const k = dur ? Math.min(1, Math.max(0, (now - start) / dur)) : 1;
        const eased = 1 - Math.pow(1 - k, 3);
        window.scrollTo({ top: from + dist * eased, behavior: "instant" });
        if (k < 1) {
          gliding = requestAnimationFrame(frame);
        } else {
          gliding = 0;
          inside = true;
          consumed = true; // the gesture that brought the story in only shows the first step
          arrived();
          lastInput = performance.now();
          align();
        }
      };
      gliding = requestAnimationFrame(frame);
    };
    const next = () => {
      if (step >= last) return;
      step += 1;
      setStep(step);
      busyUntil = performance.now() + (reduce ? 300 : Math.max(hold, step === last ? 1600 : 1100));
    };
    /** Arriving plays the first step; with a hold, let it finish before the next one. */
    const arrived = () => {
      if (hold && !reduce && step === 0) busyUntil = Math.max(busyUntil, performance.now() + hold);
    };
    skipRef.current = () => {
      step = last;
      busyUntil = 0;
      setStep(step);
      const after = el.nextElementSibling as HTMLElement | null;
      if (after) after.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
    };

    const onWheel = (e: WheelEvent) => {
      const delta = e.deltaY;
      if (gliding) {
        e.preventDefault();
        lastWheel = performance.now();
        return;
      }
      if (delta > 0 && approaching()) {
        e.preventDefault();
        lastWheel = performance.now();
        glide();
        return;
      }
      if (delta <= 0 || !holds(delta)) return;
      e.preventDefault();
      const now = performance.now();
      lastInput = now;
      const size = Math.abs(delta);
      // A pause starts a new gesture. A mouse wheel that keeps being spun also
      // counts again once the last step has settled; fading trackpad momentum never does.
      const fading = size < 40 || size < lastSize;
      if (now - lastWheel > 300 || (now - steppedAt > 1100 && !fading)) consumed = false;
      lastWheel = now;
      lastSize = size;
      const arriving = !inside && top() > 1;
      align();
      inside = true;
      if (arriving) {
        consumed = true; // arriving shows the first step; the next gesture moves on
        arrived();
        return;
      }
      if (consumed || now < busyUntil) return;
      consumed = true;
      steppedAt = now;
      next();
    };

    let startY: number | null = null;
    let swiped = false;
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      swiped = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (startY === null) return;
      const dy = startY - e.touches[0].clientY;
      if (gliding) {
        e.preventDefault();
        return;
      }
      if (dy > 8 && approaching()) {
        e.preventDefault();
        swiped = true;
        glide();
        return;
      }
      if (dy <= 0 || !holds(dy)) return;
      e.preventDefault();
      lastInput = performance.now();
      const arriving = !inside && top() > 1;
      align();
      inside = true;
      if (arriving) {
        swiped = true;
        arrived();
        return;
      }
      if (!swiped && dy > 30 && performance.now() >= busyUntil) {
        swiped = true;
        next();
      }
    };
    const onTouchEnd = () => {
      startY = null;
    };
    // Momentum already in flight can carry the page slightly past the story; bring it back.
    const onScroll = () => {
      if (gliding) return;
      if (Math.abs(top()) > window.innerHeight * 0.5) inside = false;
      if (performance.now() - lastInput > 1200 || finished()) return;
      const t = top();
      if (t < -0.5 && t > -window.innerHeight * 0.5) align();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      if (gliding) cancelAnimationFrame(gliding);
    };
  }, [ref, count, setStep, hold]);
  return () => skipRef.current();
}

/* ------------------------------------------------------------------ */
/* Stage: a fixed design size, scaled to fit                           */
/* ------------------------------------------------------------------ */

export const STAGE_W = 440;
export const STAGE_H = 500;

export function Fit({ children, max = 1.5 }: { children: ReactNode; max?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.75);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(Math.min(max, el.clientWidth / STAGE_W, el.clientHeight / STAGE_H)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [max]);
  return (
    <div ref={box} className="flex h-full min-h-0 w-full items-center justify-center">
      <div style={{ width: STAGE_W * k, height: STAGE_H * k }}>
        <div style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${k})`, transformOrigin: "top left" }}>{children}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

/** Fades and lifts in at `delay` seconds. */
export function Appear({
  show = true,
  delay = 0,
  y = 10,
  className,
  children,
}: {
  show?: boolean;
  delay?: number;
  y?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.55, ease, delay: show ? delay : 0 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export type Person = { id: string; name: string; role: string; photo: string };

export function PersonCard({ person, size = 46, className }: { person: Person; size?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl border border-line bg-paper p-2.5 pr-4 shadow-card", className)}>
      <Avatar person={person} size={size} />
      <div className="min-w-0 leading-tight">
        <p className="text-[15px] font-semibold text-ink">{person.name}</p>
        <p className="mt-0.5 text-[12px] text-ink-2">{person.role}</p>
      </div>
    </div>
  );
}

/** A thought, with the small trailing bubbles pointing back at whoever is thinking it. */
export function Thought({
  show,
  tone,
  children,
  className,
  tail = "left",
}: {
  show: boolean;
  tone: "need" | "offer";
  children: ReactNode;
  className?: string;
  tail?: "left" | "right";
}) {
  const ring = tone === "need" ? "border-need/40 bg-need-soft text-ink" : "border-accent/40 bg-accent-soft text-ink";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ transformOrigin: tail === "left" ? "12% 100%" : "88% 100%" }}
      className={cn("absolute", className)}
    >
      <div className={cn("rounded-2xl border px-3.5 py-2.5 text-[15px] font-semibold leading-snug shadow-lift", ring)}>{children}</div>
      <span className={cn("absolute -bottom-3 size-3 rounded-full border", ring, tail === "left" ? "left-5" : "right-5")} />
      <span className={cn("absolute -bottom-6 size-2 rounded-full border", ring, tail === "left" ? "left-3" : "right-3")} />
    </motion.div>
  );
}

/** "Needs" / "Offers" statement. Blue is always a need, orange is always an offer. */
export function Tag({ kind, children, className }: { kind: "need" | "offer"; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl px-3 py-2", kind === "need" ? "bg-need-soft" : "bg-accent-soft", className)}>
      <p className={cn("font-mono text-[9.5px] font-medium uppercase tracking-[0.14em]", kind === "need" ? "text-need" : "text-accent-strong")}>
        {kind === "need" ? "Needs" : "Offers"}
      </p>
      <p className="text-[13px] font-medium leading-snug text-ink">{children}</p>
    </div>
  );
}

/** A Nexora app screen. */
export function AppWindow({ children, right, className }: { children: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-[22px] border border-line bg-paper shadow-lift", className)}>
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-line px-4">
        <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold tracking-tight">
          <LogoMark className="h-4 w-6" />
          Nexora
        </span>
        {right}
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/** A tap: a ring that grows and fades where a finger touched. */
export function Tap({ show, className }: { show: boolean; className?: string }) {
  if (!show) return null;
  return (
    <motion.span
      aria-hidden
      initial={{ scale: 0.3, opacity: 0.7 }}
      animate={{ scale: 1.8, opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn("pointer-events-none absolute size-10 rounded-full bg-ink/25", className)}
    />
  );
}

/** Blinking caret for typed text. */
export function Caret() {
  return <span className="ml-px inline-block h-[1em] w-px translate-y-[2px] animate-pulse bg-ink" aria-hidden />;
}
