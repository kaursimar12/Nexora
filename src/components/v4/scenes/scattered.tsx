"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, Search, Store } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { ARJUN, NEHA } from "../data";
import { PinScene, usePinned, useWide } from "../pin";
import { Thread } from "../thread";
import { Face, SceneLabel, Words } from "../ui";
import { BrochureArt, CallArt, PlatformsArt, SearchArt } from "./problem-art";

const DIFFICULTIES = ["No way to tell who is genuine", "Calls go unanswered", "Brochures get ignored", "Details scattered or out of date"];

type Story = { kind: "need" | "offer"; title: string; text: string; art: () => ReactNode };

const STORIES: Story[] = [
  { kind: "need", title: "Searching everywhere", text: "The same search, repeated in one place after another.", art: SearchArt },
  { kind: "need", title: "Calls that ring out", text: "Numbers are old, busy or simply never answered.", art: CallArt },
  { kind: "offer", title: "Brochures nobody reads", text: "Sent to many, opened by few, answered by none.", art: BrochureArt },
  { kind: "offer", title: "Spread across platforms", text: "A bit of the business in each place, the whole of it nowhere.", art: PlatformsArt },
];

/** Three steps: what the person looking runs into, what the person offering runs into, then why. */
export function Scattered() {
  const { ref, step, seen, skip } = usePinned(3);
  const wide = useWide();
  // Large screens keep all four in view. Phones show one side at a time.
  const shown = STORIES.filter((s) => wide || s.kind === (step === 0 ? "need" : "offer"));

  return (
    <PinScene
      id="problem"
      pinRef={ref}
      count={3}
      step={step}
      skip={skip}
      className="bg-[#f4f6ff]"
      thread={<Thread strands={[{ d: "M50 0 C 50 26, 97 16, 97 52 C 97 84, 50 80, 50 100" }]} />}
    >
      <div className="mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col px-5 pt-24 sm:px-8 lg:px-12">
        <SceneLabel n={1}>The problem</SceneLabel>
        <h2 className="mt-4 max-w-4xl font-semibold tracking-[-0.03em] text-[clamp(1.39rem,3.1vw,2.7rem)] leading-[1.06] text-[#172033]">
          <Words inView text="Finding the right business" /> <Words inView delay={0.3} text="is still hard work." />
        </h2>

        {/* What actually goes wrong */}
        <ul className="mt-3 grid grid-cols-2 gap-1.5 sm:mt-4 sm:flex sm:flex-wrap sm:gap-2">
          {DIFFICULTIES.map((d, i) => (
            <motion.li
              key={d}
              initial={{ opacity: 0, y: 8 }}
              animate={seen ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease, delay: 0.5 + i * 0.15 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e7f5] bg-white px-2 py-1 text-[11px] font-medium leading-tight text-[#172033] sm:px-3 sm:py-1.5 sm:text-[13px]"
            >
              <CircleAlert className="size-3.5 shrink-0 text-[#e4572e]" /> {d}
            </motion.li>
          ))}
        </ul>

        <div className="relative mt-4 min-h-0 flex-1 lg:mt-7">
          <div className="grid h-full max-h-[480px] grid-rows-2 gap-3 lg:grid-cols-4 lg:grid-rows-1 lg:gap-4">
            {shown.map((s) => {
              const need = s.kind === "need";
              const on = seen && (need || step >= 1);
              const person = need ? ARJUN : NEHA;
              return (
                <motion.article
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={on ? { opacity: step === 2 ? 0.3 : 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, ease }}
                  className={cn(
                    "grid min-h-0 grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-x-2 rounded-[24px] border p-3 sm:p-4 lg:flex lg:flex-col",
                    need ? "border-[#d9e3fb] bg-gradient-to-b from-[#eaf0ff] to-white" : "border-[#e4dbfb] bg-gradient-to-b from-[#f1ebff] to-white",
                  )}
                >
                  <p className={cn("col-span-2 flex items-center gap-2 text-[12.5px] font-semibold", need ? "text-[#2a4fc4]" : "text-[#5b34c7]")}>
                    <Face src={person.photo} size={28} />
                    {need ? <Search className="size-3.5" /> : <Store className="size-3.5" />}
                    {person.name.split(" ")[0]} is {need ? "looking" : "offering"}
                  </p>
                  <div className="min-h-0 flex-1 py-1 sm:py-3">
                    <s.art />
                  </div>
                  <div className="self-center">
                    <h3 className="text-[15px] font-semibold leading-tight text-[#172033] sm:text-[18px]">{s.title}</h3>
                    <p className="mt-1 text-[12.5px] leading-snug text-[#4a5370] sm:text-[13.5px]">{s.text}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <AnimatePresence>
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease }}
                className="absolute inset-x-0 top-1/2 z-10 mx-auto max-w-3xl -translate-y-1/2 rounded-[28px] bg-[#172554] px-6 py-8 text-center text-white shadow-[0_40px_90px_-30px_rgb(23_37_84/0.7)] sm:px-10"
              >
                <p className="text-[clamp(1rem,1.9vw,1.5rem)] leading-snug text-white/75">
                  People are searching in different places. People are offering in different places.
                </p>
                <p className="mt-3 text-[clamp(1.1rem,2.2vw,1.8rem)] font-semibold leading-snug">There&apos;s no easy way for them to find each other in one place.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PinScene>
  );
}
