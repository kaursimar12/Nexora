"use client";

import { useEffect, useRef, type RefObject } from "react";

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
