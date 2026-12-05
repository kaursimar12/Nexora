"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Tilts its card towards the cursor in 3D and lights a soft warm spotlight
 * where the pointer is. Mouse only; does nothing for touch or reduced motion.
 */
export function TiltCard({
  children,
  className,
  max = 7,
  radius = "rounded-2xl",
}: {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
  /** Border radius of the card underneath, so the spotlight matches its shape. */
  radius?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const glow = useSpring(0, { stiffness: 200, damping: 30 });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const background = useMotionTemplate`radial-gradient(220px circle at ${mx}% ${my}%, rgb(228 87 46 / 0.11), transparent 70%)`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rotateY.set((px - 0.5) * 2 * max);
    rotateX.set(-(py - 0.5) * 2 * max);
    mx.set(px * 100);
    my.set(py * 100);
    glow.set(1);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
    glow.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn("relative", className)}
    >
      {children}
      <motion.span aria-hidden style={{ background, opacity: glow }} className={cn("pointer-events-none absolute inset-0", radius)} />
    </motion.div>
  );
}

/** A band of light that sweeps across its (relative) parent once. Replay it by changing its `key`. */
export function Shine({ delay = 0, radius = "rounded-2xl" }: { delay?: number; radius?: string }) {
  const reduce = usePrefersReducedMotion();
  if (reduce) return null;
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", radius)}>
      <motion.span
        className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
        initial={{ x: "0%" }}
        animate={{ x: "420%" }}
        transition={{ duration: 1.1, ease: "easeInOut", delay }}
      />
    </span>
  );
}
