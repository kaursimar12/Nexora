"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, FileText, Globe, Inbox, MessageCircle, Phone, Search, Share2, Sheet, Sparkles, Users } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { PinScene, usePinned, useWide } from "../pin";
import { SceneLabel, Words } from "../ui";

type Win = { icon: ReactNode; app: string; body: ReactNode; status: string };

const looking: Win[] = [
  {
    icon: <Globe className="size-3.5" />,
    app: "Web search",
    status: "Page 3, still scrolling",
    body: (
      <>
        <p className="rounded-md bg-[#f4f6ff] px-2 py-1 text-[11px] text-[#4a5370]">food packaging supplier pune</p>
        <Lines n={3} />
      </>
    ),
  },
  {
    icon: <Share2 className="size-3.5" />,
    app: "Social post",
    status: "2 replies, both in other cities",
    body: <p className="text-[12px] leading-snug text-[#172033]">Anyone know a good packaging supplier? Need boxes for a cloud kitchen.</p>,
  },
  {
    icon: <MessageCircle className="size-3.5" />,
    app: "Asking contacts",
    status: "Seen",
    body: <p className="w-fit rounded-xl rounded-br-sm bg-[#e8eefc] px-2.5 py-1.5 text-[12px] text-[#172033]">Do you know anyone who makes food boxes?</p>,
  },
  {
    icon: <BookOpen className="size-3.5" />,
    app: "Business directory",
    status: "Number not reachable",
    body: (
      <>
        <p className="text-[12px] font-medium text-[#172033]">Packaging · Pune</p>
        <p className="text-[11px] text-[#78809a]">Phone number only. No details.</p>
      </>
    ),
  },
  {
    icon: <Phone className="size-3.5" />,
    app: "Phone calls",
    status: "Call 4 of 9: no answer",
    body: <Lines n={2} />,
  },
  {
    icon: <Sheet className="size-3.5" />,
    app: "Comparing options",
    status: "Still comparing",
    body: (
      <div className="grid grid-cols-3 gap-1 text-[10px] text-[#78809a]">
        {["Price", "MOQ", "Delivery", "?", "?", "?", "?", "?", "?"].map((c, i) => (
          <span key={i} className="rounded bg-[#f4f6ff] px-1.5 py-0.5 text-center">
            {c}
          </span>
        ))}
      </div>
    ),
  },
];

const offering: Win[] = [
  {
    icon: <Share2 className="size-3.5" />,
    app: "Social post",
    status: "Likes, but no enquiries",
    body: <p className="text-[12px] leading-snug text-[#172033]">New: food-grade boxes in five sizes. Small batches welcome!</p>,
  },
  {
    icon: <FileText className="size-3.5" />,
    app: "Brochure",
    status: "Sent to 20 people, no reply",
    body: (
      <div className="flex items-center gap-2">
        <span className="grid h-10 w-8 place-items-center rounded bg-[#efe9fd] text-[9px] font-semibold text-[#5b34c7]">PDF</span>
        <Lines n={2} />
      </div>
    ),
  },
  {
    icon: <Inbox className="size-3.5" />,
    app: "Waiting for enquiries",
    status: "Inbox empty",
    body: <p className="text-[12px] text-[#78809a]">No new enquiries</p>,
  },
  {
    icon: <Phone className="size-3.5" />,
    app: "Calling restaurants",
    status: "“Send us a catalogue”",
    body: <Lines n={3} />,
  },
  {
    icon: <Users className="size-3.5" />,
    app: "Asking for referrals",
    status: "Maybe next month",
    body: <p className="w-fit rounded-xl rounded-bl-sm bg-[#efe9fd] px-2.5 py-1.5 text-[12px] text-[#172033]">Know any restaurants that need packaging?</p>,
  },
  {
    icon: <Search className="size-3.5" />,
    app: "Looking for projects",
    status: "Still looking",
    body: <Lines n={2} />,
  },
];

