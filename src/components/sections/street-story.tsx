"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { Mark } from "@/components/story/entity";
import { entities, type EntityId } from "@/lib/story";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn, ease } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Story                                                               */
/* ------------------------------------------------------------------ */

const beats = [
  {
    label: "A neighbourhood",
    title: "This is a neighbourhood like any other in India.",
    text: "A sweet shop, a school, a photo studio, an events company, a caterer and a few homes, all within a few minutes of each other.",
  },
  {
    label: "Offers",
    title: "Many of them have something to offer.",
    text: "A photo studio, a flat to let, a catering kitchen, and a school whose classrooms sit empty after 4 pm.",
  },
  {
    label: "Needs",
    title: "Others are looking for exactly that.",
    text: "Mehta Sweets needs a photographer. The Iyer family needs a flat. Utsav Events needs a caterer. Ananya needs a room to teach in.",
  },
  {
    label: "Disconnected",
    title: "But they never find each other.",
    text: "Needs get lost in WhatsApp groups and word of mouth. Offers wait for customers who never hear about them.",
  },
  {
    label: "Nexora",
    title: "Nexora connects them.",
    text: "Everyone posts what they need and lists what they offer. Nexora matches them, and they connect directly.",
  },
  {
    label: "Growth",
    title: "And the whole neighbourhood does more.",
    text: "A catalogue gets shot, a flat gets rented, a wedding gets catered, a class finds a room. Now picture every neighbourhood in India.",
  },
];
type Beat = 0 | 1 | 2 | 3 | 4 | 5;

/* ------------------------------------------------------------------ */
/* Isometric model (design space 1000 × 740)                           */
/* ------------------------------------------------------------------ */

const W = 1000;
const H = 740;
const U = 38; // one grid unit in pixels
const OX = 500;
const OY = 170;
const T = 4; // tile size
const R = 1.2; // road width
const P = T + R; // tile pitch
const L = 3 * T + 2 * R; // model size
const C = Math.cos(Math.PI / 6);

type Pt = [number, number, number];
const iso = (gx: number, gy: number, gz = 0): [number, number] => [
  OX + (gx - gy) * C * U,
  OY + (gx + gy) * 0.5 * U - gz * U,
];
const poly = (pts: Pt[]) =>
  pts
    .map(([x, y, z]) =>
      iso(x, y, z)
        .map((n) => n.toFixed(1))
        .join(","),
    )
    .join(" ");

type Kind =
  | "apartment"
  | "office"
  | "school"
  | "shop"
  | "kitchen"
  | "studio"
  | "house"
  | "home";
type Spot = {
  entity: EntityId;
  side: "need" | "offer";
  i: number;
  j: number;
  h: number;
  kind: Kind;
  text: string;
  idle: string;
  outcome: string;
  match: number;
};

/** Eight places around a central square; tallest at the back. */
const spots: Spot[] = [
  {
    entity: "iyer",
    side: "need",
    i: 0,
    j: 0,
    h: 4.6,
    kind: "apartment",
    text: "2BHK to rent near a school",
    idle: "Scrolling property groups",
    outcome: "Moved in",
    match: 7,
  },
  {
    entity: "utsav",
    side: "need",
    i: 1,
    j: 0,
    h: 3.6,
    kind: "office",
    text: "Caterer for a 300-guest wedding",
    idle: "Posted in five groups",
    outcome: "Wedding catered",
    match: 3,
  },
  {
    entity: "school",
    side: "offer",
    i: 0,
    j: 1,
    h: 2.8,
    kind: "school",
    text: "Classrooms free after 4 pm",
    idle: "Rooms empty every evening",
    outcome: "Evening batches",
    match: 6,
  },
  {
    entity: "annapurna",
    side: "offer",
    i: 2,
    j: 0,
    h: 2.2,
    kind: "kitchen",
    text: "Catering for up to 500 guests",
    idle: "Only word-of-mouth orders",
    outcome: "Big booking",
    match: 1,
  },
  {
    entity: "mehta",
    side: "need",
    i: 0,
    j: 2,
    h: 2.4,
    kind: "shop",
    text: "Photographer for Diwali catalogue",
    idle: "Asked around, no luck",
    outcome: "Catalogue shot",
    match: 5,
  },
  {
    entity: "harpreet",
    side: "offer",
    i: 2,
    j: 1,
    h: 2.0,
    kind: "studio",
    text: "Product & event photography",
    idle: "Waiting for referrals",
    outcome: "New client",
    match: 4,
  },
  {
    entity: "ananya",
    side: "need",
    i: 1,
    j: 2,
    h: 1.9,
    kind: "home",
    text: "Room for evening maths batches",
    idle: "Teaching in her living room",
    outcome: "Class has a room",
    match: 2,
  },
  {
    entity: "patel",
    side: "offer",
    i: 2,
    j: 2,
    h: 1.6,
    kind: "house",
    text: "2BHK flat for rent",
    idle: "Empty for two months",
    outcome: "New tenants",
    match: 0,
  },
];

