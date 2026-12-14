"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";
import { useJoin } from "@/components/join/join-provider";
import { Fit, useStepLock } from "@/components/story/kit";
import { scenes } from "@/components/story/scenes";
import { cn, ease } from "@/lib/utils";

/**
 * How it works, told as one story. Aanya is launching a skincare brand and needs
 * a manufacturer; Kabir runs a cosmetics factory and wants new brands. They can't
 * find each other until Nexora. Each scroll plays the next scene in place.
 * Every scene has one headline, one short line and one main visual action.
 */

/** What fills the whole screen behind a scene. */
type Backdrop = { kind: "photo"; src: string; pos?: string } | { kind: "split"; left: string; right: string } | { kind: "plain" };

type Chapter = {
  chapter: string;
  title: string;
  text: string;
  backdrop: Backdrop;
};

const AANYA_BG = "/scenes/aanya-serum.jpg";
const KABIR_BG = "/scenes/kabir-floor.jpg";

const chapters: Chapter[] = [
  {
    chapter: "Aanya",
    title: "Every great business starts with an idea.",
    text: "But turning that idea into reality takes the right connections. Aanya's skincare brand is ready, except for one thing: someone to make it.",
    backdrop: { kind: "photo", src: AANYA_BG, pos: "50% 45%" },
  },
  {
    chapter: "Kabir",
    title: "“I have the capability. I’m looking for the right brands to work with.”",
    text: "Kabir runs a cosmetics factory in Vapi, with a lab, a production line and a team ready for new work.",
    backdrop: { kind: "photo", src: KABIR_BG, pos: "45% 40%" },
  },
  {
    chapter: "Two worlds",
    title: "Great opportunities are missed when the right people can’t find each other.",
    text: "Aanya works through supplier websites. Kabir waits for the right enquiries. Neither finds the other.",
    backdrop: { kind: "split", left: AANYA_BG, right: KABIR_BG },
  },
  {
    chapter: "Nexora",
    title: "There’s a connection for every opportunity.",
    text: "Discover people, businesses, services, products and resources. Showcase what you offer. Find the right connections.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "Search",
    title: "Aanya searches for skincare manufacturers.",
    text: "Nexora shows her businesses that offer exactly that.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "Profile",
    title: "She finds Kabir’s company.",
    text: "The profile shows what they make, the batch sizes they take on and photos of the facility.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "Enquiry",
    title: "She sends an enquiry.",
    text: "A few lines about her products and the first batch she needs.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "Reply",
    title: "Kabir receives it and replies.",
    text: "The enquiry reaches him directly. A conversation starts.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "What could follow",
    title: "One connection can create something bigger.",
    text: "A first call, samples, a production run, a product on the shelf. It starts with finding each other.",
    backdrop: { kind: "photo", src: "/scenes/finished.jpg", pos: "50% 40%" },
  },
  {
    chapter: "Every industry",
    title: "Different needs. Different offerings. One place to discover and connect.",
    text: "Furniture for a hotel. AV for a conference. An office for a growing team. A factory for a new label.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "The bigger picture",
    title: "Imagine a world where the right people, businesses and opportunities are easier to find.",
    text: "Entrepreneurs, manufacturers, professionals, families, property owners and organisations, finding each other.",
    backdrop: { kind: "plain" },
  },
  {
    chapter: "Find each other",
    title: "Everyone has something to offer. Everyone needs something.",
    text: "Where people, businesses and opportunities come together.",
    backdrop: { kind: "plain" },
  },
];