/** Three steps: the person looking, the person offering, then why neither finds the other. */
export function Scattered() {
  const { ref, step, seen, skip } = usePinned(3);
  return (
    <PinScene id="problem" pinRef={ref} count={3} step={step} skip={skip} className="bg-[#f4f6ff]">
      <div className="mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col px-5 pt-24 sm:px-8 lg:px-12">
        <SceneLabel n={3}>Why it happens</SceneLabel>
        <h2 className="mt-4 max-w-3xl text-[clamp(1.38rem,3.3vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
          <Words inView text="Everyone is searching." /> <Words inView delay={0.3} text="Just in different places." />
        </h2>

        <div className="relative mt-6 grid min-h-0 flex-1 content-start gap-5 lg:mt-8 lg:grid-cols-2">
          <Desk title="When you're looking" who="The restaurant owner" kind="need" wins={looking} show={seen} dim={step === 2} className={step !== 0 ? "max-lg:hidden" : ""} />
          <Desk title="When you're offering" who="The packaging manufacturer" kind="offer" wins={offering} show={seen && step >= 1} dim={step === 2} className={step !== 1 ? "max-lg:hidden" : ""} />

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

/**
 * Where each card lands in the pile: left %, top or bottom % (bottom ones grow upwards
 * when opened, so they stay inside the desk), and how far it is tipped over.
 */
const PILE: { left: number; top?: number; bottom?: number; tilt: number }[] = [
  { left: 0, top: 3, tilt: -9 },
  { left: 50, top: 0, tilt: 7 },
  { left: 14, top: 36, tilt: 11 },
  { left: 54, top: 40, tilt: -6 },
  { left: 2, bottom: 2, tilt: 8 },
  { left: 44, bottom: 0, tilt: -10 },
];

/** Phones: a looser two-column spread with gentler tilts, so the cards stay readable. */
const PILE_SM: typeof PILE = [
  { left: 0, top: 2, tilt: -4 },
  { left: 50, top: 0, tilt: 3.5 },
  { left: 1, top: 36, tilt: 3 },
  { left: 49, top: 34, tilt: -4 },
  { left: 0, bottom: 2, tilt: -3 },
  { left: 50, bottom: 0, tilt: 4 },
];

function Desk({ title, who, kind, wins, show, dim, className }: { title: string; who: string; kind: "need" | "offer"; wins: Win[]; show: boolean; dim: boolean; className?: string }) {
  const need = kind === "need";
  // The card under the pointer (or tapped, on touch screens) straightens, comes to the front and opens.
  const [open, setOpen] = useState<number | null>(null);
  const pile = useWide() ? PILE : PILE_SM;

  return (
    <motion.div
      animate={{ opacity: dim ? 0.35 : 1, filter: dim ? "blur(2px)" : "blur(0px)" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "flex flex-col rounded-[28px] border p-4 sm:p-6",
        need
          ? "border-[#d9e3fb] bg-gradient-to-br from-[#eaf0ff] via-[#f3f6ff] to-white"
          : "border-[#e4dbfb] bg-gradient-to-br from-[#f1ebff] via-[#f7f3ff] to-white",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className={cn("inline-flex items-center gap-1.5 text-[13px] font-semibold", need ? "text-[#4169E1]" : "text-[#8057E8]")}>
            {need ? <Search className="size-4" /> : <Sparkles className="size-4" />}
            {title}
          </p>
          <p className="mt-0.5 text-[13px] text-[#78809a]">{who}</p>
        </div>
        <span className={cn("rounded-full px-2.5 py-1 font-mono text-[11px]", need ? "bg-[#4169E1]/10 text-[#2a4fc4]" : "bg-[#8057E8]/10 text-[#5b34c7]")}>6 places</span>
      </div>

      {/* The pile */}
      <div className="relative mt-4 h-[clamp(280px,calc(100svh-25rem),360px)]" onMouseLeave={() => setOpen(null)}>
        {wins.map((w, i) => {
          const spot = pile[i];
          const on = open === i;
          return (
            <motion.div
              key={w.app}
              role="button"
              tabIndex={0}
              aria-expanded={on}
              onHoverStart={() => show && setOpen(i)}
              onHoverEnd={() => setOpen((o) => (o === i ? null : o))}
              onClick={() => show && setOpen((o) => (o === i ? null : i))}
              onFocus={() => show && setOpen(i)}
              onBlur={() => setOpen((o) => (o === i ? null : o))}
              className="absolute w-[50%] cursor-pointer outline-none sm:w-[48%]"
              style={{ left: `${spot.left}%`, top: spot.top !== undefined ? `${spot.top}%` : undefined, bottom: spot.bottom !== undefined ? `${spot.bottom}%` : undefined, zIndex: on ? 30 : i + 1 }}
              initial={{ opacity: 0, y: -60, rotate: 0, scale: 0.9 }}
              animate={
                show
                  ? { opacity: 1, y: on ? -4 : 0, rotate: on ? 0 : spot.tilt, scale: on ? 1.06 : 1 }
                  : { opacity: 0, y: -60, rotate: 0, scale: 0.9 }
              }
              transition={
                open !== null || !show
                  ? { type: "spring", stiffness: 260, damping: 24 }
                  : { type: "spring", stiffness: 140, damping: 16, delay: 0.15 + 0.12 * i }
              }
            >
              <div
                className={cn(
                  "relative rounded-2xl border bg-white px-4 py-4 transition-[box-shadow,border-color] duration-300 sm:px-5 sm:py-4",
                  !on && (need ? "border-[#d6e0fb]" : "border-[#e3d9fb]"),
                  on
                    ? need
                      ? "border-[#4169E1]/60 shadow-[0_28px_50px_-20px_rgb(65_105_225/0.55)]"
                      : "border-[#8057E8]/60 shadow-[0_28px_50px_-20px_rgb(128_87_232/0.55)]"
                    : "shadow-[0_14px_30px_-18px_rgb(23_37_84/0.4)]",
                )}
              >
                {/* Number badge */}
                <span
                  className={cn(
                    "absolute -right-2 -top-2 grid size-6 place-items-center rounded-full text-[11px] font-semibold text-white shadow-md",
                    need ? "bg-[#4169E1]" : "bg-[#8057E8]",
                  )}
                >
                  {i + 1}
                </span>

                <p className="flex items-center gap-1.5 text-[11.5px] italic text-[#78809a]">
                  <span className={cn("grid size-5 place-items-center rounded-md not-italic", need ? "bg-[#e8eefc] text-[#2a4fc4]" : "bg-[#efe9fd] text-[#5b34c7]")}>{w.icon}</span>
                  {w.app}
                </p>
                <p className="mt-1.5 text-[clamp(0.9rem,1.35vw,1.2rem)] font-semibold leading-tight tracking-[-0.01em] text-[#172033]">{w.status}</p>

                {/* Opens on hover: what they actually tried */}
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-1.5 pt-3">{w.body}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function Lines({ n }: { n: number }) {
  return (
    <div className="flex-1 space-y-1.5" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="block h-1.5 rounded-full bg-[#eef1f8]" style={{ width: `${92 - i * 18}%` }} />
      ))}
    </div>
  );
}
