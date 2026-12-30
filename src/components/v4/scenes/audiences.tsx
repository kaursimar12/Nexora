"use client";

import { ArrowRight, Briefcase, Building2, Search, Store, Truck, UserRound } from "lucide-react";
import { useJoin } from "@/components/join/join-provider";
import { AUDIENCES, LAUNCH } from "../data";
import { Thread } from "../thread";
import { Rise, SceneLabel, Words } from "../ui";

const ICONS = { Businesses: Building2, Professionals: Briefcase, Suppliers: Truck, Individuals: UserRound };

/** Four groups, one card each, all built the same way. */
export function Audiences() {
  const { openJoin } = useJoin();
  return (
    <section id="audiences" className="relative isolate flex min-h-svh flex-col justify-center bg-white py-24">
      <Thread strands={[{ d: "M50 0 C 50 10, 97 10, 97 34 L 97 70 C 97 90, 50 90, 50 100" }]} />
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SceneLabel n={6}>Who it&apos;s for</SceneLabel>
        <h2 className="mt-4 max-w-5xl font-semibold tracking-[-0.03em] text-[clamp(1.64rem,3.6vw,3.0rem)] leading-[1.04] text-[#172033]">
          <Words inView text="Starting with the food business, in one city." />
        </h2>
        <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#4a5370]">{LAUNCH.why}</p>

        <div className="relative mt-6 hidden h-16 lg:block">
          <span className="absolute left-1/2 top-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8057E8] ring-4 ring-[#8057E8]/20" />
          <Thread className="z-0" strands={[12.5, 37.5, 62.5, 87.5].map((x) => ({ d: `M50 0 C 50 60, ${x} 30, ${x} 100` }))} />
        </div>
        <ul className="mt-10 grid lg:mt-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => {
            const Icon = ICONS[a.name];
            return (
              <li key={a.name}>
                <Rise delay={i * 0.1} className="flex h-full flex-col rounded-[24px] border border-[#e3e7f5] bg-white p-5 shadow-card">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#e8eefc] to-[#efe9fd] text-[#5b34c7]">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-[19px] font-semibold text-[#172033]">{a.name}</h3>
                  <p className="text-[13px] text-[#78809a]">{a.who}</p>
                  <dl className="mt-4 space-y-3 text-[14px] leading-snug">
                    <div>
                      <dt className="flex items-center gap-1.5 text-[12px] font-semibold text-[#4169E1]">
                        <Search className="size-3.5" /> Find
                      </dt>
                      <dd className="mt-0.5 text-[#172033]">{a.find}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 text-[12px] font-semibold text-[#8057E8]">
                        <Store className="size-3.5" /> Offer
                      </dt>
                      <dd className="mt-0.5 text-[#172033]">{a.offer}</dd>
                    </div>
                  </dl>
                  <button type="button" onClick={() => openJoin("both")} className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-[13.5px] font-semibold text-[#172033]">
                    {a.cta} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </Rise>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