const foot = (s: Spot) => ({
  x0: s.i * P + 0.4,
  x1: s.i * P + 3.6,
  y0: s.j * P + 0.4,
  y1: s.j * P + 3.6,
});
const roof = (s: Spot) => iso(s.i * P + 2, s.j * P + 2, s.h);
const HUB = iso(L / 2, L / 2, 3.4);
const PLAZA = iso(L / 2, L / 2, 0);

const shades = {
  neutral: {
    top: "#fbfaf7",
    left: "#ece8e1",
    right: "#dcd7ce",
    winL: "#d9d4ca",
    winR: "#ccc6bb",
  },
  need: {
    top: "#f1f4fd",
    left: "#dfe5f8",
    right: "#c9d3f1",
    winL: "#c6d0ef",
    winR: "#b5c1e8",
  },
  offer: {
    top: "#fdf3ee",
    left: "#f7e1d6",
    right: "#eecbba",
    winL: "#efd0c0",
    winR: "#e5bea9",
  },
};
const LIT = { winL: "#f6d8a6", winR: "#eec98c" };

const trees: Array<[number, number]> = [
  [4.6, 0.5],
  [4.6, 3.4],
  [9.8, 0.6],
  [0.5, 4.6],
  [3.5, 4.6],
  [14.0, 4.7],
  [4.7, 9.9],
  [9.8, 14.0],
  [14.0, 9.8],
  [0.6, 9.8],
];

/* ------------------------------------------------------------------ */

export function StreetStory() {
  const ref = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const shown = useInView(sceneRef, { once: true, amount: 0.25 });
  const [beat, setBeat] = useState<Beat>(0);
  useStoryLock(ref, setBeat);

  return (
    <section
      ref={ref}
      id="story"
      aria-labelledby="story-title"
      className="relative h-svh"
    >
      <div className="h-full overflow-hidden">
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] gap-2 px-5 pb-4 pt-20 sm:px-8 lg:px-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:grid-rows-1 lg:items-center lg:gap-8 lg:pb-2 lg:pt-20">
          {/* Caption */}
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
              <span className="text-accent">02</span>
              <span className="h-px w-6 bg-line" aria-hidden />
              How it works
            </p>
            <h2 id="story-title" className="sr-only">
              How Nexora works, told through one neighbourhood
            </h2>
            <div
              className="mt-4 min-h-[8.5rem] sm:min-h-[7rem] lg:min-h-[14rem]"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={beat}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{
                    opacity: 0,
                    y: -10,
                    filter: "blur(4px)",
                    transition: { duration: 0.3, ease },
                  }}
                  transition={{ duration: 0.7, ease }}
                >
                  <p className="text-[clamp(1.6rem,3vw,2.75rem)] font-medium leading-[1.06] tracking-[-0.035em] text-balance">
                    {beats[beat].title}
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-2 md:text-[17px] lg:mx-0">
                    {beats[beat].text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <Steps beat={beat} />
          </div>

          {/* Model */}
          <Fit>
            <div
              ref={sceneRef}
              className="relative"
              style={{ width: W, height: H }}
            >
              <Model beat={beat} shown={shown} />
              <Tags beat={beat} shown={shown} />
            </div>
          </Fit>

          <MobileList beat={beat} />
        </div>
      </div>
    </section>
  );
}

