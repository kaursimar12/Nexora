"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useStepLock } from "@/components/story/kit";
import { cn } from "@/lib/utils";

/**
 * A scene that pins to the screen and plays one step per scroll gesture, the same way
 * the V1 story does (see useStepLock). Scrolling back up is never held, and a scene never
 * goes backwards: once played, it stays on its last step until the page is reloaded.
 */
/** `hold`: ms each step needs to play in full; scrolling faster than that waits for it. */
export function usePinned(count: number, hold = 0) {
  const ref = useRef<HTMLElement>(null);
  const [raw, setStep] = useState(0);
  const skip = useStepLock(ref, count, setStep, hold);
  // Nothing animates until the scene is actually on screen.
  const seen = useInView(ref, { once: true, amount: 0.85 });
  return { ref, step: Math.min(raw, count - 1), seen, skip };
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

/** The full-screen frame every pinned scene sits in. */
export function PinScene({
  id,
  pinRef,
  className,
  children,
  count,
  step,
  skip,
  dark = false,
}: {
  id: string;
  pinRef: React.RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
  count: number;
  step: number;
  skip: () => void;
  dark?: boolean;
}) {
  const done = step >= count - 1;
  return (
    <section id={id} ref={pinRef} className={cn("relative flex h-svh flex-col overflow-hidden [overflow-anchor:none]", className)}>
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
          {!done && (
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <ArrowDown className="size-3.5" /> Scroll to continue
            </span>
          )}
          {!done && (
            <button type="button" onClick={skip} className={cn("underline-offset-4 hover:underline", dark ? "hover:text-white" : "hover:text-[#172033]")}>
              Skip
            </button>
          )}
        </p>
      </div>
    </section>
  );
}
