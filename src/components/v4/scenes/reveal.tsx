"use client";

import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { useJoin } from "@/components/join/join-provider";
import { ease } from "@/lib/utils";
import { Words } from "../ui";

export function Reveal() {
  const { openJoin } = useJoin();
  return (
    <section id="join" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#172554] py-20 text-white sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_40rem_at_20%_110%,rgb(65_105_225/0.55),transparent_70%),radial-gradient(50rem_36rem_at_90%_-10%,rgb(128_87_232/0.55),transparent_70%)]" />
      <div className="relative mx-auto w-full max-w-[1100px] px-5 text-center sm:px-8">
        <h2 className="text-[clamp(1.6rem,5.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          <Words inView text="Everyone has something to offer." />{" "}
          <span className="text-white/60">
            <Words inView delay={0.3} text="Everyone needs something." />
          </span>
        </h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease, delay: 0.5 }}
          className="mt-10 flex flex-col items-center sm:mt-16"
        >
          <LogoMark className="h-10 w-14 text-white sm:h-12 sm:w-[4.2rem]" />
          <p className="mt-5 bg-gradient-to-r from-[#a9bcff] via-white to-[#cdb8ff] bg-clip-text text-[clamp(2.6rem,10vw,7.5rem)] font-semibold leading-none tracking-[0.18em] text-transparent">
            NEXORA
          </p>
          <p className="mt-4 font-mono text-[13px] uppercase tracking-[0.4em] text-white/70">Discover. Connect. Grow.</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.9 }}
          className="mx-auto mt-6 max-w-xl sm:mt-10 text-[clamp(0.95rem,1.5vw,1.25rem)] leading-relaxed text-white/75"
        >
          A platform connecting people, businesses, services and opportunities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 1.1 }}
          className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-10"
        >
          <button
            type="button"
            onClick={() => openJoin("discover")}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-[#172554] shadow-[0_14px_40px_-14px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-0.5"
          >
            Explore Nexora <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={() => openJoin("offer")}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Sparkles className="size-4" /> Showcase what you offer
          </button>
        </motion.div>
        <p className="mt-5 text-[13px] text-white/50">Nexora is in early access. Join now and we&apos;ll let you know when it opens.</p>
      </div>
    </section>
  );
}
