"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeftRight, Code2, Link2, Search, Sparkles } from "lucide-react";
import { cn, ease } from "@/lib/utils";
import { CONNECTIONS as C } from "../data";
import { PinScene, usePinned, useWide } from "../pin";
import { Face, SceneLabel, Words } from "../ui";

const TILES: { el: () => ReactNode; span: string; label: string }[] = [
  { el: Supplier, span: "lg:col-span-4", label: C.supplier.label },
  { el: Tutor, span: "lg:col-span-2", label: C.tutor.label },
  { el: Office, span: "lg:col-span-3", label: C.office.label },
  { el: Tech, span: "lg:col-span-3", label: C.tech.label },
  { el: Production, span: "lg:col-span-2", label: C.production.label },
  { el: Local, span: "lg:col-span-4", label: C.local.label },
];

/** Six kinds of connection: two per scroll on large screens, one per scroll on phones. */
export function Connections() {
  const wide = useWide();
  const per = wide ? 2 : 1;
  const pages = TILES.length / per;
  const { ref, step, seen, skip } = usePinned(pages);
  const shown = TILES.slice(step * per, step * per + per);

  return (
    <PinScene id="connections" pinRef={ref} count={pages} step={step} skip={skip} className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] min-h-0 flex-1 flex-col px-5 pt-24 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SceneLabel n={7}>Who it&apos;s for</SceneLabel>
            <h2 className="mt-4 max-w-4xl text-[clamp(1.38rem,3.4vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
              <Words inView text="Different people. Different needs." />{" "}
              <span className="bg-gradient-to-r from-[#4169E1] to-[#8057E8] bg-clip-text text-transparent">
                <Words inView delay={0.3} text="Countless possibilities." />
              </span>
            </h2>
          </div>
          {/* All six, with the ones on screen lit */}
          <ul className="hidden max-w-md flex-wrap justify-end gap-1.5 lg:flex">
            {TILES.map((t, i) => {
              const on = i >= step * per && i < step * per + per;
              const done = i < step * per;
              return (
                <li
                  key={t.label}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-500",
                    on ? "border-[#8057E8]/40 bg-[#efe9fd] text-[#5b34c7]" : done ? "border-[#e3e7f5] text-[#4a5370]" : "border-[#e3e7f5] text-[#b3b9cc]",
                  )}
                >
                  {t.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mt-5 min-h-0 flex-1 lg:mt-7">
          <AnimatePresence mode="wait">
            {seen && (
              <motion.div key={`${per}-${step}`} className="grid h-full max-h-[540px] gap-4 lg:grid-cols-6" exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}>
                {shown.map((t, i) => (
                  <motion.article
                    key={t.label}
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease, delay: i * 0.15 }}
                    className={cn("group relative h-full min-h-0 overflow-hidden rounded-[28px]", t.span)}
                  >
                    <t.el />
                  </motion.article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PinScene>
  );
}

function Label({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold",
        dark ? "bg-white/15 text-white backdrop-blur" : "bg-white text-[#172033] shadow-[0_4px_14px_-8px_rgb(23_37_84/0.5)]",
      )}
    >
      <ArrowLeftRight className="size-3" /> {children}
    </span>
  );
}

function How({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("flex items-center gap-1.5 text-[12.5px]", dark ? "text-white/70" : "text-[#78809a]")}>
      <Link2 className="size-3.5" /> {children}
    </p>
  );
}

/* 1 · Business ↔ Supplier: two photos, one link */
function Supplier() {
  return (
    <div className="relative grid h-full grid-cols-2">
      {[
        { src: "/v4/kitchen.jpg", kind: "need" as const, text: C.supplier.need },
        { src: "/v4/packaging.jpg", kind: "offer" as const, text: C.supplier.offer },
      ].map((s) => (
        <div key={s.src} className="relative">
          <Image src={s.src} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
          <div className={s.kind === "need" ? "absolute inset-0 bg-gradient-to-t from-[#0d1f5c]/90 to-transparent" : "absolute inset-0 bg-gradient-to-t from-[#2a1366]/90 to-transparent"} />
          <p className={cn("absolute inset-x-5 bottom-14 text-[clamp(0.92rem,1.6vw,1.3rem)] font-semibold leading-snug text-white", s.kind === "offer" && "text-right")}>
            <span className={cn("mb-2 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em]", s.kind === "need" ? "text-[#a9bcff]" : "justify-end text-[#cdb8ff]")}>
              {s.kind === "need" ? <Search className="size-3" /> : <Sparkles className="size-3" />}
              {s.kind === "need" ? "Needs" : "Offers"}
            </span>
            {s.text}
          </p>
        </div>
      ))}
      <div className="absolute left-5 top-5">
        <Label dark>{C.supplier.label}</Label>
      </div>
      <motion.span
        className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#172033] shadow-xl"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.5 }}
      >
        <Link2 className="size-5" />
      </motion.span>
      <div className="absolute inset-x-5 bottom-5">
        <How dark>Connects through a search for “food packaging, Pune”</How>
      </div>
    </div>
  );
}

/* 2 · Family ↔ Professional: a conversation */
function Tutor() {
  return (
    <div className="flex h-full flex-col bg-[#e8eefc] p-5">
      <Label>{C.tutor.label}</Label>
      <div className="mt-5 flex-1 space-y-3">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex items-end gap-2">
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full">
            <Image src="/v4/family.jpg" alt="" fill sizes="64px" className="object-cover" />
          </span>
          <p className="rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-[14px] leading-snug text-[#172033]">{C.tutor.need}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-row-reverse items-end gap-2">
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full">
            <Image src="/v4/teacher.jpg" alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: "55% 20%" }} />
          </span>
          <p className="rounded-2xl rounded-br-sm bg-[#8057E8] px-3.5 py-2.5 text-[14px] leading-snug text-white">{C.tutor.offer}</p>
        </motion.div>
      </div>
      <div className="mt-4">
        <How>Matched on: maths · Class 8 · Kothrud</How>
      </div>
    </div>
  );
}

