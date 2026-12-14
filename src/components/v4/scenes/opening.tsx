"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { ease } from "@/lib/utils";
import { FRAMES } from "../data";
import { Chip, Words } from "../ui";

const HOLD = 2000;
/** Phones: smaller chips on the photo, so each stays on one line. */
const CHIP_SM = "max-sm:gap-1 max-sm:px-2.5 max-sm:py-1 max-sm:text-[11px]";
const WIPE = 1.1;
/** A curtain: the picture stays put while the frame over it opens from 0% to 100%. */
const shut = "inset(0 100% 0 0)";
const open = "inset(0 0% 0 0)";

export function Opening() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  // The frame on show, the one it is opening over, and whether the film has moved yet.
  const [{ i, prev, moved }, setFrame] = useState({ i: 0, prev: 0, moved: false });
  const setI = (next: number | ((n: number) => number)) =>
    setFrame((f) => {
      const n = typeof next === "function" ? next(f.i) : next;
      return n === f.i ? f : { i: n, prev: f.i, moved: true };
    });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % FRAMES.length), HOLD);
    return () => window.clearTimeout(t);
  }, [i, inView, paused, reduce]);

  const f = FRAMES[i];

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden bg-[#f4f6ff] pt-24 pb-6 sm:pt-32 sm:pb-16 lg:block lg:pb-20">
      {/* Soft brand light, top right and bottom left */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(128_87_232/0.22),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-60 -left-40 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(65_105_225/0.18),transparent)]" />

      <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 content-center items-center gap-6 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <div className="lg:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-[#e3e7f5] bg-white px-3 py-1 text-[13px] text-[#4a5370]"
          >
            <span className="size-1.5 rounded-full bg-gradient-to-r from-[#4169E1] to-[#8057E8]" />
            Nexora · in early access
          </motion.p>
          <h1 className="mt-4 text-[clamp(1.7rem,4.2vw,4rem)] sm:mt-6 font-semibold leading-[1] tracking-[-0.035em] text-[#172033]">
            <Words text="Where people find services," delay={0.15} />{" "}
            <span className="block bg-gradient-to-r from-[#4169E1] to-[#8057E8] bg-clip-text text-transparent">
              <Words text="and services find people." delay={0.5} />
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.1 }}
            className="mt-3 max-w-md text-[clamp(0.92rem,1.7vw,1.45rem)] leading-snug text-[#4a5370] sm:mt-6"
          >
            Whether you need something or offer something, Nexora puts you in front of the right people.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="mt-10 hidden flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#4a5370] sm:flex"
          >
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#8057E8]" /> What they offer
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#4169E1]" /> What they&apos;re looking for
            </span>
          </motion.div>

          <motion.a
            href="#apart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="mt-10 hidden items-center gap-2 text-sm font-medium text-[#172033] lg:inline-flex"
          >
            <motion.span animate={reduce ? undefined : { y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
              <ArrowDown className="size-4" />
            </motion.span>
            So why don&apos;t they find each other?
          </motion.a>
        </div>

        {/* The film: one frame at a time, each a person with something to offer and something to find */}
        <div
          className="lg:col-span-7"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.div
            className="relative aspect-[6/5] overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#172554] shadow-[0_40px_80px_-30px_rgb(23_37_84/0.45)] sm:aspect-[16/11] lg:aspect-[16/12]"
            initial={{ clipPath: reduce ? open : shut }}
            animate={{ clipPath: open }}
            transition={{ duration: WIPE, ease: [0.77, 0, 0.18, 1], delay: 0.2 }}
          >
            {/* Every frame is loaded and stacked from the start, so a photo is always ready
                before its curtain opens. The current frame opens on top of the one before it. */}
            {FRAMES.map((x, n) => {
              const current = n === i;
              const under = n === prev && !current;
              return (
                <motion.div
                  key={x.photo + n}
                  className="absolute inset-0"
                  style={{ zIndex: current ? 2 : under ? 1 : 0 }}
                  initial={false}
                  animate={{ clipPath: current || under ? open : shut }}
                  transition={current && !reduce ? { duration: WIPE, ease: [0.77, 0, 0.18, 1] } : { duration: 0 }}
                  aria-hidden={!current}
                >
                  <Image
                    src={x.photo}
                    alt={current ? `${x.who}, ${x.where}` : ""}
                    fill
                    priority={n === 0}
                    loading={n === 0 ? undefined : "eager"}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: x.pos }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1230]/85 via-[#0b1230]/10 to-transparent" />
                </motion.div>
              );
            })}

            {/* The curtain's leading edge */}
            {!reduce && moved && (
              <motion.span
                key={`edge-${i}`}
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-[3] w-[3px] bg-gradient-to-b from-[#4169E1] via-white to-[#8057E8] shadow-[0_0_24px_4px_rgb(255_255_255/0.45)]"
                initial={{ left: "0%", opacity: 1 }}
                animate={{ left: "100%", opacity: [1, 1, 0] }}
                transition={{ duration: WIPE, ease: [0.77, 0, 0.18, 1] }}
              />
            )}

            <div className="absolute inset-x-0 bottom-0 z-[4] p-4 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.45, ease }}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">{f.where}</p>
                  <p className="mt-1 text-[clamp(1.05rem,2.4vw,2rem)] font-semibold leading-tight text-white">{f.who}</p>
                  {f.offers || f.needs ? (
                    <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                      {f.offers && <Chip kind="offer" text={f.offers} delay={0.25} className={CHIP_SM} />}
                      {f.needs && <Chip kind="need" text={f.needs} delay={0.55} className={CHIP_SM} />}
                    </div>
                  ) : (
                    <p className="mt-3 max-w-md text-[15px] text-white/80">Every street is full of people who need something, and people who offer it.</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Frame picker doubles as progress */}
          <div className="mt-3 grid grid-cols-8 gap-1 sm:mt-4 sm:gap-1.5" role="tablist" aria-label="Scenes">
            {FRAMES.map((x, n) => (
              <motion.button
                key={x.photo + n}
                initial={{ clipPath: reduce ? open : shut }}
                animate={{ clipPath: open }}
                transition={{ duration: 0.7, ease: [0.77, 0, 0.18, 1], delay: 0.9 + n * 0.07 }}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={x.who}
                onClick={() => setI(n)}
                className="group relative h-9 overflow-hidden rounded-md sm:h-14 sm:rounded-lg"
              >
                <Image src={x.photo} alt="" fill sizes="120px" className="object-cover transition-transform duration-500 group-hover:scale-110" style={{ objectPosition: x.pos }} />
                <span className={n === i ? "absolute inset-0 ring-2 ring-inset ring-[#8057E8]" : "absolute inset-0 bg-white/45 transition-colors group-hover:bg-white/20"} />
                {n === i && !reduce && (
                  <motion.span
                    key={`bar-${i}-${paused}`}
                    className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-[#4169E1] to-[#8057E8]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0 : 1 }}
                    transition={{ duration: paused ? 0 : HOLD / 1000, ease: "linear" }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
