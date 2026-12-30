"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Search, Store } from "lucide-react";
import { useJoin } from "@/components/join/join-provider";
import { cn, ease } from "@/lib/utils";
import { ARJUN, NEHA } from "../data";
import { Face, Rating, Verified } from "../ui";

export type Mode = "need" | "offer";

/** Everyone on the map. Positions are percentages of the map. All of them are made up. */
const PEOPLE = {
  packworks: { name: "Kulkarni Packworks", x: 19, y: 22, photo: NEHA.photo },
  shree: { name: "Shree Corrugators", x: 81, y: 27, photo: undefined },
  saffron: { name: "Saffron Box", x: 20, y: 75, photo: ARJUN.photo },
  sunita: { name: "Sunita’s Kitchen", x: 79, y: 74, photo: "/people/sunita.jpg" },
  imran: { name: "Imran, technician", x: 52, y: 13, photo: "/people/imran.jpg" },
  bakery: { name: "A bakery in Aundh", x: 11, y: 49, photo: undefined },
  office: { name: "An office in Baner", x: 89, y: 51, photo: undefined },
  family: { name: "A family in Kothrud", x: 48, y: 86, photo: undefined },
};

type Id = keyof typeof PEOPLE;
type Match = { id: Id; note: string; rating?: string; reviews?: number; verified?: boolean };

const TOPICS: { need: string; offer: string; found: Match[]; asking: Match[] }[] = [
  {
    need: "Food boxes",
    offer: "I make food boxes",
    found: [
      { id: "packworks", note: "Food-grade boxes, containers, bags", rating: "4.8", reviews: 32, verified: true },
      { id: "shree", note: "Cartons for bulk orders", rating: "4.4", reviews: 18, verified: true },
    ],
    asking: [
      { id: "saffron", note: "“Need 2,000 food boxes a month”" },
      { id: "bakery", note: "“Cake boxes with our logo?”" },
    ],
  },
  {
    need: "A caterer",
    offer: "I cater events",
    found: [
      { id: "saffron", note: "Events up to 200 guests", rating: "4.6", reviews: 21, verified: true },
      { id: "sunita", note: "Home-style food and baking", rating: "4.9", reviews: 14, verified: true },
    ],
    asking: [
      { id: "office", note: "“Lunch for 40, this Friday?”" },
      { id: "family", note: "“Dinner for 25 on Sunday”" },
    ],
  },
  {
    need: "Oven repair",
    offer: "I repair ovens",
    found: [{ id: "imran", note: "Commercial kitchen equipment", rating: "4.7", reviews: 26, verified: true }],
    asking: [
      { id: "bakery", note: "“Our oven stopped heating”" },
      { id: "saffron", note: "“Can you service two ovens?”" },
    ],
  },
];

const YOU = { x: 50, y: 50 };

/** A gentle curve from you to someone on the map. */
function route(to: { x: number; y: number }) {
  const cx = (YOU.x + to.x) / 2 + (to.y - YOU.y) * 0.18;
  const cy = (YOU.y + to.y) / 2 - (to.x - YOU.x) * 0.18;
  return { cx, cy, d: `M${YOU.x} ${YOU.y} Q ${cx} ${cy} ${to.x} ${to.y}` };
}

/**
 * The two-sided idea as something to play with. Looking: your search reaches out and the matching
 * businesses light up. Offering: the same map, and the requests travel in to you.
 */