/* 3 · Company ↔ Property owner: a listing and a request */
function Office() {
  return (
    <div className="grid h-full overflow-hidden rounded-[28px] border border-[#e3e7f5] bg-white sm:grid-cols-2">
      <div className="relative hidden min-h-[200px] sm:block">
        <Image src="/scenes/use-office.jpg" alt="" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
        <div className="absolute left-4 top-4">
          <Label>{C.office.label}</Label>
        </div>
      </div>
      <div className="flex flex-col p-5">
        <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8057E8]">
          <Sparkles className="size-3" /> Offers · office space
        </p>
        <dl className="mt-3 divide-y divide-[#eef1f8]">
          {C.office.specs.map(([k, v]) => (
            <div key={k} className="flex justify-between py-2 text-[14px]">
              <dt className="text-[#78809a]">{k}</dt>
              <dd className="font-medium text-[#172033]">{v}</dd>
            </div>
          ))}
        </dl>
        <motion.p
          initial={{ rotate: 0, opacity: 0, y: 10 }}
          animate={{ rotate: -2, opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease }}
          className="mt-4 rounded-xl bg-[#4169E1] px-3.5 py-2.5 text-[13.5px] font-medium leading-snug text-white shadow-lg"
        >
          <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/70">Needs</span>
          {C.office.need}
        </motion.p>
        <div className="mt-auto pt-4">
          <How>Connects through a search for offices in Baner</How>
        </div>
      </div>
    </div>
  );
}

/* 4 · Startup ↔ Technical expert: dark, focused */
function Tech() {
  return (
    <div className="relative flex h-full flex-col bg-[#172554] p-5 text-white">
      <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(128_87_232/0.5),transparent)]" />
      <Label dark>{C.tech.label}</Label>
      <div className="relative mt-6 flex items-center gap-4">
        <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
          <Image src="/v4/startup.jpg" alt="" fill sizes="160px" className="object-cover" />
        </span>
        <span className="text-[13px] text-white/60">⟶</span>
        <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl ring-2 ring-[#8057E8]">
          <Image src="/v4/developer.jpg" alt="" fill sizes="160px" className="object-cover" style={{ objectPosition: "65% 40%" }} />
        </span>
      </div>
      <p className="relative mt-5 font-mono text-[13px] text-[#a9bcff]">
        <Search className="mr-1.5 inline size-3.5" />
        needs: {C.tech.need}
      </p>
      <div className="relative mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 font-mono text-[13px] text-[#cdb8ff]">
          <Code2 className="size-3.5" /> offers:
        </span>
        {C.tech.skills.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[12px]"
          >
            {s}
          </motion.span>
        ))}
      </div>
      <div className="relative mt-auto pt-5">
        <How dark>Connects through the developer&apos;s profile of past work</How>
      </div>
    </div>
  );
}

/* 5 · Brand ↔ Manufacturer: one photo, two notes */
function Production() {
  return (
    <div className="relative h-full">
      <Image src="/scenes/use-garments.jpg" alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1230]/40 via-transparent to-[#0b1230]/85" />
      <div className="absolute left-5 top-5">
        <Label dark>{C.production.label}</Label>
      </div>
      <div className="absolute inset-x-5 bottom-5 space-y-2">
        <p className="w-fit rounded-xl bg-[#4169E1] px-3 py-2 text-[13.5px] font-medium text-white">
          <span className="mr-1.5 opacity-70">Brand needs</span>
          {C.production.need}
        </p>
        <p className="w-fit rounded-xl bg-[#8057E8] px-3 py-2 text-[13.5px] font-medium text-white">
          <span className="mr-1.5 opacity-70">Unit offers</span>
          {C.production.offer}
        </p>
        <How dark>Connects through a search for small-batch production</How>
      </div>
    </div>
  );
}

/* 6 · Customer ↔ Local business: wide, warm */
function Local() {
  return (
    <div className="grid h-full grid-rows-[1fr_auto] bg-gradient-to-br from-[#efe9fd] to-[#e8eefc] md:grid-cols-[1.2fr_1fr] md:grid-rows-1">
      <div className="relative min-h-[160px]">
        <Image src="/v4/fabric.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "60% 50%" }} />
        <div className="absolute left-5 top-5">
          <Label>{C.local.label}</Label>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-4 p-6">
        <div className="flex items-start gap-3">
          <Face src="/people/sunita.jpg" size={44} ring="ring-2 ring-[#4169E1]" />
          <p className="text-[15px] leading-snug text-[#172033]">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4169E1]">A customer needs</span>
            {C.local.need}
          </p>
        </div>
        <div className="flex items-start gap-3">
          <span className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#8057E8]">
            <Image src="/v4/fabric.jpg" alt="" fill sizes="88px" className="object-cover" style={{ objectPosition: "75% 45%" }} />
          </span>
          <p className="text-[15px] leading-snug text-[#172033]">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8057E8]">A local shop offers</span>
            {C.local.offer}
          </p>
        </div>
        <How>Connects through a search for shops nearby</How>
      </div>
    </div>
  );
}
