"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * The page's signature: one line that runs from section to section, from the two people in the hero
 * to the visitor at the end. Each section draws its own piece in a 100 × 100 box stretched to fit,
 * and every piece starts at the top middle and ends at the bottom middle, so they join up.
 *
 * On phones the content fills the width, so the line moves into the left margin: a slim wave,
 * or two woven together where the section has two strands.
 */
export type Strand = { d: string; color?: "need" | "offer" | "both"; dim?: boolean };

const WAVE = "M50 0 C 50 17, 25 33, 50 50 C 75 67, 50 83, 50 100";
const MIRRORED = "M50 0 C 50 17, 75 33, 50 50 C 25 67, 50 83, 50 100";

type Props = {
  strands: Strand[];
  className?: string;
  delay?: number;
  /** Paths for phones, one per strand, when the slim wave is not wanted. `wide` uses the whole box. */
  phone?: { paths: string[]; wide?: boolean };
};

export function Thread({ strands, className, delay = 0, phone }: Props) {
  const onPhone = strands.map((s, i) => ({ ...s, d: phone?.paths[i] ?? (i % 2 ? MIRRORED : WAVE) }));
  return (
    <>
      <Drawing strands={strands} delay={delay} width={2} className={cn("inset-0 hidden lg:block", className)} />
      <Drawing strands={onPhone} delay={delay} width={1.5} className={cn("inset-y-0 left-0 lg:hidden", phone?.wide ? "w-full" : "w-5", className)} />
    </>
  );
}

// Only fades in. Redrawing or animating along a screen-sized path repaints every frame and makes scrolling stutter.
function Drawing({ strands, delay, width, className }: { strands: Strand[]; delay: number; width: number; className: string }) {
  const id = useId();
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute -z-10", className)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay }}
    >
      <svg className="size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0" stopColor="#4169E1" />
            <stop offset="1" stopColor="#8057E8" />
          </linearGradient>
        </defs>
        {strands.map((s, i) => (
          <path
            key={i}
            d={s.d}
            fill="none"
            stroke={s.color === "need" ? "#4169E1" : s.color === "offer" ? "#8057E8" : `url(#${id})`}
            strokeWidth={width}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity={s.dim ? 0.1 : 0.3}
          />
        ))}
      </svg>
    </motion.div>
  );
}
