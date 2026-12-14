"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/lib/utils";
import { MOSAIC } from "../data";
import { PinScene, usePinned } from "../pin";
import { SceneLabel } from "../ui";

const CENTER = [5, 6, 9, 10];

/**
 * 1 close on one connection (Arjun, Neha and their work, in the middle of the mosaic) →
 * 2 pull back until everyone is in view → 3 the headline.
 */
export function Vision() {
  const { ref, step, seen, skip } = usePinned(3);
  const out = seen && step >= 1;

  return (
    <PinScene id="vision" pinRef={ref} count={3} step={step} skip={skip} className="bg-white">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] shrink-0 px-5 pt-24 sm:px-8 lg:px-12">
        <SceneLabel n={8}>The bigger picture</SceneLabel>
        <div className="relative mt-3 min-h-[4.5rem] sm:min-h-[6rem]">
          <AnimatePresence mode="wait">
            {step < 2 ? (
              <motion.p
                key={`intro-${step}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease }}
                className="max-w-3xl text-[clamp(1.08rem,2.3vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em] text-[#172033]"
              >
                {step === 0 ? "Arjun and Neha are one connection." : "Now picture everyone else."}
                <span className="block text-[#78809a]">{step === 0 ? "One looking, one offering." : "Families, shops, startups, experts, organisations…"}</span>
              </motion.p>
            ) : (
              <motion.h2
                key="head"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease }}
                className="max-w-5xl text-[clamp(1.3rem,2.9vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#172033]"
              >
                Imagine what becomes possible when the right connections are{" "}
                <span className="bg-gradient-to-r from-[#4169E1] to-[#8057E8] bg-clip-text text-transparent">easier to find.</span>
              </motion.h2>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative mx-5 mt-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[28px] sm:mx-8 lg:mx-12">
        <motion.div
          initial={{ scale: 2.05 }}
          animate={{ scale: out ? 1 : 2.05 }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
          className="grid aspect-[16/11] w-[min(calc(100vw-2.5rem),1100px,calc((100svh-18rem)*1.45))] grid-cols-4 grid-rows-4 gap-2 sm:gap-3"
        >
          {MOSAIC.map((m, i) => {
            const center = CENTER.includes(i);
            return (
              <motion.div
                key={m.photo + i}
                className="relative overflow-hidden rounded-xl bg-[#e3e7f5] sm:rounded-2xl"
                initial={{ opacity: center ? 1 : 0 }}
                animate={{ opacity: center || out ? 1 : 0 }}
                transition={{ duration: 0.8, delay: out && !center ? 0.4 + (i % 4) * 0.06 + Math.floor(i / 4) * 0.06 : 0 }}
              >
                <Image src={m.photo} alt="" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" style={{ objectPosition: m.pos }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1230]/60 via-transparent to-transparent" />
                <motion.span
                  initial={{ opacity: center ? 1 : 0 }}
                  animate={{ opacity: center || out ? 1 : 0 }}
                  transition={{ delay: out && !center ? 1.4 : 0 }}
                  className={
                    center
                      ? "absolute bottom-1.5 left-1.5 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-[#172033] sm:bottom-2 sm:left-2 sm:text-[10px] lg:text-[11px]"
                      : "absolute bottom-1.5 left-1.5 rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-medium text-[#172033] sm:bottom-2 sm:left-2 sm:text-[10px] lg:text-[11px]"
                  }
                >
                  {m.tag}
                </motion.span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </PinScene>
  );
}