/**
 * The page never scrolls itself. When the story reaches the top of the screen
 * on the way down, the page holds still and each scroll gesture (wheel flick,
 * trackpad swipe or touch swipe) plays the next step in place; the rest of that
 * gesture's momentum is absorbed. Once the last step has played, the page is
 * released and scrolls on normally. Scrolling up is never held.
 * The story only moves forward, and starts over only on a page reload.
 */
function useStoryLock(
  ref: RefObject<HTMLElement | null>,
  setBeat: (b: Beat) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let beat = 0;
    let busyUntil = 0; // the current step is still playing
    let lastWheel = 0;
    let lastInput = 0;
    let consumed = false; // this gesture already did its job
    let lastSize = 0;
    let steppedAt = 0;

    const finished = () => beat >= 5 && performance.now() >= busyUntil;
    const top = () => el.getBoundingClientRect().top;
    /** Should a downward scroll of `delta` px be held here? */
    const holds = (delta: number) => {
      if (finished()) return false;
      const t = top();
      return t <= delta + 1 && t > -window.innerHeight * 0.5;
    };
    /** Line the story up exactly with the top of the screen. */
    const align = () => {
      const t = top();
      if (Math.abs(t) > 0.5)
        window.scrollTo({ top: window.scrollY + t, behavior: "instant" });
    };
    const step = () => {
      if (beat >= 5) return;
      beat += 1;
      setBeat(beat as Beat);
      // Give each step time to play; the last one a little longer before release.
      busyUntil = performance.now() + (reduce ? 300 : beat === 5 ? 2200 : 1000);
    };

    const onWheel = (e: WheelEvent) => {
      const delta = e.deltaY;
      if (delta <= 0 || !holds(delta)) return;
      e.preventDefault();
      const now = performance.now();
      lastInput = now;
      const size = Math.abs(delta);
      // A pause starts a new gesture. A mouse wheel that keeps being spun also
      // counts again once the last step has played; fading trackpad momentum never does.
      const fading = size < 40 || size < lastSize;
      if (now - lastWheel > 300 || (now - steppedAt > 1000 && !fading))
        consumed = false;
      lastWheel = now;
      lastSize = size;
      const arriving = top() > 1;
      align();
      if (arriving) {
        consumed = true; // arriving shows step 1; the next gesture moves on
        return;
      }
      if (consumed || now < busyUntil) return;
      consumed = true;
      steppedAt = now;
      step();
    };

    let startY: number | null = null;
    let swiped = false;
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      swiped = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (startY === null) return;
      const dy = startY - e.touches[0].clientY;
      if (dy <= 0 || !holds(dy)) return;
      e.preventDefault();
      lastInput = performance.now();
      const arriving = top() > 1;
      align();
      if (arriving) {
        swiped = true;
        return;
      }
      if (!swiped && dy > 30 && performance.now() >= busyUntil) {
        swiped = true;
        step();
      }
    };
    const onTouchEnd = () => {
      startY = null;
    };

    // Momentum already in flight (a wheel's smooth scroll, a touch fling) can
    // carry the page slightly past the story; bring it back while it is held.
    const onScroll = () => {
      if (performance.now() - lastInput > 1200 || finished()) return;
      const t = top();
      if (t < -0.5 && t > -window.innerHeight * 0.5) align();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, setBeat]);
}

