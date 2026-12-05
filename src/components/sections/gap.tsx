"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Check, Search, Unlink } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Accent, SectionIntro } from "@/components/ui/section-intro";
import { people, type Person } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

const arjun = people.arjun;
const priya = people.priya;

const omarSearch = [
  "Asked friends for a recommendation",
  "Compared three different marketplaces",
  "Scrolled through social media for hours",
];

const priyaReady = [
  "Portfolio of café and restaurant sites",
  "Available from next month",
  "Rates and services clearly listed",
];

/** Other pairs living the same story, shown faintly underneath. */
const otherPairs: Array<[Person, string, Person]> = [
  [people.nikhil, "needs a wedding photographer", people.harpreet],
  [people.sunita, "needs a maths tutor", people.ananya],
  [people.raj, "needs his AC repaired", people.suresh],
];

export function Gap() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "end start"] });
  const leftX = useTransform(scrollYProgress, [0.25, 0.7], [0, -24]);
  const rightX = useTransform(scrollYProgress, [0.25, 0.7], [0, 24]);
  const reach = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);

  return (
    <section id="gap" data-chapter="The gap" aria-labelledby="gap-title" className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 md:pt-32 md:pb-32">
        <SectionIntro
          align="center"
          index="03"
          label="The missing connection"
          title={
            <span id="gap-title">
              Yet the right people don&apos;t always <Accent className="text-ink-2">find each other.</Accent>
            </span>
          }
          text="Great work can go unnoticed. The right opportunity can remain just out of reach."
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-14 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3"
        >
          Meet Arjun and Priya
        </motion.p>

        <div ref={stageRef} className="mt-6 grid items-stretch gap-4 md:grid-cols-[1fr_minmax(120px,0.55fr)_1fr] md:gap-0">
          <motion.div style={{ x: leftX }}>
            <StoryCard
              person={arjun}
              eyebrow="Needs something"
              headline="Arjun needs a website for his second café."
              items={omarSearch}
              itemIcon="search"
              status="Still searching"
              delay={0}
            />
          </motion.div>

          {/* The gap between them */}
          <div className="relative hidden md:block" aria-hidden>
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 200 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gap-left" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="86" y2="0">
                  <stop offset="0" stopColor="var(--color-accent)" stopOpacity="0.9" />
                  <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="gap-right" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="114" y2="0">
                  <stop offset="0" stopColor="var(--color-ink)" stopOpacity="0.35" />
                  <stop offset="1" stopColor="var(--color-ink)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path d="M 0 200 C 40 200, 60 180, 86 176" fill="none" stroke="url(#gap-left)" strokeWidth={2} style={{ pathLength: reach }} />
              <motion.path d="M 200 200 C 160 200, 140 222, 114 226" fill="none" stroke="url(#gap-right)" strokeWidth={2} style={{ pathLength: reach }} />
            </svg>
            <motion.div
              style={{ opacity: reach }}
              className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center"
            >
              <span className="grid size-10 place-items-center rounded-full border border-line bg-paper text-ink-3 shadow-card">
                <Unlink className="size-4" />
              </span>
              <span className="whitespace-nowrap text-[11px] text-ink-3">Never connected</span>
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-3 py-2 md:hidden" aria-hidden>
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent/70" />
            <Unlink className="size-4 text-ink-3" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-ink/30" />
          </div>

          <motion.div style={{ x: rightX }}>
            <StoryCard
              person={priya}
              eyebrow="Offers something"
              headline="Priya builds websites for local businesses."
              items={priyaReady}
              itemIcon="check"
              status="Not yet discovered"
              delay={0.15}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-ink-2">They aren&apos;t the only ones.</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-3">
            {otherPairs.map(([need, text, offer]) => (
              <li
                key={need.id}
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper py-1.5 pl-1.5 pr-1.5 text-[13px] text-ink-2 shadow-card"
              >
                <Avatar person={need} size={28} />
                <span>
                  {need.name.split(" ")[0]} {text}
                </span>
                <span className="mx-1 h-px w-6 border-t border-dashed border-ink/25" aria-hidden />
                <span className="text-ink-3">{offer.name.split(" ")[0]} is nearby</span>
                <Avatar person={offer} size={28} />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function StoryCard({
  person,
  eyebrow,
  headline,
  items,
  itemIcon,
  status,
  delay,
}: {
  person: Person;
  eyebrow: string;
  headline: string;
  items: string[];
  itemIcon: "search" | "check";
  status: string;
  delay: number;
}) {
  const Icon = itemIcon === "search" ? Search : Check;
  const searching = itemIcon === "search";
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      className="flex h-full flex-col rounded-[1.75rem] border border-line bg-paper p-6 shadow-card sm:p-7"
    >
      <div className="flex items-center gap-3">
        <Avatar person={person} size={48} />
        <div>
          <p className="font-medium">{person.name}</p>
          <p className="text-sm text-ink-2">
            {person.role} · {person.location}
          </p>
        </div>
      </div>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-3">{eyebrow}</p>
      <p className="mt-2 text-xl font-medium leading-snug tracking-tight">{headline}</p>
      <ul className="mt-5 space-y-2.5">
        {items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: searching ? -10 : 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: delay + 0.3 + i * 0.15 }}
            className="flex items-center gap-2.5 text-sm text-ink-2"
          >
            <Icon className={cn("size-4 shrink-0", searching ? "text-ink-3" : "text-emerald-600")} aria-hidden />
            {item}
          </motion.li>
        ))}
      </ul>
      <p
        className={cn(
          "mt-6 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
          searching ? "bg-accent-soft text-accent-strong" : "bg-canvas text-ink-2",
        )}
      >
        <span className="relative flex size-2">
          <span className={cn("absolute inset-0 animate-ping-soft rounded-full", searching ? "bg-accent" : "bg-ink-3")} />
          <span className={cn("relative size-2 rounded-full", searching ? "bg-accent" : "bg-ink-3")} />
        </span>
        {status}
      </p>
    </motion.article>
  );
}
