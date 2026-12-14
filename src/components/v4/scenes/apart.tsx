"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Link2, Search, Sparkles } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { PAIRS, type Side } from "../data";
import { PinScene, usePinned } from "../pin";
import { SceneLabel, Words } from "../ui";

/** When the line between the two cards starts drawing, and when it has joined them. */
const DRAW_AT = 1.15;
const DRAW_FOR = 0.9;
const JOINED = DRAW_AT + DRAW_FOR;
/** How long one pair takes from the first card moving to "Connected" settling. */
const PAIR_MS = 3400;
/** One soft curve for every move in and out, so nothing snaps. */
const SMOOTH = [0.65, 0, 0.35, 1] as const;

/**
 * Three pairs, one per scroll. Each time: the two cards fly in from fully off screen,
 * left and right; then a line draws from one to the other, through the thing they share,
 * and they are connected.
 */
export function Apart() {
  // Each pair needs its whole sequence (out, in, line, connected) before the next one.
  const { ref, step, seen, skip } = usePinned(PAIRS.length, PAIR_MS);
  const pair = PAIRS[step];

  return (
    <PinScene id="apart" pinRef={ref} count={PAIRS.length} step={step} skip={skip} className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col px-5 pt-24 sm:px-8 lg:px-12">
        <SceneLabel n={2}>Two worlds</SceneLabel>
        <h2 className="mt-4 max-w-5xl text-[clamp(1.38rem,3.3vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#172033]">
          <span className="text-[#4169E1]">
            <Words inView text="One needs it." />
          </span>{" "}
          <span className="text-[#8057E8]">
            <Words inView delay={0.2} text="One offers it." />
          </span>{" "}
          <span className="block">
            <Words inView delay={0.45} text="They should be connected." />
          </span>
        </h2>

        <div className="relative mt-6 flex min-h-0 flex-1 items-center lg:mt-8">
          <AnimatePresence mode="wait">
            {seen && (
              <motion.div
                key={step}
                initial="enter"
                animate="show"
                exit="leave"
                className="grid h-full max-h-[460px] w-full grid-rows-[1fr_auto_1fr] gap-3 lg:grid-cols-[1fr_13rem_1fr] lg:grid-rows-1 lg:gap-0"
              >
                <Panel side={pair.need} kind="need" />
                <Gap thing={pair.thing} />
                <Panel side={pair.offer} kind="offer" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PinScene>
  );
}

function Panel({ side, kind }: { side: Side; kind: "need" | "offer" }) {
  const need = kind === "need";
  // Fully off screen to start: more than the card's own width, out past the page edge.
  const off = need ? "-130%" : "130%";

  return (
    <motion.div
      className="relative min-h-[150px] overflow-hidden rounded-[24px] bg-[#172554] shadow-[0_30px_60px_-30px_rgb(23_37_84/0.5)]"
      variants={{
        enter: { x: off, opacity: 0.4 },
        show: { x: "0%", opacity: 1, transition: { duration: 1.2, ease: SMOOTH, delay: need ? 0 : 0.08 } },
        // Out the way they came, after the line between them has faded
        leave: { x: off, opacity: 0.4, transition: { duration: 0.9, ease: SMOOTH, delay: 0.25 } },
      }}
    >
      <motion.div className="absolute inset-0" variants={{ enter: { scale: 1.15 }, show: { scale: 1, transition: { duration: 2.4, ease } } }}>
        <Image src={side.photo} alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" style={{ objectPosition: side.pos }} />
      </motion.div>
      <div
        className={
          need
            ? "absolute inset-0 bg-gradient-to-t from-[#0d1f5c]/90 via-[#0d1f5c]/25 to-transparent"
            : "absolute inset-0 bg-gradient-to-t from-[#2a1366]/90 via-[#2a1366]/25 to-transparent"
        }
      />

      {/* Searching / waiting, until the line reaches them */}
      <motion.div
        className={cn("absolute top-3 sm:top-4", need ? "left-3 sm:left-4" : "right-3 sm:right-4")}
        variants={{ enter: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0, transition: { delay: 0.7, duration: 0.4, ease } } }}
      >
        <Status need={need} />
      </motion.div>

      <div className={cn("absolute inset-x-0 bottom-0 p-4 sm:p-6", !need && "lg:text-right")}>
        <motion.span
          variants={{ enter: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.45, ease } } }}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium text-white",
            need ? "bg-[#4169E1]" : "bg-[#8057E8]",
          )}
        >
          {need ? <Search className="size-3.5" /> : <Sparkles className="size-3.5" />}
          {need ? "Looking" : "Offering"}
        </motion.span>
        <motion.p
          variants={{ enter: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.5, ease } } }}
          className="mt-2 text-[clamp(1rem,1.8vw,1.5rem)] font-semibold leading-tight text-white"
        >
          {side.who}
        </motion.p>
        <motion.p
          variants={{ enter: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { delay: 0.75, duration: 0.5, ease } } }}
          className="mt-1 text-[14px] leading-snug text-white/80 sm:text-[15px]"
        >
          {side.line}
        </motion.p>
      </div>
    </motion.div>
  );
}

