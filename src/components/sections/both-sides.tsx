"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Calculator, Camera, Check, Coffee, Code, GraduationCap, Search, Sparkles, Store, UtensilsCrossed, Users, Warehouse } from "lucide-react";
import Image from "next/image";
import { Accent, SectionIntro } from "@/components/ui/section-intro";
import { people } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

type Mode = "discover" | "offer";

const lists: Record<Mode, { heading: string; items: Array<{ icon: typeof Search; text: string; sub: string; done?: boolean }> }> = {
  discover: {
    heading: "Arjun is looking for",
    items: [
      { icon: Code, text: "A web developer", sub: "Found Priya", done: true },
      { icon: Camera, text: "A food photographer", sub: "Photos for the new menu" },
      { icon: Users, text: "A weekend barista", sub: "Part-time, from next month" },
      { icon: Calculator, text: "A bookkeeper", sub: "Quarterly accounts" },
    ],
  },
  offer: {
    heading: "Arjun offers",
    items: [
      { icon: Coffee, text: "Specialty coffee", sub: "Roasted in small batches" },
      { icon: UtensilsCrossed, text: "Office catering", sub: "Breakfasts and meetings" },
      { icon: Warehouse, text: "Event space", sub: "Evenings, up to 40 guests" },
      { icon: GraduationCap, text: "Barista workshops", sub: "Weekend classes" },
    ],
  },
};

const seeking = ["Services", "Products", "Skills", "Opportunities"];
const showing = ["Services", "Products", "Experience", "Expertise"];

export function BothSides() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("discover");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched || reduce) return;
    const id = window.setInterval(() => setMode((m) => (m === "discover" ? "offer" : "discover")), 4200);
    return () => window.clearInterval(id);
  }, [inView, touched, reduce]);

  const choose = (m: Mode) => {
    setMode(m);
    setTouched(true);
  };

  return (
    <section id="both-sides" data-chapter="Both sides" aria-labelledby="both-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionIntro
          align="center"
          index="07"
          label="Both sides"
          title={
            <span id="both-title">
              Find what you need. <Accent className="text-accent">Offer</Accent> what you do.
            </span>
          }
          text="Arjun came looking for a web developer. He also has plenty to offer. On Nexora, one profile does both."
        />

        <div ref={ref} className="mt-16 grid items-center gap-6 lg:mt-20 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
          <SideList mode="discover" active={mode === "discover"} />

          {/* Arjun, in the middle, playing both roles */}
          <div className="relative order-first flex flex-col items-center lg:order-none lg:px-10">
            <Connector side="left" active={mode === "discover"} />
            <Connector side="right" active={mode === "offer"} />
            <div className="relative z-10 w-[260px] rounded-[1.75rem] border border-line bg-paper p-5 text-center shadow-lift">
              <div className="relative mx-auto size-24 overflow-hidden rounded-full ring-4 ring-canvas">
                <Image src={people.arjun.photo} alt={people.arjun.name} width={192} height={192} className="h-full w-full object-cover" />
              </div>
              <p className="mt-4 text-lg font-medium tracking-tight">{people.arjun.name}</p>
              <p className="text-sm text-ink-2">
                {people.arjun.role} · {people.arjun.location}
              </p>

              <div role="tablist" aria-label="Arjun's role" className="relative mt-5 grid grid-cols-2 rounded-full border border-line bg-canvas p-1 text-[13px]">
                {(["discover", "offer"] as const).map((m) => (
                  <button
                    key={m}
                    role="tab"
                    type="button"
                    aria-selected={mode === m}
                    aria-controls={`omar-${m}`}
                    onClick={() => choose(m)}
                    className={cn(
                      "relative z-10 rounded-full py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                      mode === m ? "text-paper" : "text-ink-2 hover:text-ink",
                    )}
                  >
                    {mode === m && (
                      <motion.span layoutId="omar-mode" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                    )}
                    {m === "discover" ? "Discovering" : "Offering"}
                  </button>
                ))}
              </div>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink-3">
                <Sparkles className="size-3.5 text-accent" aria-hidden />
                One profile, both roles
              </p>
            </div>
          </div>

          <SideList mode="offer" active={mode === "offer"} />
        </div>

        {/* The wider picture */}
        <div className="mt-20 grid gap-4 md:grid-cols-2">
          {[
            { title: "People searching for", items: seeking, icon: Search },
            { title: "People showcasing", items: showing, icon: Store },
          ].map((col, ci) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease, delay: ci * 0.1 }}
              className="flex flex-col gap-4 rounded-3xl border border-line p-6 lg:flex-row lg:items-center lg:justify-between"
            >
              <p className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[15px] font-medium">
                <col.icon className="size-4 text-accent" aria-hidden />
                {col.title}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {col.items.map((t) => (
                  <li key={t} className="rounded-full bg-paper px-3 py-1 text-[13px] text-ink-2 shadow-card">
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SideList({ mode, active }: { mode: Mode; active: boolean }) {
  const list = lists[mode];
  return (
    <div
      id={`omar-${mode}`}
      role="tabpanel"
      aria-label={list.heading}
      className={cn(
        "rounded-[1.75rem] border p-5 transition-[opacity,border-color,background-color,box-shadow] duration-500 sm:p-6",
        active ? "border-line bg-paper opacity-100 shadow-card" : "border-transparent opacity-40",
        !active && "hidden lg:block",
      )}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">{list.heading}</p>
      <ul className="mt-4 space-y-2">
        {list.items.map(({ icon: Icon, text, sub, done }, i) => (
            <li key={text} className="flex items-center gap-3 rounded-2xl p-2">
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-500",
                  active ? "bg-accent-soft text-accent-strong" : "bg-canvas text-ink-3",
                )}
                style={{ transitionDelay: active ? `${i * 70}ms` : "0ms" }}
              >
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-medium leading-tight">{text}</span>
                <span className={cn("flex items-center gap-1 text-[13px]", done ? "font-medium text-emerald-700" : "text-ink-3")}>
                  {done && <Check className="size-3.5" strokeWidth={2.5} aria-hidden />}
                  {sub}
                </span>
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
}

function Connector({ side, active }: { side: "left" | "right"; active: boolean }) {
  return (
    <div
      aria-hidden
      className={cn("absolute top-1/2 hidden h-px w-10 lg:block", side === "left" ? "left-0" : "right-0")}
    >
      <div className="absolute inset-0 bg-line" />
      <motion.div
        className={cn("absolute inset-0 bg-accent", side === "left" ? "origin-right" : "origin-left")}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.6, ease }}
      />
    </div>
  );
}
