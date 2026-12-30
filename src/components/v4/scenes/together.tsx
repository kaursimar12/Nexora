"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, FileText, Globe, Inbox, MessageCircle, Phone, Search, Share2, Store } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { useJoin } from "@/components/join/join-provider";
import { cn, ease } from "@/lib/utils";
import { PinScene, usePinned } from "../pin";
import { Thread } from "../thread";
import { SceneLabel } from "../ui";

// The scattered places from the scene before, floating around the screen (positions in % of the stage).
const PLACES = [
  { icon: Globe, label: "Web search", x: -38, y: -30 },
  { icon: Share2, label: "Social posts", x: 36, y: -34 },
  { icon: MessageCircle, label: "Contacts", x: -42, y: 8 },
  { icon: BookOpen, label: "Directories", x: 40, y: 6 },
  { icon: Phone, label: "Phone calls", x: -26, y: 38 },
  { icon: FileText, label: "Brochures", x: 28, y: 40 },
  { icon: Inbox, label: "Waiting for enquiries", x: 0, y: -44 },
];

/**
 * 1 every place people look and offer, scattered → 2 they collapse into one Nexora window →
 * 3 the two actions: I need something / I have something to offer.
 */
export function Together() {
  const { openJoin } = useJoin();
  const { ref, step, seen, skip } = usePinned(3);
  const merged = seen && step >= 1;
  const actions = seen && step >= 2;

  return (
    <PinScene
      id="nexora"
      pinRef={ref}
      count={3}
      step={step}
      skip={skip}
      dark
      className="bg-[#172554] text-white"
      thread={<Thread strands={[{ d: "M50 0 C 50 12, 6 18, 6 50 C 6 82, 50 88, 50 100" }]} />}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[60%] size-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(128_87_232/0.4),rgb(65_105_225/0.2)_45%,transparent)]"
        animate={{ scale: merged ? 1 : 0.6, opacity: merged ? 1 : 0.5 }}
        transition={{ duration: 1.4, ease }}
      />
      <div className="relative mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col items-center px-5 pt-24 text-center sm:px-8 lg:px-12">
        <SceneLabel n={2} dark>
          Nexora
        </SceneLabel>
        <h2 className="mt-4 max-w-4xl font-semibold tracking-[-0.03em] text-[clamp(1.56rem,3.8vw,3.4rem)] leading-[1.04]">
          <motion.span className="inline-block" initial={{ opacity: 0, y: 16 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease }}>
            One place to discover.
          </motion.span>{" "}
          <motion.span
            className="inline-block bg-gradient-to-r from-[#8fa8ff] to-[#c3a8ff] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 16 }}
            animate={merged ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.6 }}
          >
            One place to connect.
          </motion.span>
        </h2>
        <AnimatePresence mode="wait">
          <motion.p
            key={actions ? "b" : "a"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-[clamp(0.92rem,1.4vw,1.2rem)] leading-relaxed text-white/75"
          >
            {actions
              ? "Find what you need. Showcase what you offer. Connect with people and businesses that can help make things happen."
              : merged
                ? "Everything that was scattered, in one place."
                : "Searching here. Offering there. Waiting everywhere."}
          </motion.p>
        </AnimatePresence>

        <div className="relative mt-6 flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center">
          {/* A line from every place into the middle */}
          <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {PLACES.map((p, i) => (
              <motion.line
                key={p.label}
                x1={50 + p.x}
                y1={50 + p.y}
                x2="50"
                y2="50"
                stroke="#a98bff"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                vectorEffect="non-scaling-stroke"
                initial={{ opacity: 0 }}
                animate={seen && !merged ? { opacity: 0.45, strokeDashoffset: [0, -40] } : { opacity: 0 }}
                transition={{ opacity: { duration: 0.6, delay: merged ? 0 : 0.6 + i * 0.08 }, strokeDashoffset: { duration: 2, repeat: Infinity, ease: "linear" } }}
              />
            ))}
          </svg>
          {/* The scattered places: float apart, then collapse into one */}
          {PLACES.map((p, i) => (
            <motion.span
              key={p.label}
              aria-hidden
              className="absolute left-1/2 top-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[12px] text-white/85 backdrop-blur sm:text-[13px]"
              initial={{ left: "50%", top: "50%", x: "-50%", y: "-50%", opacity: 0, scale: 0.6 }}
              animate={
                !seen
                  ? {}
                  : merged
                    ? { left: "50%", top: "50%", opacity: 0, scale: 0.4 }
                    : { left: `${50 + p.x}%`, top: `${50 + p.y}%`, opacity: 1, scale: 1 }
              }
              transition={{ duration: merged ? 0.8 : 0.9, ease: merged ? [0.65, 0, 0.35, 1] : ease, delay: merged ? 0.04 * i : 0.2 + 0.08 * i }}
            >
              <p.icon className="size-3.5" />
              {p.label}
            </motion.span>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={merged ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: 20 }}
            transition={{ duration: 0.9, ease, delay: merged ? 0.55 : 0 }}
            className="relative w-full max-w-2xl rounded-[28px] border border-white/15 bg-white p-4 text-left text-[#172033] shadow-[0_50px_120px_-40px_rgb(0_0_0/0.6)] sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[14px] sm:text-[16px] font-semibold">
                <LogoMark className="text-[#172033]" /> Nexora
              </span>
              <span className="hidden text-[12px] text-[#78809a] sm:inline">What are you here for today?</span>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-2xl border border-[#e3e7f5] bg-[#f4f6ff] px-4 py-2.5 text-[13px] text-[#78809a] sm:mt-4 sm:py-3 sm:text-[14px]">
              <Search className="size-4 shrink-0" /> <span className="relative min-w-0 flex-1 truncate">
                <motion.span animate={{ opacity: merged ? 0 : 1 }}>Search people, businesses, services…</motion.span>
                <motion.span
                  className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap font-medium text-[#172033]"
                  initial={{ width: "0%" }}
                  animate={{ width: merged ? "100%" : "0%" }}
                  transition={{ duration: 1.1, ease: "linear", delay: merged ? 1.3 : 0 }}
                >
                  food packaging suppliers in Pune
                </motion.span>
              </span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-3">
              <Action
                show={actions}
                delay={0.1}
                onClick={() => openJoin("discover")}
                className="from-[#4169E1] to-[#2f52c8]"
                icon={<Search className="size-4.5" />}
                title="I need something"
                sub="A supplier, a chef, equipment, a caterer…"
                cta="Start discovering"
              />
              <Action
                show={actions}
                delay={0.3}
                onClick={() => openJoin("offer")}
                className="from-[#8057E8] to-[#6337d6]"
                icon={<Store className="size-4.5" />}
                title="I have something to offer"
                sub="Products, services, skills, space…"
                cta="Start showcasing"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: actions ? 1 : 0 }}
              transition={{ delay: actions ? 0.8 : 0 }}
              className="mt-2 text-center text-[12px] text-[#78809a] sm:mt-3 sm:text-[12.5px]"
            >
              These are actions, not labels. The same account can do both.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </PinScene>
  );
}

function Action({
  show,
  delay,
  onClick,
  className,
  icon,
  title,
  sub,
  cta,
}: {
  show: boolean;
  delay: number;
  onClick: () => void;
  className: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
  cta: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0.25, y: 10 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 10 }}
      transition={{ duration: 0.5, ease, delay: show ? delay : 0 }}
      whileHover={{ y: -3 }}
      className={cn("group flex items-center gap-3 rounded-2xl bg-gradient-to-br px-4 py-3 text-left text-white sm:block sm:p-5", className, !show && "pointer-events-none")}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/15">{icon}</span>
      <span className="block text-[16px] font-semibold sm:mt-4 sm:text-[18px]">{title}</span>
      <span className="mt-1 hidden text-[13px] text-white/75 sm:block">{sub}</span>
      {/* Phones: just a row with an arrow */}
      <ArrowRight className="ml-auto size-4 shrink-0 sm:hidden" />
      <span className="mt-3 hidden items-center gap-1 text-[13px] font-medium sm:inline-flex">
        {cta} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </motion.button>
  );
}