function Steps({ beat }: { beat: Beat }) {
  return (
    <>
      <ol className="mt-6 hidden space-y-1.5 lg:block">
        {beats.map((b, i) => (
          <li key={b.label} className="flex items-center gap-3 text-[13px]">
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full font-mono text-[10px] transition-colors duration-300",
                i === beat
                  ? "bg-ink text-white"
                  : i < beat
                    ? "bg-line text-ink-2"
                    : "border border-line text-ink-3",
              )}
            >
              {i + 1}
            </span>
            <span
              className={cn(
                "transition-colors duration-300",
                i === beat ? "font-medium text-ink" : "text-ink-3",
              )}
            >
              {b.label}
            </span>
          </li>
        ))}
      </ol>
      <div
        className="mt-3 flex items-center justify-center gap-1 lg:hidden"
        aria-hidden
      >
        {beats.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1 rounded-full transition-all duration-500",
              i <= beat ? "w-5 bg-ink" : "w-2 bg-line",
            )}
          />
        ))}
      </div>
    </>
  );
}

/** Scales the fixed-size model to the space available. */
function Fit({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.6);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setK(Math.min(1.1, el.clientWidth / W, el.clientHeight / H)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={box}
      className="flex h-full min-h-0 w-full items-center justify-center"
    >
      <div style={{ width: W * k, height: H * k }}>
        <div
          style={{
            width: W,
            height: H,
            transform: `scale(${k})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The model                                                           */
/* ------------------------------------------------------------------ */

function Model({ beat, shown }: { beat: Beat; shown: boolean }) {
  const reduce = usePrefersReducedMotion();
  const up = shown || reduce;
  const lit = beat === 5;

  // Back to front, so nearer things cover farther ones.
  const items = [
    ...spots.map((s, n) => ({
      depth: s.i * P + s.j * P + 4,
      node: (
        <Building
          key={`b-${n}`}
          s={s}
          n={n}
          beat={beat}
          up={up}
          lit={lit}
          reduce={reduce}
        />
      ),
    })),
    ...trees.map(([x, y], n) => ({
      depth: x + y,
      node: <Tree key={`t-${n}`} x={x} y={y} />,
    })),
  ].sort((a, b) => a.depth - b.depth);

  return (
    <svg
      className="absolute inset-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden
    >
      {/* Ground: a slab with roads, pavements and the central square */}
      <motion.g
        initial={false}
        animate={{ opacity: up ? 1 : 0, y: up ? 0 : 20 }}
        transition={{ duration: 0.8, ease }}
      >
        <polygon
          points={poly([
            [0, L, 0],
            [L, L, 0],
            [L, L, -0.7],
            [0, L, -0.7],
          ])}
          fill="#e4dfd5"
        />
        <polygon
          points={poly([
            [L, 0, 0],
            [L, L, 0],
            [L, L, -0.7],
            [L, 0, -0.7],
          ])}
          fill="#d6d0c5"
        />
        <polygon
          points={poly([
            [0, 0, 0],
            [L, 0, 0],
            [L, L, 0],
            [0, L, 0],
          ])}
          fill="#e9e5dd"
        />
        {[0, 1, 2].flatMap((i) =>
          [0, 1, 2].map((j) => (
            <polygon
              key={`tile-${i}-${j}`}
              points={poly([
                [i * P, j * P, 0],
                [i * P + T, j * P, 0],
                [i * P + T, j * P + T, 0],
                [i * P, j * P + T, 0],
              ])}
              fill="#f5f3ee"
              stroke="#16151a"
              strokeOpacity="0.06"
            />
          )),
        )}
        {[T + R / 2, 2 * T + 1.5 * R].flatMap((g) => [
          <line
            key={`rx-${g}`}
            x1={iso(0, g)[0]}
            y1={iso(0, g)[1]}
            x2={iso(L, g)[0]}
            y2={iso(L, g)[1]}
            stroke="#fbfaf7"
            strokeWidth={1.6}
            strokeDasharray="10 9"
          />,
          <line
            key={`ry-${g}`}
            x1={iso(g, 0)[0]}
            y1={iso(g, 0)[1]}
            x2={iso(g, L)[0]}
            y2={iso(g, L)[1]}
            stroke="#fbfaf7"
            strokeWidth={1.6}
            strokeDasharray="10 9"
          />,
        ])}
        <polygon
          points={poly([
            [P + 0.6, P + 0.6, 0],
            [P + T - 0.6, P + 0.6, 0],
            [P + T - 0.6, P + T - 0.6, 0],
            [P + 0.6, P + T - 0.6, 0],
          ])}
          fill="#efece5"
        />
        {[1.1, 0.7].map((r) => (
          <ellipse
            key={r}
            cx={PLAZA[0]}
            cy={PLAZA[1]}
            rx={r * U * 1.2247}
            ry={r * U * 0.7071}
            fill="none"
            stroke="#16151a"
            strokeOpacity="0.1"
          />
        ))}
      </motion.g>

      {/* Nexora at the centre, pulsing once it's connecting people */}
      {beat >= 4 && !reduce && (
        <motion.ellipse
          cx={PLAZA[0]}
          cy={PLAZA[1]}
          rx={1.1 * U * 1.2247}
          ry={1.1 * U * 0.7071}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth={1.5}
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          style={{ transformOrigin: `${PLAZA[0]}px ${PLAZA[1]}px` }}
        />
      )}
      <motion.line
        x1={PLAZA[0]}
        y1={PLAZA[1]}
        x2={HUB[0]}
        y2={HUB[1]}
        stroke="#16151a"
        strokeOpacity={0.25}
        strokeDasharray="3 4"
        initial={false}
        animate={{ opacity: beat >= 4 ? 1 : 0 }}
      />

      {items.map((x) => x.node)}

      {/* Beat 3: each need sends out a signal nobody picks up */}
      {beat === 3 &&
        !reduce &&
        spots.map((s, n) => {
          if (s.side !== "need") return null;
          const [x, y] = roof(s);
          return (
            <motion.ellipse
              key={`ping-${n}`}
              cx={x}
              cy={y}
              rx={1.2 * U * 1.2247}
              ry={1.2 * U * 0.7071}
              fill="none"
              stroke="var(--color-need)"
              strokeWidth={1.4}
              initial={{ scale: 0.4, opacity: 0.7 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: n * 0.2,
              }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          );
        })}

      {/* Beat 4+: need → Nexora → offer */}
      {spots.map((s, n) => {
        if (s.side !== "need") return null;
        const [ax, ay] = roof(s);
        const [bx, by] = roof(spots[s.match]);
        const [hx, hy] = HUB;
        const on = beat >= 4;
        const order = [0, 1, 4, 6].indexOf(n);
        return (
          <g key={`flow-${n}`}>
            <motion.path
              d={`M ${ax} ${ay} Q ${ax} ${hy} ${hx} ${hy}`}
              fill="none"
              stroke="var(--color-need)"
              strokeWidth={2.4}
              strokeLinecap="round"
              initial={false}
              animate={
                on
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: 1.1,
                ease,
                delay: on ? 0.3 + order * 0.35 : 0,
              }}
            />
            <motion.path
              d={`M ${hx} ${hy} Q ${bx} ${hy} ${bx} ${by}`}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={2.4}
              strokeLinecap="round"
              initial={false}
              animate={
                on
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: 1.1,
                ease,
                delay: on ? 0.9 + order * 0.35 : 0,
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}

function Box({
  x0,
  x1,
  y0,
  y1,
  z0 = 0,
  h,
  top,
  left,
  right,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0?: number;
  h: number;
  top: string;
  left: string;
  right: string;
}) {
  const z1 = z0 + h;
  const edge = {
    stroke: "#16151a",
    strokeOpacity: 0.09,
    strokeLinejoin: "round" as const,
  };
  return (
    <>
      <motion.polygon
        points={poly([
          [x0, y1, z0],
          [x1, y1, z0],
          [x1, y1, z1],
          [x0, y1, z1],
        ])}
        initial={false}
        animate={{ fill: left }}
        transition={{ duration: 1.1, ease }}
        {...edge}
      />
      <motion.polygon
        points={poly([
          [x1, y0, z0],
          [x1, y1, z0],
          [x1, y1, z1],
          [x1, y0, z1],
        ])}
        initial={false}
        animate={{ fill: right }}
        transition={{ duration: 1.1, ease }}
        {...edge}
      />
      <motion.polygon
        points={poly([
          [x0, y0, z1],
          [x1, y0, z1],
          [x1, y1, z1],
          [x0, y1, z1],
        ])}
        initial={false}
        animate={{ fill: top }}
        transition={{ duration: 1.1, ease }}
        {...edge}
      />
    </>
  );
}

function Building({
  s,
  n,
  beat,
  up,
  lit,
  reduce,
}: {
  s: Spot;
  n: number;
  beat: Beat;
  up: boolean;
  lit: boolean;
  reduce: boolean;
}) {
  const { x0, x1, y0, y1 } = foot(s);
  const revealed = s.side === "offer" ? beat >= 1 : beat >= 2;
  const c = shades[revealed ? s.side : "neutral"];
  const winL = lit ? LIT.winL : c.winL;
  const winR = lit ? LIT.winR : c.winR;
  const shopFront =
    s.kind === "shop" || s.kind === "studio" || s.kind === "kitchen";
  const floors = Math.max(1, Math.floor((s.h - 0.2) / 0.85));

  // Window grid on the two visible faces.
  const windows: ReactNode[] = [];
  for (let f = shopFront ? 1 : 0; f < floors; f++) {
    const za = 0.3 + f * 0.85;
    const zb = za + 0.42;
    for (let x = x0 + 0.35; x + 0.4 < x1 - 0.2; x += 0.72) {
      windows.push(
        <motion.polygon
          key={`l-${f}-${x.toFixed(2)}`}
          points={poly([
            [x, y1, za],
            [x + 0.4, y1, za],
            [x + 0.4, y1, zb],
            [x, y1, zb],
          ])}
          initial={false}
          animate={{ fill: winL }}
          transition={{
            duration: 1,
            ease,
            delay: lit ? ((n * 5 + f * 3) % 9) * 0.09 : 0,
          }}
        />,
      );
    }
    for (let y = y0 + 0.35; y + 0.4 < y1 - 0.2; y += 0.72) {
      windows.push(
        <motion.polygon
          key={`r-${f}-${y.toFixed(2)}`}
          points={poly([
            [x1, y, za],
            [x1, y + 0.4, za],
            [x1, y + 0.4, zb],
            [x1, y, zb],
          ])}
          initial={false}
          animate={{ fill: winR }}
          transition={{
            duration: 1,
            ease,
            delay: lit ? ((n * 7 + f * 2) % 9) * 0.09 : 0,
          }}
        />,
      );
    }
  }

  return (
    <motion.g
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -40 }}
      animate={{ opacity: up ? 1 : 0, y: up ? 0 : -40 }}
      transition={{ duration: 0.8, ease, delay: 0.25 + n * 0.08 }}
    >
      {/* Soft contact shadow */}
      <polygon
        points={poly([
          [x1, y0 + 0.2, 0],
          [x1 + 0.6, y0 + 0.5, 0],
          [x1 + 0.6, y1 + 0.3, 0],
          [x1, y1, 0],
        ])}
        fill="#16151a"
        fillOpacity="0.05"
      />

      <Box
        x0={x0}
        x1={x1}
        y0={y0}
        y1={y1}
        h={s.h}
        top={c.top}
        left={c.left}
        right={c.right}
      />
      {windows}

      {/* Shop fronts: a band of glass at street level, with an awning */}
      {shopFront && (
        <>
          <motion.polygon
            points={poly([
              [x0 + 0.25, y1, 0.12],
              [x1 - 0.25, y1, 0.12],
              [x1 - 0.25, y1, 0.72],
              [x0 + 0.25, y1, 0.72],
            ])}
            initial={false}
            animate={{ fill: lit ? LIT.winL : "#f4f1eb" }}
            stroke="#16151a"
            strokeOpacity="0.12"
          />
          <polygon
            points={poly([
              [x0 + 0.1, y1, 0.78],
              [x1 - 0.1, y1, 0.78],
              [x1 - 0.1, y1 + 0.35, 0.68],
              [x0 + 0.1, y1 + 0.35, 0.68],
            ])}
            fill={s.side === "need" ? "#c9d3f1" : "#eecbba"}
            opacity={revealed ? 1 : 0.5}
          />
        </>
      )}

      {/* Roof details */}
      {(s.kind === "apartment" || s.kind === "office") && (
        <Box
          x0={x1 - 1.3}
          x1={x1 - 0.5}
          y0={y0 + 0.5}
          y1={y0 + 1.3}
          z0={s.h}
          h={0.5}
          top="#f2efe9"
          left="#dcd7ce"
          right="#cdc7bc"
        />
      )}
      {s.kind === "kitchen" && (
        <Box
          x0={x0 + 0.6}
          x1={x0 + 1.0}
          y0={y0 + 0.6}
          y1={y0 + 1.0}
          z0={s.h}
          h={0.9}
          top="#f2efe9"
          left="#dcd7ce"
          right="#cdc7bc"
        />
      )}
      {s.kind === "school" && (
        <>
          <line
            x1={iso(x0 + 0.6, y0 + 0.6, s.h)[0]}
            y1={iso(x0 + 0.6, y0 + 0.6, s.h)[1]}
            x2={iso(x0 + 0.6, y0 + 0.6, s.h + 1.4)[0]}
            y2={iso(x0 + 0.6, y0 + 0.6, s.h + 1.4)[1]}
            stroke="#4b4952"
            strokeWidth={1.2}
          />
          <polygon
            points={poly([
              [x0 + 0.6, y0 + 0.6, s.h + 1.4],
              [x0 + 1.3, y0 + 0.6, s.h + 1.25],
              [x0 + 0.6, y0 + 0.6, s.h + 1.1],
            ])}
            fill="#e4572e"
            opacity="0.8"
          />
        </>
      )}
      {(s.kind === "house" || s.kind === "home") && (
        <Box
          x0={x0 + 0.3}
          x1={x1 - 0.3}
          y0={y0 + 0.3}
          y1={y1 - 0.3}
          z0={s.h}
          h={0.12}
          top="#f4f1eb"
          left="#e0dbd2"
          right="#d2ccc1"
        />
      )}
    </motion.g>
  );
}

function Tree({ x, y }: { x: number; y: number }) {
  const [bx, by] = iso(x, y, 0);
  const [tx, ty] = iso(x, y, 0.55);
  const [cx, cy] = iso(x, y, 0.95);
  return (
    <g>
      <ellipse
        cx={bx + 4}
        cy={by + 1}
        rx={0.42 * U}
        ry={0.2 * U}
        fill="#16151a"
        fillOpacity="0.05"
      />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#9a8f7e" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={0.42 * U} fill="#cdd6c1" />
      <circle cx={cx - 4} cy={cy - 4} r={0.26 * U} fill="#dbe3d0" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Tags above each building                                            */
/* ------------------------------------------------------------------ */

function Tags({ beat, shown }: { beat: Beat; shown: boolean }) {
  return (
    <>
      {spots.map((s, n) => {
        const x = entities[s.entity];
        const need = s.side === "need";
        const on = shown && (need ? beat >= 2 : beat >= 1);
        const matched = beat >= 4;
        const [rx, ry] = roof(s);
        const sub = beat === 3 ? s.idle : beat === 5 ? s.outcome : null;

        return (
          <div
            key={n}
            className="absolute z-10 size-0"
            style={{ left: rx, top: ry - 14 }}
          >
            <AnimatePresence>
              {on && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 14,
                    scale: 0.96,
                    filter: "blur(4px)",
                  }}
                  animate={{
                    opacity: beat === 3 && !need ? 0.7 : 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: 8,
                    transition: { duration: 0.3, ease },
                  }}
                  transition={{
                    duration: 0.8,
                    ease,
                    delay: 0.15 + (n % 4) * 0.14,
                  }}
                  className="absolute bottom-0 left-0 -translate-x-1/2"
                >
                  <div
                    className={cn(
                      "flex w-max max-w-[21rem] items-center gap-2.5 rounded-2xl border bg-paper/95 p-2 shadow-lift backdrop-blur lg:pr-3.5",
                      need ? "border-need/30" : "border-accent/30",
                    )}
                  >
                    <Mark item={x} size={72} className="lg:hidden" />
                    <Mark item={x} size={40} className="max-lg:hidden" />
                    <span className="min-w-0 leading-tight max-lg:hidden">
                      <span
                        className={cn(
                          "block truncate font-mono text-[11px] font-medium uppercase tracking-[0.12em]",
                          need ? "text-need" : "text-accent-strong",
                        )}
                      >
                        {x.name} · {need ? "needs" : "offers"}
                      </span>
                      <span className="mt-0.5 block text-[16px] font-medium text-ink">
                        {s.text}
                      </span>
                      <AnimatePresence initial={false}>
                        {sub && (
                          <motion.span
                            key={sub}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.6,
                              ease,
                              delay: beat === 5 ? 0.4 + (n % 4) * 0.15 : 0.2,
                            }}
                            className={cn(
                              "block overflow-hidden text-[14px]",
                              beat === 5
                                ? "font-medium text-emerald-700"
                                : "text-ink-3",
                            )}
                          >
                            <span className="block pt-0.5">{sub}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span className="grid size-6 shrink-0 place-items-center">
                      <AnimatePresence>
                        {matched && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 220,
                              damping: 20,
                              delay: 1.6 + (n % 4) * 0.25,
                            }}
                            className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"
                          >
                            <Check
                              className="size-3.5"
                              strokeWidth={3}
                              aria-label="Connected"
                            />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </div>
                  <span
                    className={cn(
                      "mx-auto block h-3 w-px",
                      need ? "bg-need/50" : "bg-accent/50",
                    )}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* Nexora in the middle */}
      <div
        className="absolute z-20 size-0"
        style={{ left: HUB[0], top: HUB[1] }}
      >
        <AnimatePresence>
          {beat >= 4 && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 20 }}
              className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-ink py-2 pl-2 pr-4 text-white shadow-lift"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white/10">
                <LogoMark className="h-3 w-5" />
              </span>
              <span className="text-[18px] font-medium">Nexora</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/** Phones: spell out who needs what, and who they connected with. */
function MobileList({ beat }: { beat: Beat }) {
  const needs = spots.filter((s) => s.side === "need");
  const offers = spots.filter((s) => s.side === "offer");
  const rows =
    beat === 1
      ? offers.map((s) => ({ s, m: null }))
      : beat === 2 || beat === 3
        ? needs.map((s) => ({ s, m: null }))
        : beat >= 4
          ? needs.map((s) => ({ s, m: spots[s.match] }))
          : [];

  return (
    <div className="mx-auto w-full max-w-md lg:hidden">
      <AnimatePresence mode="wait">
        <motion.ul
          key={beat >= 4 ? 4 : beat}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.35, ease }}
          className="space-y-1.5"
        >
          {rows.map(({ s, m }) => (
            <li
              key={s.entity}
              className="flex items-center gap-2 rounded-xl border border-line bg-paper px-2.5 py-1.5 text-[12px]"
            >
              <Mark item={entities[s.entity]} size={22} />
              <span className="min-w-0 flex-1 truncate">
                <span className="font-medium">{entities[s.entity].name}</span>{" "}
                <span
                  className={
                    s.side === "need" ? "text-need" : "text-accent-strong"
                  }
                >
                  {s.side === "need" ? "needs" : "offers"}
                </span>{" "}
                {s.text[0].toLowerCase() + s.text.slice(1)}
              </span>
              {m && (
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-emerald-700">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                  <Mark item={entities[m.entity]} size={18} />
                </span>
              )}
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
