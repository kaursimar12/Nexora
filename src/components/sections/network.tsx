"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Accent, SectionIntro } from "@/components/ui/section-intro";
import { useJoin } from "@/components/join/join-provider";
import { people, type PersonId } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

type NodeId = PersonId | "you";
type GraphNode = { id: NodeId; x: number; y: number; gen: number; size?: number };

// The network grows outward from Arjun and Priya's first connection.
const nodes: GraphNode[] = [
  { id: "arjun", x: 42, y: 46, gen: 0, size: 60 },
  { id: "priya", x: 60, y: 56, gen: 0, size: 60 },
  { id: "vikram", x: 84, y: 38, gen: 1 },
  { id: "neha", x: 26, y: 24, gen: 1 },
  { id: "kavya", x: 56, y: 18, gen: 1 },
  { id: "ananya", x: 74, y: 80, gen: 1 },
  { id: "harpreet", x: 10, y: 44, gen: 2 },
  { id: "sneha", x: 22, y: 68, gen: 2 },
  { id: "zoya", x: 40, y: 8, gen: 2 },
  { id: "meera", x: 80, y: 12, gen: 2 },
  { id: "sunita", x: 92, y: 64, gen: 2 },
  { id: "nikhil", x: 8, y: 84, gen: 3 },
  { id: "suresh", x: 46, y: 84, gen: 3 },
  { id: "raj", x: 34, y: 94, gen: 3 },
  { id: "isha", x: 60, y: 95, gen: 3 },
  { id: "you", x: 94, y: 88, gen: 4 },
];

const edges: Array<[NodeId, NodeId]> = [
  ["arjun", "priya"],
  ["priya", "vikram"],
  ["arjun", "neha"],
  ["arjun", "kavya"],
  ["priya", "ananya"],
  ["neha", "harpreet"],
  ["neha", "sneha"],
  ["neha", "zoya"],
  ["kavya", "meera"],
  ["vikram", "meera"],
  ["ananya", "sunita"],
  ["harpreet", "nikhil"],
  ["sneha", "suresh"],
  ["suresh", "raj"],
  ["suresh", "ananya"],
  ["ananya", "isha"],
  ["you", "ananya"],
  ["you", "sunita"],
];

const stories: Array<{ label: string; detail: string; edge: [NodeId, NodeId] }> = [
  { label: "A business finds a freelancer", detail: "It starts here: Arjun's café hires Priya.", edge: ["arjun", "priya"] },
  { label: "A professional finds a collaborator", detail: "Priya brings in Vikram for the café's branding.", edge: ["priya", "vikram"] },
  { label: "A customer discovers a provider", detail: "Neha books Arjun's catering for a product launch.", edge: ["arjun", "neha"] },
  { label: "A person finds what they need", detail: "At that launch, Neha introduces Nikhil to Harpreet.", edge: ["harpreet", "nikhil"] },
  { label: "A provider discovers a requirement", detail: "Suresh spots Rajesh's request for an AC repair.", edge: ["suresh", "raj"] },
];

const MAX_GEN = 4;
const byId = new Map(nodes.map((n) => [n.id, n]));
const sameEdge = (a: [NodeId, NodeId], b: [NodeId, NodeId]) =>
  (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]);

