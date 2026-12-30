"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Briefcase, Building2, Truck, UserRound } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { cn, ease } from "@/lib/utils";
import { PinScene, usePinned } from "../pin";
import { Thread } from "../thread";
import { SceneLabel } from "../ui";

/** The four groups sit in the corners of the diagram (positions in %). */
const NODES = [
  { name: "Individuals", icon: UserRound, x: 16, y: 16 },
  { name: "Businesses", icon: Building2, x: 84, y: 16 },
  { name: "Suppliers", icon: Truck, x: 84, y: 84 },
  { name: "Professionals", icon: Briefcase, x: 16, y: 84 },
];

/** Who does what for whom. `first` is the Arjun and Neha link the story followed. */
const LINKS = [
  { from: 0, to: 1, label: "buy from" },
  { from: 1, to: 2, label: "source from", first: true },
  { from: 2, to: 3, label: "install and repair with" },
  { from: 3, to: 0, label: "serve" },
];

const COPY = [
  { title: "Arjun and Neha are one link.", text: "A business finding its supplier." },
  { title: "Now connect everyone around them.", text: "Every group buys from, sells to or works with another." },
  { title: "A local economy that can find itself.", text: "That is the long-term vision: any need, any offer, any town, one search away." },
];

export function Ecosystem() {
  const { ref, step, seen, skip } = usePinned(3);
  const reduce = useReducedMotion();
  const all = seen && step >= 1;

  return (
    <PinScene
      id="vision"
      pinRef={ref}
      count={3}
      step={step}
      skip={skip}
      className="bg-[#f4f6ff]"
      thread={<Thread strands={[{ d: "M50 0 C 50 12, 6 18, 6 50 C 6 82, 50 88, 50 100" }]} />}
    >
      <div className="mx-auto flex w-full max-w-[1280px] min-h-0 flex-1 flex-col items-center px-5 pt-24 text-center sm:px-8">
        <SceneLabel n={7}>The bigger picture</SceneLabel>
        <div className="mt-3 min-h-[6.5rem]">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease }}>
              <h2 className="font-semibold tracking-[-0.03em] text-[clamp(1.39rem,3.1vw,2.5rem)] leading-[1.05] text-[#172033]">{COPY[step].title}</h2>
              <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-snug text-[#4a5370]">{COPY[step].text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative mt-3 min-h-0 w-full max-w-3xl flex-1">
          <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {NODES.map((n) => (
              <motion.line key={n.name} x1="50" y1="50" x2={n.x} y2={n.y} stroke="#8057E8" strokeWidth="1.5" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" animate={{ opacity: all ? 0.35 : 0 }} transition={{ duration: 0.8 }} />
            ))}
            {LINKS.map((l) => {
              const on = seen && (l.first || all);
              return (
                <motion.line key={l.label} x1={NODES[l.from].x} y1={NODES[l.from].y} x2={NODES[l.to].x} y2={NODES[l.to].y} stroke="#4169E1" strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ opacity: 0 }} animate={{ opacity: on ? 0.7 : 0.1 }} transition={{ duration: 0.8 }} />
              );
            })}
          </svg>

          {/* Something passing along each live link */}
          {!reduce &&
            LINKS.map((l, i) => {
              const a = NODES[l.from];
              const b = NODES[l.to];
              return seen && (l.first || all) ? (
                <motion.span
                  key={l.label}
                  aria-hidden
                  className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8057E8] shadow-[0_0_12px_4px_rgb(128_87_232/0.45)]"
                  initial={{ left: `${a.x}%`, top: `${a.y}%` }}
                  animate={{ left: [`${a.x}%`, `${b.x}%`, `${a.x}%`], top: [`${a.y}%`, `${b.y}%`, `${a.y}%`] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                />
              ) : null;
            })}

          {LINKS.map((l) => (
            <motion.span
              key={l.label}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#4a5370] shadow-card sm:text-[12.5px]"
              style={{ left: `${(NODES[l.from].x + NODES[l.to].x) / 2}%`, top: `${(NODES[l.from].y + NODES[l.to].y) / 2}%` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: seen && (l.first || all) ? 1 : 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {l.label}
            </motion.span>
          ))}

          {NODES.map((n, i) => {
            const lit = all || i === 1 || i === 2;
            return (
              <div key={n.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={seen ? { opacity: lit ? 1 : 0.35, scale: 1 } : {}}
                  transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                  className="flex w-24 flex-col items-center gap-1.5 rounded-2xl border border-[#e3e7f5] bg-white px-2 py-3 shadow-card sm:w-36 sm:py-4"
                >
                  <span className={cn("grid size-9 place-items-center rounded-xl text-white sm:size-11", i % 2 ? "bg-[#8057E8]" : "bg-[#4169E1]")}>
                    <n.icon className="size-4.5" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#172033] sm:text-[14.5px]">{n.name}</span>
                </motion.div>
              </div>
            );
          })}

          <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-[#e3e7f5] bg-white px-4 py-3 shadow-lift">
            <LogoMark className="text-[#172033]" />
            <span className="text-[12px] font-semibold text-[#172033]">Nexora</span>
          </span>
        </div>
      </div>
    </PinScene>
  );
}