/** "Searching" or "Waiting for enquiries", turning into "Connected" once the line joins them. */
function Status({ need }: { need: boolean }) {
  const reduce = useReducedMotion();
  const [joined, setJoined] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setJoined(true), JOINED * 1000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <motion.span
      layout
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium text-white ring-1 backdrop-blur-md transition-colors duration-500",
        joined ? (need ? "bg-[#4169E1] ring-white/25" : "bg-[#8057E8] ring-white/25") : "bg-[#0b1230]/45 ring-white/15",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {joined ? (
          <motion.span key="on" className="inline-flex items-center gap-1.5" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Check className="size-3.5" /> Connected
          </motion.span>
        ) : (
          <motion.span key="off" className="inline-flex items-center gap-2" exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
            <span className="flex gap-0.5" aria-hidden>
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="size-1 rounded-full bg-white"
                  animate={reduce ? undefined : { opacity: [0.25, 1, 0.25] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
                />
              ))}
            </span>
            {need ? "Searching" : "Waiting for enquiries"}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.span>
  );
}

/** Between the cards: a line that draws from one to the other, through the thing they share. */
function Gap({ thing }: { thing: string }) {
  const pop = (delay: number) => ({
    enter: { opacity: 0, scale: 0.6 },
    show: { opacity: 1, scale: 1, transition: { delay, type: "spring" as const, stiffness: 320, damping: 18 } },
    leave: { opacity: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
  });

  return (
    <div className="relative flex items-center justify-center py-1 lg:py-0">
      {/* Wide screens: across the gap, card edge to card edge */}
      <div className="absolute inset-x-0 top-1/2 hidden h-[3px] -translate-y-1/2 lg:block" aria-hidden>
        <motion.span
          className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#4169E1] to-[#8057E8]"
          variants={{
            enter: { scaleX: 0 },
            show: { scaleX: 1, transition: { delay: DRAW_AT, duration: DRAW_FOR, ease: [0.65, 0, 0.35, 1] } },
            leave: { opacity: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
          }}
        />
        {/* A spark that travels the line once it is drawn */}
        <motion.span
          className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#fff] shadow-[0_0_12px_4px_rgb(128_87_232/0.6)]"
          variants={{
            enter: { left: "0%", opacity: 0 },
            show: { left: ["0%", "100%"], opacity: [0, 1, 1, 0], transition: { delay: DRAW_AT, duration: DRAW_FOR, ease: [0.65, 0, 0.35, 1] } },
            leave: { opacity: 0, transition: { duration: 0.35 } },
          }}
        />
      </div>
      {/* Small screens: the cards are stacked, so the line runs down from one to the other */}
      <div className="absolute inset-y-[-0.75rem] left-1/2 w-[3px] -translate-x-1/2 lg:hidden" aria-hidden>
        <motion.span
          className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-[#4169E1] to-[#8057E8]"
          variants={{
            enter: { scaleY: 0 },
            show: { scaleY: 1, transition: { delay: DRAW_AT, duration: DRAW_FOR, ease: [0.65, 0, 0.35, 1] } },
            leave: { opacity: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
          }}
        />
      </div>

      <div className="relative flex flex-row items-center gap-2 lg:flex-col lg:gap-3">
        <motion.span
          variants={pop(0.9)}
          className="whitespace-nowrap rounded-full border border-[#e3e7f5] bg-white px-4 py-2 text-[14px] font-semibold text-[#172033] shadow-[0_8px_20px_-10px_rgb(23_37_84/0.35)]"
        >
          {thing}
        </motion.span>
        <motion.span
          variants={pop(JOINED)}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4169E1] to-[#8057E8] px-3 py-1.5 text-[12px] font-semibold text-white shadow-[0_8px_20px_-8px_rgb(128_87_232/0.6)]"
        >
          <Link2 className="size-3.5" /> Connected
        </motion.span>
      </div>
    </div>
  );
}
