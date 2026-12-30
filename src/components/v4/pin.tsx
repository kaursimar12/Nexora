"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** How much scrolling each step takes, as a share of the screen height. */
const STEP = 0.35;
/** A little extra at the end, so the last step is seen before the scene moves off. */
const TAIL = 0.2;

/**
 * A scene that stays on screen while you scroll and plays one step for each stretch of scrolling.
 * The scroll itself is never blocked or moved and the page never changes height, so moving between
 * sections is as smooth as anywhere else. Scrolling back up steps back through the story.
 *
 * `ref` goes on the screen-high scene; its parent is the taller track it sticks inside.
 */
export function usePinned(count: number) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  // Nothing animates until the scene is actually on screen.
  const seen = useInView(ref, { once: true, amount: 0.85 });
  const last = count - 1;

  useEffect(() => {
    const track = ref.current?.parentElement;
    if (!track) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const n = Math.floor(-track.getBoundingClientRect().top / (window.innerHeight * STEP) + 0.25);
      setStep(Math.min(last, Math.max(0, n)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [last]);

  const skip = () => ref.current?.parentElement?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });

  return { ref, step: Math.min(step, last), seen, skip };
}

const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** True on large screens (lg and up). */
export function useWide() {
  return useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true,
  );
}

/** The track a pinned scene scrolls through, and the full-screen frame that sticks inside it. */
export function PinScene({
  id,
  pinRef,
  className,
  children,
  count,
  step,
  skip,
  dark = false,
  thread,
}: {
  id: string;
  pinRef: React.RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
  count: number;
  step: number;
  skip: () => void;
  dark?: boolean;
  /** This scene's piece of the page-long line, drawn behind its content. */
  thread?: ReactNode;
}) {
  const finished = step >= count - 1;
  return (
    <div id={id} style={{ height: `${100 + ((count - 1) * STEP + TAIL) * 100}svh` }}>
    <section ref={pinRef} className={cn("sticky top-0 isolate flex h-svh flex-col overflow-hidden [overflow-anchor:none]", className)}>
      {thread}
      <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
      {/* Where we are in this scene, and a way out */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-4 px-5 pb-5 pt-2 sm:px-8 lg:px-12">
        <div className="flex items-center gap-1.5" aria-hidden>
          {Array.from({ length: count }, (_, i) => (
            <motion.span
              key={i}
              className={cn("h-1 rounded-full", dark ? "bg-white" : "bg-[#172033]")}
              animate={{ width: i === step ? 22 : 6, opacity: i <= step ? 1 : 0.2 }}
              transition={{ duration: 0.4 }}
            />
          ))}
        </div>
        <p className={cn("flex items-center gap-4 text-[12.5px]", dark ? "text-white/60" : "text-[#78809a]")}>
          {!finished && (
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <ArrowDown className="size-3.5" /> Scroll to continue
            </span>
          )}
          {!finished && (
            <button type="button" onClick={skip} className={cn("underline-offset-4 hover:underline", dark ? "hover:text-white" : "hover:text-[#172033]")}>
              Skip
            </button>
          )}
        </p>
      </div>
    </section>
    </div>
  );
}
