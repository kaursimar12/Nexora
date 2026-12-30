"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Search, Store } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { ARJUN, ARJUN_STEPS, NEHA, NEHA_STEPS } from "../data";
import { Browser, Face, PreviewNote, SceneLabel, Words } from "../ui";
import { PinScene, usePinned } from "../pin";
import { Thread } from "../thread";
import { ArjunScreen, NehaScreen } from "./product-screens";

const TOTAL = ARJUN_STEPS.length + NEHA_STEPS.length + 1;
type Track = "arjun" | "neha";

/**
 * Thirteen steps, one per scroll: Arjun's six (looking), Neha's six (offering), then the two meet.
 * Scrolling back up steps back through them.
 */
export function Product() {
  const { ref, step: g, seen, skip } = usePinned(TOTAL);
  const meet = g === TOTAL - 1;
  const track: Track = g < ARJUN_STEPS.length ? "arjun" : "neha";
  const step = track === "arjun" ? g : Math.min(g - ARJUN_STEPS.length, NEHA_STEPS.length - 1);
  const steps = track === "arjun" ? ARJUN_STEPS : NEHA_STEPS;
  const blue = track === "arjun";

  return (
    <PinScene
      id="product"
      pinRef={ref}
      count={TOTAL}
      step={g}
      skip={skip}
      className="bg-white"
      thread={
        <Thread
          strands={[
            { d: "M50 0 C 50 10, 1.5 12, 1.5 40 L 1.5 66 C 1.5 90, 50 90, 50 100", color: "need", dim: !meet && !blue },
            { d: "M50 0 C 50 10, 98.5 12, 98.5 40 L 98.5 66 C 98.5 90, 50 90, 50 100", color: "offer", dim: !meet && blue },
          ]}
        />
      }
    >
      <div className="mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col px-5 pt-24 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <SceneLabel n={3}>How it works</SceneLabel>
            <h2 className="mt-3 font-semibold tracking-[-0.03em] text-[clamp(1.31rem,3.0vw,2.6rem)] leading-[1.06]">
              <Words inView text="Two journeys." />{" "}
              <span className="text-[#78809a]">
                <Words inView delay={0.25} text="The buyer’s and the provider’s." />
              </span>
            </h2>
          </div>
          <div className="hidden max-w-xs flex-col items-start gap-1.5 md:flex">
            <PreviewNote />
            <p className="text-[12.5px] leading-snug text-[#78809a]">Nexora is in early access. These screens show how the product is designed to work.</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {meet ? (
            <motion.div key="meet" className="flex min-h-0 flex-1 items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Meet />
            </motion.div>
          ) : (
            <motion.div key="walk" className="mt-4 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-3 sm:mt-5 sm:gap-4 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10" exit={{ opacity: 0, transition: { duration: 0.3 } }}>
              {/* Whose journey, and where in it */}
              <div className="flex min-h-0 flex-col lg:col-span-4">
                <div className="flex gap-2 lg:flex-wrap">
                  <TrackTab on={track === "arjun"} photo={ARJUN.photo} title={`Buyer: ${ARJUN.name.split(" ")[0]}`} sub={ARJUN.role} kind="need" />
                  <TrackTab on={track === "neha"} photo={NEHA.photo} title={`Provider: ${NEHA.name.split(" ")[0]}`} sub={NEHA.role} kind="offer" />
                </div>
                <ol className="mt-4 hidden space-y-0.5 lg:block">
                  {steps.map((s, i) => {
                    const on = i === step;
                    const done = i < step;
                    return (
                      <li key={s.title} aria-current={on ? "step" : undefined} className={cn("relative flex items-start gap-3 rounded-2xl px-3.5 py-2.5 transition-colors", on && "bg-[#f4f6ff]")}>
                        <span
                          className={cn(
                            "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold transition-colors duration-500",
                            on || done ? (blue ? "bg-[#4169E1] text-white" : "bg-[#8057E8] text-white") : "bg-[#eef1f8] text-[#78809a]",
                          )}
                        >
                          {done ? <Check className="size-3" /> : i + 1}
                        </span>
                        <span>
                          <span className={cn("block text-[14.5px] font-semibold transition-colors", on ? "text-[#172033]" : done ? "text-[#4a5370]" : "text-[#9aa1b7]")}>{s.title}</span>
                          {/* CSS, not motion: animating to "auto" height resets the scroll position, which interrupts scrolling. */}
                          <span className={cn("grid transition-[grid-template-rows,opacity] duration-300", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                            <span className="overflow-hidden text-[13px] leading-snug text-[#78809a]">{s.text}</span>
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
                {/* Small screens: just the current step */}
                <p className="mt-2.5 line-clamp-2 text-[13px] leading-snug lg:hidden">
                  <span className={cn("font-mono text-[11px]", blue ? "text-[#4169E1]" : "text-[#8057E8]")}>
                    {step + 1} / {steps.length}
                  </span>{" "}
                  <span className="font-semibold text-[#172033]">{steps[step].title}.</span> <span className="text-[#78809a]">{steps[step].text}</span>
                </p>
              </div>

              {/* The screen */}
              <div className="min-h-0 lg:col-span-8">
                <Browser url={track === "arjun" ? "nexora.in/discover" : "nexora.in/my-business"} className="flex h-full max-h-[520px] flex-col">
                  <div className="relative min-h-0 flex-1 overflow-hidden bg-white lg:min-h-[360px]">
                    <AnimatePresence mode="wait">
                      {seen && (
                        <motion.div
                          key={`${track}-${step}`}
                          className="absolute inset-0 max-lg:[zoom:0.78]"
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.4, ease }}
                        >
                          {track === "arjun" ? <ArjunScreen step={step} /> : <NehaScreen step={step} />}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Browser>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PinScene>
  );
}

function TrackTab({ on, photo, title, sub, kind }: { on: boolean; photo: string; title: string; sub: string; kind: "need" | "offer" }) {
  const need = kind === "need";
  return (
    <div
      aria-current={on ? "true" : undefined}
      className={cn(
        "flex min-w-0 flex-1 items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-left lg:flex-none lg:gap-3 lg:py-1.5 lg:pl-1.5 lg:pr-5 transition-[background-color,border-color,box-shadow,opacity] duration-500",
        !on && "opacity-50",
        on ? (need ? "border-[#4169E1]/40 bg-[#e8eefc] shadow-[0_8px_24px_-14px_rgb(65_105_225/0.7)]" : "border-[#8057E8]/40 bg-[#efe9fd] shadow-[0_8px_24px_-14px_rgb(128_87_232/0.7)]") : "border-[#e3e7f5] bg-white hover:bg-[#f9faff]",
      )}
    >
      <Face src={photo} size={40} className="max-lg:size-8!" />
      <span className="min-w-0">
        <span className={cn("flex items-center gap-1.5 truncate text-[13px] font-semibold lg:text-[15px]", need ? "text-[#2a4fc4]" : "text-[#5b34c7]")}>
          {need ? <Search className="size-3.5" /> : <Store className="size-3.5" />}
          {title}
        </span>
        <span className="hidden text-[12.5px] text-[#78809a] lg:block">{sub}</span>
      </span>
    </div>
  );
}

/** The two journeys meet. */
function Meet() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
      className="relative w-full overflow-hidden rounded-[32px] bg-gradient-to-r from-[#e8eefc] via-[#f4f6ff] to-[#efe9fd] p-6 sm:p-10"
    >
      <div className="grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
        <Person photo={ARJUN.photo} name={ARJUN.name} line={`${ARJUN.business} · looking for packaging`} kind="need" />
        <div className="text-center">
          <div className="relative mx-auto flex h-10 max-w-xs items-center" aria-hidden>
            <motion.span
              className="h-[2px] flex-1 origin-left bg-[#4169E1]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease, delay: 0.3 }}
            />
            <motion.span
              className="mx-1 grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#4169E1] to-[#8057E8] text-white shadow-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18, delay: 1.1 }}
            >
              <Check className="size-5" />
            </motion.span>
            <motion.span
              className="h-[2px] flex-1 origin-right bg-[#8057E8]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease, delay: 0.3 }}
            />
          </div>
          <p className="mx-auto mt-5 max-w-xl text-[clamp(1.15rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-[#172033]">
            One is looking. One has something to offer. Nexora helps them find each other.
          </p>
        </div>
        <Person photo={NEHA.photo} name={NEHA.name} line={`${NEHA.business} · offering packaging`} kind="offer" right />
      </div>
    </motion.div>
  );
}

function Person({ photo, name, line, kind, right }: { photo: string; name: string; line: string; kind: "need" | "offer"; right?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3", right && "md:flex-row-reverse md:text-right")}>
      <Face src={photo} size={64} ring={kind === "need" ? "ring-4 ring-[#4169E1]/30" : "ring-4 ring-[#8057E8]/30"} />
      <div>
        <p className="text-[14px] sm:text-[16px] font-semibold text-[#172033]">{name}</p>
        <p className="text-[13px] text-[#4a5370]">{line}</p>
      </div>
    </div>
  );
}
