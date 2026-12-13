"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { SectionIntro } from "@/components/ui/section-intro";
import { WordReveal } from "@/components/motion/text";
import { Mark } from "@/components/story/entity";
import { entities, type EntityId } from "@/lib/story";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn, ease } from "@/lib/utils";

type Side = "offer" | "need";

/**
 * Who it's for, as a mosaic of the people and businesses from the story.
 * One switch flips every tile between what they offer and what they're looking
 * for: the same profiles, both sides. It flips on its own while in view, until
 * the visitor takes over.
 */
const TILES: Array<{ id: EntityId; label: string; photo?: string; pos?: string; tone?: string; span?: string }> = [
  { id: "aanya", label: "Entrepreneurs", photo: "/scenes/aanya-serum.jpg", pos: "50% 50%", span: "sm:col-span-2 lg:row-span-2" },
  { id: "sarvam", label: "Manufacturers", photo: "/scenes/kabir-floor.jpg", pos: "45% 30%" },
  { id: "kaya", label: "Design studios", tone: "bg-[#efe6d6]" },
  { id: "sheesham", label: "Makers", photo: "/scenes/use-carpenter.jpg", pos: "50% 30%" },
  { id: "ritu", label: "Event organisers", photo: "/scenes/use-conference.jpg" },
  { id: "rajesh", label: "Property owners", photo: "/scenes/use-office.jpg", span: "sm:col-span-2" },
  { id: "nila", label: "Brands", photo: "/scenes/use-garments.jpg", pos: "60% 35%" },
  { id: "iyer", label: "Families", tone: "bg-need-soft" },
];