const keyOf = (b: Backdrop) => (b.kind === "photo" ? b.src : b.kind === "split" ? "split" : "plain");

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const skip = useStepLock(ref, scenes.length, setStep);
  // The first scene waits until the story is on screen, so its cards animate in on arrival
  // instead of having already played while the visitor was still reading the hero.
  const seen = useInView(ref, { once: true, amount: 0.55 });
  const { openJoin } = useJoin();
  const Scene = scenes[step];
  const c = chapters[step];
  const last = step === scenes.length - 1;
  const long = c.title.length > 60;

  const ctas = (
    <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      <Button size="lg" variant="primary" onClick={() => openJoin()}>
        Find your connection <ArrowRight className="size-4" aria-hidden />
      </Button>
      <LinkButton size="lg" variant="secondary" href="#explore">
        Explore Nexora
      </LinkButton>
    </div>
  );

  return (
    <section
      ref={ref}
      id="story"
      aria-labelledby="story-title"
      className={cn("relative h-svh overflow-hidden transition-colors duration-700 [overflow-anchor:none]", "bg-canvas")}
    >
      <h2 id="story-title" className="sr-only">
        How Nexora works: the story of Aanya and Kabir
      </h2>
      {/* The whole story as text, for screen readers */}
      <ol className="sr-only">
        {chapters.map((x) => (
          <li key={x.chapter}>
            {x.title} {x.text}
          </li>
        ))}
      </ol>

      <Backdrops backdrop={c.backdrop} />

      <div className="relative mx-auto grid h-full w-full max-w-[1600px] grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-3 px-5 pb-4 pt-20 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-1 lg:items-center lg:gap-12 lg:px-12 lg:pb-6 lg:pt-20">
        {/* Caption */}
        <div className={cn("text-center transition-colors duration-700 lg:text-left", "text-ink")}>
          <p aria-hidden className={cn("inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]", "text-ink-3")}>
            <span className="text-accent">02</span>
            <span className={cn("h-px w-6", "bg-line")} />
            How it works
          </p>

          <div aria-hidden className="mt-3 min-h-[9.5rem] sm:min-h-[8.5rem] lg:mt-6 lg:min-h-[17rem]">
            <AnimatePresence mode="wait">
              {seen && (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{
                    opacity: 0,
                    y: -10,
                    filter: "blur(4px)",
                    transition: { duration: 0.25, ease },
                  }}
                  transition={{ duration: 0.7, ease }}
                >
                  <p className={cn("font-mono text-[11px] uppercase tracking-[0.16em]", "text-accent-strong")}>{c.chapter}</p>
                  <p
                    className={cn(
                      "mx-auto mt-2 max-w-xl font-medium leading-[1.06] tracking-[-0.035em] text-balance lg:mx-0",
                      long ? "text-[clamp(1.4rem,3vw,2.75rem)]" : "text-[clamp(1.65rem,3.8vw,3.5rem)]",
                    )}
                  >
                    {c.title}
                  </p>
                  <p className={cn("mx-auto mt-3 max-w-md text-[14px] leading-relaxed sm:text-[16px] lg:mx-0 lg:mt-4 lg:text-[18px]", "text-ink-2")}>
                    {c.text}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Progress through the story */}
          <div aria-hidden className="mx-auto mt-3 flex max-w-xs items-center gap-1 lg:mx-0 lg:mt-8 lg:max-w-sm">
            {scenes.map((_, i) => (
              <span key={i} className={cn("h-1 flex-1 overflow-hidden rounded-full", "bg-line")}>
                <motion.span
                  className={cn("block h-full rounded-full", "bg-ink")}
                  initial={false}
                  animate={{ width: i <= step ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease }}
                />
              </span>
            ))}
          </div>

          <div className="mt-5 hidden min-h-11 items-center gap-4 lg:flex">
            {last ? (
              <Appearing>{ctas}</Appearing>
            ) : (
              <>
                <span className={cn("inline-flex items-center gap-2 text-[13px]", "text-ink-3")}>
                  <ArrowDown className="size-3.5 animate-bounce" aria-hidden /> Scroll to continue
                </span>
                <button type="button" onClick={skip} className={cn("text-[13px] underline-offset-4 hover:underline", "text-ink-3 hover:text-ink")}>
                  Skip the story
                </button>
              </>
            )}
          </div>
        </div>

        {/* The scene */}
        <div className="relative flex h-full min-h-0 flex-col">
          <div className="min-h-0 flex-1">
            <Fit>
              <AnimatePresence mode="wait">
                {seen && (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.5, ease }}
                    className="h-full w-full"
                  >
                    <Scene />
                  </motion.div>
                )}
              </AnimatePresence>
            </Fit>
          </div>
          {/* Phones: the calls to action and skip link sit under the scene */}
          <div className="flex min-h-11 shrink-0 items-center justify-center gap-4 lg:hidden">
            {last ? (
              ctas
            ) : (
              <button type="button" onClick={skip} className={cn("text-[12.5px] underline underline-offset-4", "text-ink-3")}>
                Skip the story
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The full-screen layer behind each scene. Photos drift slowly closer; the split
 * screen puts Aanya's and Kabir's worlds side by side, then slides apart to reveal Nexora.
 */
function Backdrops({ backdrop }: { backdrop: Backdrop }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <AnimatePresence initial={false}>
        {backdrop.kind === "photo" && (
          <motion.div
            key={keyOf(backdrop)}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease }}
          >
            <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 9, ease: "easeOut" }}>
              <Image
                src={backdrop.src}
                alt=""
                fill
                sizes="100vw"
                priority={backdrop.src === AANYA_BG}
                className="object-cover"
                style={{ objectPosition: backdrop.pos }}
              />
            </motion.div>
            <Scrim />
          </motion.div>
        )}
        {backdrop.kind === "split" && (
          <motion.div
            key="split"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden [mask-image:linear-gradient(to_right,black_78%,transparent)]" exit={{ x: "-100%" }} transition={{ duration: 1.1, ease }}>
              <Image src={AANYA_BG} alt="" fill sizes="50vw" className="object-cover grayscale-[35%]" style={{ objectPosition: "50% 45%" }} />
              <div className="absolute inset-0 bg-canvas/[0.82]" />
            </motion.div>
            <motion.div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden [mask-image:linear-gradient(to_left,black_78%,transparent)]" exit={{ x: "100%" }} transition={{ duration: 1.1, ease }}>
              <Image src={KABIR_BG} alt="" fill sizes="50vw" className="object-cover grayscale-[35%]" style={{ objectPosition: "45% 40%" }} />
              <div className="absolute inset-0 bg-canvas/[0.82]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** A cream wash, so the photo stays in the background and the page keeps one colour. */
function Scrim() {
  return (
    <>
      <div className="absolute inset-0 bg-canvas/[0.86] lg:hidden" />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-canvas)_0%,color-mix(in_srgb,var(--color-canvas)_90%,transparent)_45%,color-mix(in_srgb,var(--color-canvas)_60%,transparent)_100%)] lg:block" />
    </>
  );
}

function Appearing({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.6 }}>
      {children}
    </motion.div>
  );
}
