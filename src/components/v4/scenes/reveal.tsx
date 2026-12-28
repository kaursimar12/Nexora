"use client";

import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { useJoin } from "@/components/join/join-provider";
import { LAUNCH } from "../data";
import { Face, Rise, Words } from "../ui";

const REASONS = [
  { title: "Be found first", text: "Early profiles are the ones buyers see when search opens." },
  { title: "Shape what gets built", text: "Tell us what you struggle to find, and what you want to be found for." },
  { title: "Hear before anyone", text: "We’ll write to you when Nexora opens in your area." },
];

const FACES = [
  { src: "/people/arjun.jpg", pos: "left-[6%] top-[18%]", size: 64 },
  { src: "/people/priya.jpg", pos: "right-[7%] top-[14%]", size: 72 },
  { src: "/people/sunita.jpg", pos: "left-[13%] bottom-[30%]", size: 48 },
  { src: "/people/imran.jpg", pos: "right-[13%] bottom-[34%]", size: 56 },
];

export function Reveal() {
  const { openJoin } = useJoin();
  return (
    <section id="join" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#172554] py-24 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_40rem_at_10%_110%,rgb(65_105_225/0.65),transparent_70%),radial-gradient(50rem_36rem_at_92%_-10%,rgb(128_87_232/0.65),transparent_70%),radial-gradient(34rem_22rem_at_50%_55%,rgb(255_160_90/0.22),transparent_70%)]" />
      {FACES.map((f, i) => (
        <motion.span key={f.src} aria-hidden className={`absolute hidden lg:block ${f.pos}`} animate={{ y: [0, -10, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}>
          <Face src={f.src} size={f.size} ring="ring-4 ring-white/15" />
        </motion.span>
      ))}

      <div className="relative mx-auto w-full max-w-[1000px] px-5 text-center sm:px-8">
        <LogoMark className="mx-auto h-9 w-12 text-white" />
        <h2 className="mt-6 font-serif text-[clamp(2.4rem,6vw,5rem)] leading-[1] tracking-[-0.015em]">
          <Words inView text="Everyone has something to offer." /> <Words inView delay={0.3} text="Help them be found." />
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[clamp(0.98rem,1.4vw,1.15rem)] leading-relaxed text-white/75">
          We are building the place where a good business is found for its work, not for its advertising budget. {LAUNCH.line}.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => openJoin("both")}
            className="group inline-flex h-14 items-center gap-2 rounded-full bg-white px-9 text-[17px] font-semibold text-[#172554] shadow-[0_0_0_8px_rgb(255_255_255/0.12),0_24px_60px_-18px_rgb(0_0_0/0.7)] transition-transform hover:-translate-y-0.5"
          >
            Join early access <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button type="button" onClick={() => openJoin("offer")} className="inline-flex h-14 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 text-[15px] font-semibold hover:bg-white/10">
            <Sparkles className="size-4" /> List your business
          </button>
        </div>

        <ul className="mt-12 grid gap-3 text-left sm:grid-cols-3">
          {REASONS.map((r, i) => (
            <li key={r.title}>
              <Rise delay={i * 0.12} className="h-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <p className="text-[15px] font-semibold">{r.title}</p>
                <p className="mt-1 text-[13.5px] leading-snug text-white/70">{r.text}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
