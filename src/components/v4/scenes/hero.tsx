"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin, Search, Send, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { useJoin } from "@/components/join/join-provider";
import { cn, ease } from "@/lib/utils";
import { ARJUN, LAUNCH, NEHA } from "../data";
import { Face, Rating, Verified, Words } from "../ui";

type Mode = "need" | "offer";

/** The opening: the two-sided idea in one screen. The switch shows it from either side. */
export function Hero() {
  const [mode, setMode] = useState<Mode>("need");
  const { openJoin } = useJoin();
  const need = mode === "need";

  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden bg-[#fffaf3] pb-10 pt-28 sm:pt-32">
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-[#eadfce] bg-white/70 px-3.5 py-1.5 text-[13px] text-[#4a5370]"
        >
          <MapPin className="size-3.5 text-[#8057E8]" /> {LAUNCH.line}
        </motion.p>
        <h1 className="mt-5 font-serif text-[clamp(2.5rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.015em] text-[#172033]">
          <Words text="Find what you need." delay={0.1} />
          <span className="block">
            <Words text="Get found for what you offer." delay={0.4} />
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.9 }}
          className="mt-4 max-w-xl text-[clamp(0.98rem,1.5vw,1.2rem)] leading-relaxed text-[#4a5370]"
        >
          Nexora is one place to discover trusted businesses and services, and to offer your own. One account does both.
        </motion.p>

        {/* Which side are you on today? */}
        <div className="mt-6 inline-flex rounded-full border border-[#eadfce] bg-white p-1" role="group" aria-label="Choose a side">
          {(["need", "offer"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={cn("relative flex h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium transition-colors sm:px-5", mode === m ? "text-white" : "text-[#4a5370]")}
            >
              {mode === m && (
                <motion.span layoutId="hero-side" className={cn("absolute inset-0 rounded-full", m === "need" ? "bg-[#4169E1]" : "bg-[#8057E8]")} transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative flex items-center gap-1.5">
                {m === "need" ? <Search className="size-4" /> : <Sparkles className="size-4" />}
                {m === "need" ? "I need something" : "I offer something"}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => openJoin(need ? "discover" : "offer")} className="btn-primary group inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold">
            {need ? "Get early access as a buyer" : "List what you offer"}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <a href="#product" className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-[#172033] underline-offset-4 hover:underline">
            See how it works <ArrowDown className="size-4" />
          </a>
        </div>
      </div>

      <Meeting mode={mode} />
    </section>
  );
}

/** Someone looking and someone offering, with Nexora between them. */
function Meeting({ mode }: { mode: Mode }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto mt-8 grid w-full max-w-[1100px] flex-1 content-center items-center gap-3 px-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(9rem,0.7fr)_minmax(0,1fr)] md:gap-0">
      {/* Soft light behind the two sides */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[-10%] inset-y-[-30%]">
        <motion.div
          className="absolute left-[4%] top-[18%] size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(65_105_225/0.34),transparent)]"
          animate={{ opacity: mode === "need" ? 1 : 0.45 }}
          transition={{ duration: 0.8 }}
        />
        <div className="absolute left-1/2 top-[12%] size-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_170_80/0.34),transparent)]" />
        <motion.div
          className="absolute right-[4%] top-[18%] size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(128_87_232/0.34),transparent)]"
          animate={{ opacity: mode === "offer" ? 1 : 0.45 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <SideCard kind="need" on={mode === "need"} photo={ARJUN.photo} name={ARJUN.name} sub={ARJUN.role} label="Looking for" line="Food-grade boxes, 2,000 a month" />

      <div className="relative flex items-center justify-center md:h-full">
        <div aria-hidden className="absolute inset-x-0 top-1/2 hidden border-t-2 border-dashed border-[#8057E8]/35 md:block" />
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute top-1/2 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8057E8] shadow-[0_0_12px_4px_rgb(128_87_232/0.5)] md:block"
            animate={mode === "need" ? { left: ["0%", "100%"] } : { left: ["100%", "0%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <span className="relative grid size-16 place-items-center rounded-full border border-[#eadfce] bg-white shadow-lift">
          <LogoMark className="text-[#172033]" />
        </span>
      </div>

      <SideCard kind="offer" on={mode === "offer"} photo={NEHA.photo} name={NEHA.name} sub={NEHA.business} label="Offers" line="Food boxes, containers, paper bags">
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Verified />
          <Rating value="4.8" count={32} />
        </div>
      </SideCard>

      <motion.p
        key={mode}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.3 }}
        className="relative mx-auto inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-[12.5px] text-[#4a5370] shadow-card md:col-span-3 md:mt-6"
      >
        <Send className="size-3.5 text-[#8057E8]" />
        {mode === "need" ? "Arjun searches, compares and sends Neha an enquiry" : "Neha’s page shows up in Arjun’s search, and the enquiry comes to her"}
      </motion.p>
      <p className="relative text-center text-[11px] text-[#78809a] md:col-span-3">Sample profiles. People, ratings and reviews are illustrative.</p>
    </div>
  );
}

function SideCard({ kind, on, photo, name, sub, label, line, children }: { kind: Mode; on: boolean; photo: string; name: string; sub: string; label: string; line: string; children?: ReactNode }) {
  const need = kind === "need";
  return (
    <motion.div
      initial={{ opacity: 0, x: need ? -40 : 40 }}
      animate={{ opacity: 1, x: 0, scale: on ? 1.03 : 0.98 }}
      transition={{ duration: 0.7, ease }}
      className={cn("relative rounded-[24px] border bg-white p-5 text-left transition-shadow duration-500", on ? (need ? "border-[#4169E1]/40 shadow-lift" : "border-[#8057E8]/40 shadow-lift") : "border-[#eef1f8] shadow-card")}
    >
      <div className="flex items-center gap-3">
        <Face src={photo} size={48} />
        <span>
          <span className="block text-[15px] font-semibold text-[#172033]">{name}</span>
          <span className="block text-[12.5px] text-[#78809a]">{sub}</span>
        </span>
      </div>
      <p className="mt-4 text-[14px] text-[#78809a]">
        <span className={cn("font-semibold", need ? "text-[#4169E1]" : "text-[#8057E8]")}>{label}</span>
        <span className="mt-0.5 block text-[17px] font-semibold leading-snug text-[#172033]">{line}</span>
      </p>
      {children}
    </motion.div>
  );
}