export function Neighbourhood({ mode }: { mode: Mode }) {
  const need = mode === "need";
  const { openJoin } = useJoin();
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [topic, setTopic] = useState(0);
  const [picked, setPicked] = useState<Id | null>(null);
  const [touched, setTouched] = useState(false);

  // Plays by itself until someone takes over.
  useEffect(() => {
    if (touched || reduce || !visible) return;
    const t = window.setTimeout(() => {
      setTopic((v) => (v + 1) % TOPICS.length);
      setPicked(null);
    }, 4200);
    return () => window.clearTimeout(t);
  }, [topic, touched, reduce, visible]);

  const current = TOPICS[topic];
  const matches = need ? current.found : current.asking;
  const active = matches.find((m) => m.id === picked) ?? matches[0];
  const colour = need ? "#4169E1" : "#8057E8";
  const scene = `${mode}-${topic}`;

  return (
    <motion.div
      ref={box}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease, delay: 0.5 }}
      className="w-full overflow-hidden rounded-[28px] border border-[#eadfce] bg-white text-left shadow-lift"
    >
      <div className="flex items-center gap-2 border-b border-[#f0e8da] px-3 py-3 sm:px-4">
        {need ? <Search className="size-4 shrink-0 text-[#4169E1]" /> : <Store className="size-4 shrink-0 text-[#8057E8]" />}
        <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none]" role="group" aria-label={need ? "Try a search" : "Try an offer"}>
          {TOPICS.map((t, i) => (
            <button
              key={t.need}
              type="button"
              aria-pressed={topic === i}
              onClick={() => {
                setTouched(true);
                setTopic(i);
                setPicked(null);
              }}
              className={cn(
                "h-8 shrink-0 whitespace-nowrap rounded-full px-3 text-[12.5px] font-medium transition-colors",
                topic === i ? (need ? "bg-[#e8eefc] text-[#2f4fb8]" : "bg-[#efe9fd] text-[#6a42d6]") : "text-[#78809a] hover:bg-[#f6f2ea]",
              )}
            >
              {need ? t.need : t.offer}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[clamp(290px,40svh,390px)] bg-[#fbf8f2]">
        {/* Streets and a river, only to set the place */}
        <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path d="M-2 62 C 20 54, 30 70, 52 66 S 82 40, 102 36" stroke="#dbe8f8" strokeWidth="18" vectorEffect="non-scaling-stroke" />
          {["M0 34 L100 20", "M0 88 L100 62", "M30 0 L40 100", "M68 0 L62 100", "M0 8 L46 46 L100 92", "M100 6 L60 40"].map((d) => (
            <path key={d} d={d} stroke="#efe8da" strokeWidth="6" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>

        {/* The routes to whoever matches */}
        <svg key={scene} aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          {matches.map((m, i) => (
            <motion.path
              key={m.id}
              d={route(PEOPLE[m.id]).d}
              stroke={colour}
              strokeWidth={m.id === active.id ? 3 : 2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: 0 }}
              animate={{ opacity: m.id === active.id ? 0.9 : 0.4 }}
              transition={{ duration: 0.5, delay: need ? 0.15 + i * 0.15 : 0.7 + i * 0.15 }}
            />
          ))}
        </svg>

        {/* Something travelling along each route: out from you when looking, in to you when offering */}
        {!reduce &&
          visible &&
          matches.map((m, i) => {
            const to = PEOPLE[m.id];
            const { cx, cy } = route(to);
            const at = [0, 0.25, 0.5, 0.75, 1].map((k) => ({
              left: `${(1 - k) ** 2 * YOU.x + 2 * (1 - k) * k * cx + k ** 2 * to.x}%`,
              top: `${(1 - k) ** 2 * YOU.y + 2 * (1 - k) * k * cy + k ** 2 * to.y}%`,
            }));
            if (!need) at.reverse();
            return (
              <motion.span
                key={`${scene}-${m.id}`}
                aria-hidden
                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: colour, boxShadow: `0 0 12px 5px ${colour}66` }}
                initial={{ ...at[0], opacity: 0 }}
                animate={{ left: at.map((p) => p.left), top: at.map((p) => p.top), opacity: [0, 1, 1, 1, 0] }}
                transition={{ duration: 1.6, ease: "linear", delay: i * 0.35, repeat: Infinity, repeatDelay: 0.5 }}
              />
            );
          })}

        {/* You, in the middle */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {!reduce && (
            <motion.span
              key={scene}
              aria-hidden
              className="absolute inset-0 rounded-full border-2"
              style={{ borderColor: colour }}
              initial={{ scale: need ? 1 : 3.4, opacity: need ? 0.7 : 0 }}
              animate={{ scale: need ? 3.4 : 1, opacity: need ? 0 : 0.7 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <span
            className="relative grid size-14 place-items-center rounded-full text-[13px] font-semibold text-white shadow-lift ring-4 ring-white transition-colors duration-500"
            style={{ background: colour }}
          >
            You
          </span>
        </div>

        {(Object.keys(PEOPLE) as Id[]).map((id) => {
          const p = PEOPLE[id];
          const match = matches.find((m) => m.id === id);
          const on = id === active.id;
          return (
            <div key={id} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <motion.button
                type="button"
                disabled={!match}
                aria-label={p.name}
                aria-pressed={on}
                onClick={() => {
                  setTouched(true);
                  setPicked(id);
                }}
                className={cn("absolute grid size-11 place-items-center rounded-full disabled:!cursor-default", on && "z-10")}
                style={{ x: "-50%", y: "-50%" }}
                animate={{ scale: match ? (on ? 1.12 : 1) : 0.62, opacity: match ? 1 : 0.45 }}
                transition={{ type: "spring", stiffness: 300, damping: 22, delay: match && need ? 0.5 : 0 }}
              >
                <span className="grid size-10 place-items-center overflow-hidden rounded-full bg-white shadow-card ring-2 transition-shadow" style={{ "--tw-ring-color": match ? colour : "#ffffff" } as React.CSSProperties}>
                  {p.photo ? <Face src={p.photo} size={40} /> : <Store className="size-4 text-[#78809a]" />}
                </span>
              </motion.button>
              {match && (
                // The label slides along its own width, so it never leaves the map.
                <span
                  className={cn(
                    "pointer-events-none absolute top-6 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-card",
                    on ? "z-10 bg-[#172033] text-white" : "bg-white text-[#172033]",
                  )}
                  style={{ transform: `translateX(-${p.x}%)` }}
                >
                  {p.name}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* The one you picked, and what you can do about it */}
      <div className="min-h-[92px] border-t border-[#f0e8da] px-4 py-3 sm:px-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${scene}-${active.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className="flex items-center gap-3"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em]" style={{ color: colour }}>
                {need ? `${matches.length} nearby ${matches.length === 1 ? "match" : "matches"}` : `${matches.length} people are asking`}
              </p>
              <p className="truncate text-[14.5px] font-semibold text-[#172033]">{PEOPLE[active.id].name}</p>
              <p className="truncate text-[12.5px] text-[#4a5370]">{active.note}</p>
              {active.rating && (
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  {active.verified && <Verified />}
                  <Rating value={active.rating} count={active.reviews} />
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => openJoin(need ? "discover" : "offer")}
              className="group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#172033] px-4 text-[13px] font-semibold text-white"
            >
              {need ? "Enquire" : "Reply"}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
