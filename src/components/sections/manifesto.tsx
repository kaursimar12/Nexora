"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Reveal } from "@/components/motion/reveal";

const sentence = "We believe the world doesn't lack talent, ideas or opportunities. It lacks connections.";

/** The turning point of the story: words light up as the visitor scrolls. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = sentence.split(" ");

  return (
    <section data-chapter="The gap" aria-label="Why we built Nexora" className="relative px-5 py-24 sm:px-8 md:py-36">
      <div className="mx-auto max-w-4xl">
        <p
          ref={ref}
          className="text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-balance"
        >
          {words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} highlight={i === words.length - 1}>
              {word}
            </Word>
          ))}
        </p>
        <Reveal delay={0.1}>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">
            So we created a place where people can show what they do, discover what they need, and find the people who can
            help them move forward.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  highlight,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={highlight ? "font-serif font-normal italic text-accent" : undefined}>
        {children}
      </motion.span>{" "}
    </>
  );
}