export function Network() {
  const { openJoin } = useJoin();
  const graphRef = useRef<HTMLDivElement>(null);
  const inView = useInView(graphRef, { amount: 0.35, once: true });
  const reduce = useReducedMotion();
  const [grownGen, setGen] = useState(-1);
  const [story, setStory] = useState(0);
  const [pinned, setPinned] = useState(false);
  const size = useElementSize(graphRef);

  // Grow the network one generation at a time.
  useEffect(() => {
    if (!inView || reduce) return;
    let g = -1;
    const id = window.setInterval(() => {
      g += 1;
      setGen(g);
      if (g >= MAX_GEN) window.clearInterval(id);
    }, 650);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  // With reduced motion, show the whole network at once.
  const gen = reduce && inView ? MAX_GEN : grownGen;
  const grown = gen >= MAX_GEN;

  // Then cycle through the stories.
  useEffect(() => {
    if (!grown || pinned || reduce) return;
    const id = window.setInterval(() => setStory((s) => (s + 1) % stories.length), 3600);
    return () => window.clearInterval(id);
  }, [grown, pinned, reduce]);

  const activeEdge = grown ? stories[story].edge : null;
  const isLit = (id: NodeId) => !!activeEdge && activeEdge.includes(id);

  return (
    <section id="network" data-chapter="The network" aria-labelledby="network-title" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <div>
          <SectionIntro
            size="md"
            index="08"
            label="The network grows"
            title={
              <span id="network-title">
                One connection leads to <Accent className="text-accent">another.</Accent>
              </span>
            }
            text="Every person brings something new. Every connection opens another possibility. Watch what grows from Arjun and Priya."
          />
          <ul className="mt-10 space-y-1" aria-label="Example connections">
            {stories.map((s, i) => {
              const active = grown && i === story;
              return (
                <li key={s.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setStory(i);
                      setPinned(true);
                    }}
                    onFocus={() => setPinned(true)}
                    aria-pressed={active}
                    className={cn(
                      "w-full rounded-2xl px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                      active ? "bg-canvas" : "hover:bg-canvas/60",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className={cn("size-1.5 shrink-0 rounded-full transition-colors", active ? "bg-accent" : "bg-ink/20")} />
                      <span className={cn("text-[15px] font-medium transition-colors", active ? "text-ink" : "text-ink-2")}>{s.label}</span>
                    </span>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.span
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease }}
                          className="block overflow-hidden pl-[18px] text-sm text-ink-3"
                        >
                          <span className="block pt-1">{s.detail}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div ref={graphRef} className="relative aspect-[4/5] w-full sm:aspect-[5/4]" role="img" aria-label="An illustrative network of people connected to one another">
          <div aria-hidden className="absolute inset-0 rounded-[2rem] bg-dots [mask-image:radial-gradient(closest-side,black,transparent)]" />

          {size.width > 0 && (
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden>
              {edges.map(([a, b]) => {
                const na = byId.get(a)!;
                const nb = byId.get(b)!;
                if (Math.max(na.gen, nb.gen) > gen) return null;
                const lit = !!activeEdge && sameEdge(activeEdge, [a, b]);
                const x1 = (na.x / 100) * size.width;
                const y1 = (na.y / 100) * size.height;
                const x2 = (nb.x / 100) * size.width;
                const y2 = (nb.y / 100) * size.height;
                const dashed = a === "you" || b === "you";
                return (
                  <motion.line
                    key={`${a}-${b}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={lit ? "var(--color-accent)" : "var(--color-ink)"}
                    strokeOpacity={lit ? 1 : dashed ? 0.25 : 0.14}
                    strokeWidth={lit ? 2 : 1}
                    initial={dashed ? { opacity: 0 } : { pathLength: 0 }}
                    animate={dashed ? { opacity: 1 } : { pathLength: 1 }}
                    transition={{ duration: 0.9, ease }}
                    style={dashed ? { strokeDasharray: "3 5" } : undefined}
                  />
                );
              })}
            </svg>
          )}

          {nodes.map((n) => {
            if (n.gen > gen) return null;
            const lit = isLit(n.id);
            return (
              <div key={n.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: lit ? 1.12 : 1 }}
                  transition={{ duration: 0.6, ease }}
                  className="relative flex flex-col items-center"
                >
                  {n.id === "you" ? (
                    <button
                      type="button"
                      onClick={() => openJoin("both")}
                      className="group grid size-12 place-items-center rounded-full border-2 border-dashed border-accent bg-paper text-accent transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:size-14"
                      aria-label="Add yourself to the network: join early access"
                    >
                      <Plus className="size-5" />
                    </button>
                  ) : (
                    <span className={cn("rounded-full transition-shadow duration-500", lit ? "shadow-[0_0_0_3px_var(--color-accent),0_12px_30px_-8px_rgb(228_87_46/0.6)]" : "shadow-card")}>
                      <Avatar person={people[n.id]} size={n.size ?? 44} className="max-sm:size-9!" />
                    </span>
                  )}
                  <AnimatePresence>
                    {(lit || n.id === "you") && (
                      <motion.span
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.3 }}
                        className={cn(
                          "absolute top-full z-10 mt-2 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium shadow-card",
                          n.x > 80 ? "right-0" : n.x < 20 ? "left-0" : "",
                          n.id === "you" ? "bg-accent text-white" : "border border-line bg-paper text-ink",
                        )}
                      >
                        {n.id === "you" ? "You?" : `${people[n.id].name.split(" ")[0]} · ${people[n.id].role}`}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function useElementSize(ref: React.RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}
