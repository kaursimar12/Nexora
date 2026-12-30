"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, MapPin, Search, Store } from "lucide-react";
import { useJoin } from "@/components/join/join-provider";
import { cn, ease } from "@/lib/utils";
import { LAUNCH } from "../data";
import { Thread } from "../thread";
import { Words } from "../ui";
import { Neighbourhood, type Mode } from "./neighbourhood";

/** The opening: the two-sided idea in one screen. The switch shows it from either side. */
export function Hero() {
  const [mode, setMode] = useState<Mode>("need");
  const { openJoin } = useJoin();
  const need = mode === "need";

  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-[#fffaf3] pb-12 pt-24 sm:pt-28">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-[minmax(0,1fr)] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-[#eadfce] bg-white/70 px-3.5 py-1.5 text-[13px] text-[#4a5370]"
        >
          <MapPin className="size-3.5 text-[#8057E8]" /> {LAUNCH.line}
        </motion.p>
        <h1 className="mt-5 font-semibold tracking-[-0.03em] text-[clamp(1.8rem,4.3vw,3.9rem)] leading-[0.98] text-[#172033]">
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
              className={cn("relative flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13px] font-medium transition-colors sm:px-5 sm:text-[13.5px]", mode === m ? "text-white" : "text-[#4a5370]")}
            >
              {mode === m && (
                <motion.span layoutId="hero-side" className={cn("absolute inset-0 rounded-full", m === "need" ? "bg-[#4169E1]" : "bg-[#8057E8]")} transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative flex items-center gap-1.5">
                {m === "need" ? <Search className="size-4" /> : <Store className="size-4" />}
                {m === "need" ? "I need something" : "I offer something"}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <button type="button" onClick={() => openJoin(need ? "discover" : "offer")} className="btn-primary group inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold">
            {need ? "Get early access as a buyer" : "List what you offer"}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <a href="#product" className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-[#172033] underline-offset-4 hover:underline">
            See how it works <ArrowDown className="size-4" />
          </a>
        </div>
      </div>

        <div className="relative mx-auto w-full max-w-[640px]">
          {/* Soft light behind the map, leaning to whichever side is chosen */}
          <div aria-hidden className="pointer-events-none absolute -inset-16 -z-10">
            <motion.div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(65_105_225/0.28),transparent)]" animate={{ opacity: need ? 1 : 0 }} transition={{ duration: 0.8 }} />
            <motion.div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(128_87_232/0.3),transparent)]" animate={{ opacity: need ? 0 : 1 }} transition={{ duration: 0.8 }} />
          </div>
          <Neighbourhood mode={mode} />
          <p className="mx-auto mt-2 w-fit rounded-full bg-[#fffaf3] px-3 py-0.5 text-center text-[11px] text-[#78809a]">An illustration: the map, people, ratings and requests are made up.</p>
        </div>
      </div>

      <Thread
        delay={1}
        phone={{ paths: ["M100 95 C 60 96, 50 97, 50 100", "M100 97 C 60 98, 50 99, 50 100"] }}
        strands={[
          { d: "M70 70 C 70 88, 50 76, 50 100", color: "need", dim: !need },
          { d: "M82 70 C 82 92, 50 76, 50 100", color: "offer", dim: need },
        ]}
      />
    </section>
  );
}