export function Explore() {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [side, setSide] = useState<Side>("offer");
  const [manual, setManual] = useState(false);
  const [slide, setSlide] = useState(0);
  // Counts flips, so each tile can play a sweep when the side changes (not on first paint).
  const [flips, setFlips] = useState(0);

  // Phones: the tiles are a swipeable carousel; track which one is in view for the dots.
  const onScroll = () => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    setSlide(Math.round(el.scrollLeft / (first.offsetWidth + 12)));
  };
  const goTo = (i: number) => {
    const el = ref.current;
    const tile = el?.children[i] as HTMLElement | undefined;
    if (el && tile) el.scrollTo({ left: tile.offsetLeft - el.offsetLeft - 20, behavior: reduce ? "instant" : "smooth" });
  };

  // Flip on its own while the mosaic is on screen, until the visitor picks a side.
  useEffect(() => {
    if (reduce || manual || !inView) return;
    const id = window.setInterval(() => {
      setSide((s) => (s === "offer" ? "need" : "offer"));
      setFlips((n) => n + 1);
    }, 4200);
    return () => clearInterval(id);
  }, [reduce, manual, inView]);

  const choose = (s: Side) => {
    setManual(true);
    if (s !== side) setFlips((n) => n + 1);
    setSide(s);
  };

  return (
    <section id="explore" aria-labelledby="explore-title" className="relative flex min-h-svh flex-col justify-center pb-12 pt-24 md:pb-16">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            size="md"
            index="03"
            label="Who it's for"
            title={
              <WordReveal id="explore-title">
                Everyone can offer. <span className="text-accent">Everyone can look.</span>
              </WordReveal>
            }
            text="The same people, both sides. Switch to see what each of them brings, and what each of them is looking for."
          />

          {/* The switch */}
          <div role="radiogroup" aria-label="Show" className="inline-flex shrink-0 self-start rounded-full border border-line bg-paper p-1 shadow-card lg:self-end">
            {(["offer", "need"] as const).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={side === s}
                onClick={() => choose(s)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent sm:px-5",
                  side === s ? "text-white" : "text-ink-2 hover:text-ink",
                )}
              >
                {side === s && (
                  <motion.span
                    layoutId="explore-side"
                    className={cn("absolute inset-0 rounded-full", s === "offer" ? "bg-accent" : "bg-need")}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{s === "offer" ? "What they offer" : "What they need"}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          ref={ref}
          onScroll={onScroll}
          aria-label="People and businesses on Nexora"
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-flow-dense sm:auto-rows-[240px] sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:auto-rows-[230px] lg:grid-cols-4 lg:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {TILES.map((t, i) => (
            <Tile key={t.id} tile={t} side={side} index={i} flips={flips} reduce={reduce} />
          ))}
        </div>

        {/* Carousel dots, phones only */}
        <div className="mt-4 flex justify-center gap-1.5 sm:hidden">
          {TILES.map((t, i) => (
            <button
              key={t.id}
              type="button"
              aria-label={`Show ${t.label}`}
              aria-current={slide === i}
              onClick={() => goTo(i)}
              className={cn("h-1.5 rounded-full transition-all duration-300", slide === i ? "w-6 bg-ink" : "w-1.5 bg-ink/20")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({
  tile,
  side,
  index,
  flips,
  reduce,
}: {
  tile: (typeof TILES)[number];
  side: Side;
  index: number;
  flips: number;
  reduce: boolean;
}) {
  const x = entities[tile.id];
  const onPhoto = Boolean(tile.photo);
  const text = side === "offer" ? x.offer : x.need;
  const big = Boolean(tile.span?.includes("row-span-2"));
  const delay = index * 0.07;

  // Spotlight that follows the pointer, set as CSS variables so it never re-renders.
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      onPointerMove={onMove}
      initial={reduce ? false : { opacity: 0, y: 48, clipPath: "inset(14% 8% 0% 8% round 28px)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      whileHover={reduce ? undefined : { y: -6 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease, delay, y: { duration: 0.5, ease } }}
      className={cn(
        "group relative flex h-[340px] w-[84%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] p-5 shadow-card transition-shadow duration-500 hover:shadow-lift sm:h-auto sm:min-h-[240px] sm:w-auto",
        onPhoto ? "text-white" : cn("text-ink", tile.tone),
        tile.span,
      )}
    >
      {tile.photo ? (
        <>
          {/* Zooms out as the tile is revealed, then drifts slowly while on screen */}
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.3 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.6, ease, delay }}
          >
            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { scale: [1, 1.07, 1], x: ["0%", index % 2 ? "-1.5%" : "1.5%", "0%"] }}
              transition={{ duration: 16 + (index % 3) * 3, ease: "easeInOut", repeat: Infinity }}
            >
              <Image
                src={tile.photo}
                alt=""
                fill
                sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                style={{ objectPosition: tile.pos }}
              />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10" aria-hidden />
        </>
      ) : (
        // Toned tiles: a soft light that floats around behind the text
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-white/70 blur-3xl"
          animate={reduce ? undefined : { x: [0, -60, -10, 0], y: [0, 50, 90, 0] }}
          transition={{ duration: 14, ease: "easeInOut", repeat: Infinity, delay: index * 0.4 }}
        />
      )}

      {/* Pointer spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), ${onPhoto ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.55)"}, transparent 65%)`,
        }}
      />

      {/* A band of colour sweeps across whenever the switch flips */}
      {flips > 0 && !reduce && (
        <motion.div
          key={flips}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent to-transparent",
            side === "offer" ? "via-accent/35" : "via-need/35",
          )}
          initial={{ x: "0%" }}
          animate={{ x: "400%" }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: (index % 4) * 0.06 }}
        />
      )}

      <motion.p
        initial={reduce ? false : { opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease, delay: delay + 0.35 }}
        className={cn(
          "relative self-start rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em]",
          onPhoto ? "bg-white/15 text-white backdrop-blur" : "bg-paper/80 text-ink-2",
        )}
      >
        {tile.label}
      </motion.p>

      <div className="relative">
        {/* What they offer, or what they're looking for */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={side}
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease, delay: (index % 4) * 0.05 }}
          >
            <p
              className={cn(
                "inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em]",
                side === "offer" ? (onPhoto ? "text-[#ffb08f]" : "text-accent-strong") : onPhoto ? "text-[#c3ceff]" : "text-need",
              )}
            >
              <span className={cn("size-1.5 rounded-full", side === "offer" ? "bg-accent" : "bg-need")} aria-hidden />
              {side === "offer" ? "Offers" : "Looking for"}
            </p>
            <p
              className={cn(
                "mt-1.5 font-serif leading-[1.05] text-balance",
                big ? "text-[clamp(2rem,3.2vw,3rem)]" : "text-[1.65rem]",
              )}
            >
              {text}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease, delay: delay + 0.45 }}
          className={cn("mt-4 flex items-center gap-2.5 border-t pt-3", onPhoto ? "border-white/20" : "border-ink/10")}
        >
          <Mark item={x} size={34} />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[14px] font-medium">{x.name}</p>
            <p className={cn("truncate text-[12px]", onPhoto ? "text-white/70" : "text-ink-3")}>
              {x.kind} · {x.city}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
