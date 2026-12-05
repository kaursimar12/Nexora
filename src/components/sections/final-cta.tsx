"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Accent } from "@/components/ui/section-intro";
import { useJoin } from "@/components/join/join-provider";
import { people, type Person } from "@/lib/data";
import { ease, scrollToId } from "@/lib/utils";

const outer: Person[] = [people.ananya, people.harpreet, people.priya, people.meera, people.suresh, people.kavya, people.vikram, people.neha];
const inner: Person[] = [people.isha, people.arjun, people.sneha, people.karan, people.fatima];

const beats = ["Show what you offer.", "Discover what you need.", "Connect with the right people.", "Turn connections into something meaningful."];

export function FinalCta() {
  const { openJoin } = useJoin();

  return (
    <section id="join" data-chapter="Your turn" data-tone="dark" aria-labelledby="cta-title" className="px-3 pb-3 pt-24 sm:px-5 md:pt-32">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-night px-5 py-24 text-white sm:px-10 md:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-dots-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(228_87_46/0.22),transparent)]" />

        {/* Orbiting people: everyone, circling one shared centre */}
        <Orbit people={outer} radius={46} className="animate-spin-slow" counter="animate-spin-slow-reverse" />
        <Orbit people={inner} radius={33} className="animate-spin-slow-reverse" counter="animate-spin-slow" />

        <div className="relative mx-auto max-w-3xl text-center">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
            {beats.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.15 }}
              >
                {b}
              </motion.li>
            ))}
          </ul>

          <motion.h2
            id="cta-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.3 }}
            className="mt-8 text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1] tracking-[-0.04em] text-balance"
          >
            Your next opportunity starts with a <Accent className="text-accent">connection.</Accent>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.45 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/60"
          >
            Show what you offer. Find what you need. Meet the people who can help you move forward.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <Button variant="accent" size="lg" onClick={() => openJoin("both")}>
              Join the Platform
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
            </Button>
            <Button variant="ghost-dark" size="lg" onClick={() => scrollToId("discover")}>
              Discover What&apos;s Possible
            </Button>
          </motion.div>
          <p className="mt-10 font-serif text-xl italic text-white/50">One place. Endless possibilities.</p>
        </div>
      </div>
    </section>
  );
}

function Orbit({ people: list, radius, className, counter }: { people: Person[]; radius: number; className: string; counter: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden aspect-square w-[min(1100px,120%)] -translate-x-1/2 -translate-y-1/2 md:block">
      <div className={`absolute inset-0 ${className}`}>
        <div className="absolute rounded-full border border-white/[0.06]" style={{ inset: `${50 - radius}%` }} />
        {list.map((p, i) => {
          const angle = (i / list.length) * Math.PI * 2;
          // Rounded so server and client render identical style strings.
          const left = (50 + Math.cos(angle) * radius).toFixed(2);
          const top = (50 + Math.sin(angle) * radius).toFixed(2);
          return (
            <div key={p.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
              <div className={`${counter} opacity-60`}>
                <Avatar person={p} size={i % 2 ? 40 : 48} className="ring-night" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
