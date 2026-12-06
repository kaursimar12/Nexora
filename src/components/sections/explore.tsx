"use client";

import { motion } from "motion/react";
import { SectionIntro } from "@/components/ui/section-intro";
import { WordReveal } from "@/components/motion/text";
import { Mark, NeedRow, OfferRow } from "@/components/story/entity";
import { audiences, entities } from "@/lib/story";
import { ease } from "@/lib/utils";

/** Section 3: who Nexora is for. Every profile can offer something and look for something. */
export function Explore() {
  return (
    <section id="explore" aria-labelledby="explore-title" className="relative flex min-h-svh flex-col justify-center pb-12 pt-24 md:pb-16">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionIntro
          size="md"
          index="03"
          label="Who it's for"
          title={
            <WordReveal id="explore-title">
              Everyone can offer. <span className="text-accent">Everyone can look.</span>
            </WordReveal>
          }
          text="One profile holds both: what you provide and what you're looking for. Whether you're a person, a family, a shop or an organisation."
        />

        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ label, entity: id }, i) => {
            const x = entities[id];
            return (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease, delay: (i % 4) * 0.08 }}
                className="flex flex-col rounded-3xl border border-line bg-paper p-4 shadow-card"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">{label}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <Mark item={x} size={40} />
                  <div className="min-w-0">
                    <p className="truncate text-[14.5px] font-medium leading-tight">{x.name}</p>
                    <p className="truncate text-[12px] text-ink-3">
                      {x.kind} · {x.city}
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <OfferRow text={x.offer} />
                  <NeedRow text={x.need} />
                </div>
              </motion.li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
