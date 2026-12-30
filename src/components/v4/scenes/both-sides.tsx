"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownLeft, ArrowUpRight, Check, Search, Store } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { ARJUN, ARJUN_NEEDS, ARJUN_OFFERS } from "../data";
import { PinScene, usePinned } from "../pin";
import { Thread } from "../thread";
import { Face, PreviewNote, SceneLabel, Words } from "../ui";

type Mode = "offer" | "need";

/** 1 Arjun as a buyer → 2 the same profile turns provider → 3 his week, both ways. Clicking the switch also works. */
export function BothSides() {
  const { ref, step, seen, skip } = usePinned(3);
  // The switch follows the scroll, but a click can flip it too.
  const [picked, setPicked] = useState<{ at: number; mode: Mode } | null>(null);
  const mode: Mode = picked && picked.at === step ? picked.mode : step === 0 ? "need" : "offer";
  const choose = (m: Mode) => setPicked({ at: step, mode: m });
  const week = step >= 2;

  return (
    <PinScene
      id="both"
      pinRef={ref}
      count={3}
      step={step}
      skip={skip}
      className="bg-[#f4f6ff]"
      thread={
        <Thread
          strands={[
            { d: "M50 0 C 50 9, 53 16, 50 25 C 47 34, 47 41, 50 50 C 53 59, 53 66, 50 75 C 47 84, 50 91, 50 100", color: "need" },
            { d: "M50 0 C 50 9, 47 16, 50 25 C 53 34, 53 41, 50 50 C 47 59, 47 66, 50 75 C 53 84, 50 91, 50 100", color: "offer" },
          ]}
        />
      }
    >
      <div className="mx-auto grid w-full max-w-[1440px] min-h-0 flex-1 content-center items-center gap-6 px-5 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pt-16">
        <div>
          <SceneLabel n={5}>Both sides</SceneLabel>
          <h2 className="mt-4 font-semibold tracking-[-0.03em] text-[clamp(1.19rem,3.4vw,3.1rem)] leading-[1.04]">
            <Words inView text="Today you need something." />{" "}
            <span className="bg-gradient-to-r from-[#4169E1] to-[#8057E8] bg-clip-text text-transparent">
              <Words inView delay={0.3} text="Tomorrow, someone may need what you offer." />
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.4 }}
            className={cn("mt-4 max-w-lg text-[clamp(0.95rem,1.5vw,1.25rem)] leading-relaxed text-[#4a5370] max-sm:hidden", week && "max-lg:hidden")}
          >
            On Nexora, you don&apos;t have to be just a buyer or just a provider. You can be both, from the same account.
          </motion.p>

          {/* The week, both ways */}
          <div className={cn("mt-6 space-y-3 lg:mt-8", !week && "max-lg:hidden")}>
            <Moment show={week} day="Monday" kind="need" text="Arjun finds a packaging supplier for his kitchen" />
            <Moment show={week} day="Friday" kind="offer" text="An office finds Arjun for a 120-person lunch" delay={0.35} />
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease, delay: 0.2 }} className={cn(week && "max-lg:hidden")}>
          <div className="overflow-hidden rounded-[28px] border border-[#e3e7f5] bg-white shadow-[0_40px_80px_-40px_rgb(23_37_84/0.45)]">
            <div className="relative h-14 sm:h-32">
              <Image src="/v4/kitchen.jpg" alt="Food being plated in a restaurant kitchen" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <PreviewNote className="absolute right-4 top-4" />
            </div>
            <div className="px-5 pb-6 sm:px-7">
              {/* Only the photo overlaps the cover; the name sits clear of it */}
              <div className="flex items-end gap-4">
                <div className="relative -mt-9 shrink-0">
                  {/* The same person turns over from buyer to provider */}
                  <motion.div animate={{ rotateY: mode === "offer" ? 360 : 0 }} transition={{ duration: 0.9, ease }}>
                    <Face src={ARJUN.photo} size={72} className={cn("border-4 shadow transition-colors duration-500", mode === "offer" ? "border-[#8057E8]" : "border-[#4169E1]")} />
                  </motion.div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={mode}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className={cn("absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-white", mode === "offer" ? "bg-[#8057E8]" : "bg-[#4169E1]")}
                    >
                      {mode === "offer" ? "Provider" : "Buyer"}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="pb-1 pt-3">
                  <p className="text-[17px] sm:text-[19px] font-semibold leading-tight">{ARJUN.name}</p>
                  <p className="text-[13px] text-[#78809a]">
                    {ARJUN.business} · cloud kitchen · Pune
                  </p>
                </div>
              </div>

              {/* One profile, two modes */}
              <div className="relative mt-6 grid grid-cols-2 rounded-full bg-[#f4f6ff] p-1" role="tablist" aria-label="Arjun on Nexora">
                <motion.span
                  className={cn("absolute inset-y-1 w-[calc(50%-4px)] rounded-full", mode === "offer" ? "bg-[#8057E8]" : "bg-[#4169E1]")}
                  animate={{ x: mode === "need" ? "0%" : "100%" }}
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  style={{ left: 4 }}
                />
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "need"}
                  onClick={() => choose("need")}
                  className={cn("relative flex h-10 items-center justify-center gap-1.5 rounded-full text-[14px] font-medium transition-colors", mode === "need" ? "text-white" : "text-[#4a5370]")}
                >
                  <Search className="size-4" /> <span className="max-sm:hidden">What I&apos;m looking for</span>
                  <span className="sm:hidden">Looking for</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "offer"}
                  onClick={() => choose("offer")}
                  className={cn("relative flex h-10 items-center justify-center gap-1.5 rounded-full text-[14px] font-medium transition-colors", mode === "offer" ? "text-white" : "text-[#4a5370]")}
                >
                  <Store className="size-4" /> What I offer
                </button>
              </div>

              <div className="relative mt-4 sm:min-h-[212px]">
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={mode}
                    initial={{ opacity: 0, x: mode === "offer" ? -16 : 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: mode === "offer" ? 16 : -16 }}
                    transition={{ duration: 0.35, ease }}
                    className="space-y-2"
                  >
                    {(mode === "offer" ? ARJUN_OFFERS : ARJUN_NEEDS).map((t, i) => (
                      <motion.li
                        key={t}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.05 + i * 0.07 }}
                        className={cn("flex items-center justify-between gap-3 rounded-2xl border px-4 py-2 sm:py-2.5", mode === "offer" ? "border-[#8057E8]/20 bg-[#faf8ff]" : "border-[#4169E1]/20 bg-[#f6f8ff]")}
                      >
                        <span className="flex items-center gap-3 text-[15px] font-medium text-[#172033]">
                          <span className={cn("grid size-7 place-items-center rounded-lg text-white", mode === "offer" ? "bg-[#8057E8]" : "bg-[#4169E1]")}>
                            {mode === "offer" ? <Store className="size-3.5" /> : <Search className="size-3.5" />}
                          </span>
                          {t}
                        </span>
                        {mode === "need" && i === 0 && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11.5px] font-medium text-emerald-700">
                            <Check className="size-3" /> Found
                          </span>
                        )}
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </PinScene>
  );
}

function Moment({ show, day, kind, text, delay = 0 }: { show: boolean; day: string; kind: "need" | "offer"; text: string; delay?: number }) {
  const need = kind === "need";
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
      transition={{ duration: 0.6, ease, delay }}
      className="flex max-w-lg items-center gap-4 rounded-2xl border border-[#e3e7f5] bg-white p-3.5"
    >
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl text-white", need ? "bg-[#4169E1]" : "bg-[#8057E8]")}>
        {need ? <ArrowUpRight className="size-5" /> : <ArrowDownLeft className="size-5" />}
      </span>
      <span>
        <span className={cn("block text-[12px] font-semibold uppercase tracking-[0.1em]", need ? "text-[#4169E1]" : "text-[#8057E8]")}>
          {day} · {need ? "Looking" : "Offering"}
        </span>
        <span className="block text-[15px] text-[#172033]">{text}</span>
      </span>
    </motion.div>
  );
}
