"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Armchair,
  Bell,
  Boxes,
  Building2,
  Check,
  CircleCheck,
  FlaskConical,
  GraduationCap,
  House,
  Inbox,
  MapPin,
  Package,
  Search,
  Send,
  Shirt,
  Sparkles,
  Store,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { LogoMark } from "@/components/ui/logo";
import { cn, ease } from "@/lib/utils";
import { AppWindow, Appear, Caret, PersonCard, Tap, useTimeline, useTyped, type Person } from "./kit";

/* ------------------------------------------------------------------ */
/* Cast. Fictional people and businesses; the same faces in every scene. */
/* ------------------------------------------------------------------ */

export const aanya: Person = { id: "aanya", name: "Aanya Kapoor", role: "Founder, skincare brand · Bengaluru", photo: "/people/aanya-k.jpg" };
export const kabir: Person = { id: "kabir", name: "Kabir Malhotra", role: "Owner, Sarvam Cosmetic Labs · Vapi", photo: "/people/kabir-malhotra.jpg" };
const COMPANY = "Sarvam Cosmetic Labs";

const ENQUIRY =
  "Hi Kabir, I'm launching a skincare brand: a vitamin C serum and a daily moisturiser. I'm looking for a manufacturing partner for a first batch of 3,000 units. Could we talk this week?";
const REPLY = "Hi Aanya, thanks for reaching out. We work with new brands at that batch size. Shall we set up a call on Thursday?";

/** A photograph inside a scene. */
function Photo({ src, alt, className, pos, cover }: { src: string; alt: string; className?: string; pos?: string; cover?: boolean }) {
  return (
    <div className={cn(cover ? "absolute inset-0" : "relative", "overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 480px, 60vw" className="object-cover" style={{ objectPosition: pos }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1 · An idea ready to become a business                              */
/* ------------------------------------------------------------------ */

const T_IDEA = [500, 900, 1300, 1700, 2600] as const;
const PLAN = ["Product formulas", "Brand identity", "Packaging design", "Launch plan"];

export function SceneIdea() {
  const p = useTimeline(T_IDEA);
  return (
    <div className="relative h-full w-full">
      <Appear className="absolute left-0 top-6 w-[250px]">
        <PersonCard person={aanya} size={52} />
      </Appear>

      {/* Her launch plan: everything is ready except the one thing she can't do alone */}
      <Appear delay={0.25} className="absolute left-0 top-[112px] w-[250px]">
        <div className="rounded-2xl border border-line bg-paper p-4 shadow-lift">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">Launch plan</p>
          <ul className="mt-3 space-y-2.5">
            {PLAN.map((item, i) => (
              <li key={item} className="flex items-center gap-2.5 text-[13.5px]">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: p > i ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="grid size-5 place-items-center rounded-full bg-emerald-500 text-white"
                >
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </motion.span>
                <span className={cn("transition-colors duration-300", p > i ? "text-ink" : "text-ink-3")}>{item}</span>
              </li>
            ))}
            <li className="flex items-center gap-2.5 text-[13.5px]">
              <motion.span
                animate={p >= 5 ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                transition={{ duration: 1.2, repeat: p >= 5 ? Infinity : 0 }}
                className={cn(
                  "grid size-5 place-items-center rounded-full border-2 border-dashed transition-colors duration-300",
                  p >= 5 ? "border-need" : "border-line",
                )}
              />
              <span className={cn("font-semibold transition-colors duration-300", p >= 5 ? "text-need" : "text-ink-3")}>Manufacturing partner</span>
            </li>
          </ul>
          <Appear show={p >= 5}>
            <p className="mt-3 rounded-lg bg-need-soft px-2.5 py-1.5 text-[12px] font-medium text-need">Still looking</p>
          </Appear>
        </div>
      </Appear>

      {/* Her packaging samples */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: 3 }}
        transition={{ duration: 0.9, ease, delay: 0.4 }}
        className="absolute right-2 top-2 w-[170px] rounded-2xl bg-paper p-2 pb-3 shadow-lift"
      >
        <Photo src="/scenes/aanya-packaging.jpg" alt="Aanya's packaging samples" className="h-[210px] rounded-xl" pos="50% 60%" />
        <p className="mt-2 px-1 text-[11.5px] font-medium text-ink-2">Packaging samples</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.9, ease, delay: 0.65 }}
        className="absolute bottom-6 right-12 w-[160px] rounded-2xl bg-paper p-2 pb-3 shadow-lift"
      >
        <div className="grid h-[118px] grid-cols-3 gap-1 overflow-hidden rounded-xl">
          {["#e9c9a8", "#b8653b", "#f3e5d4", "#6f3b24", "#dba98a", "#fbf3ea"].map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </div>
        <p className="mt-2 px-1 text-[11.5px] font-medium text-ink-2">Brand colours</p>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2 · Somewhere, the right partner exists                             */
/* ------------------------------------------------------------------ */

const T_KABIR = [500, 1000, 1500, 2000] as const;
const CAPABILITIES = ["Formulation lab", "Contract manufacturing", "Filling & packaging", "Quality testing"];

export function SceneKabir() {
  const p = useTimeline(T_KABIR);
  return (
    <div className="relative h-full w-full">
      <Appear className="absolute right-0 top-6 w-[262px]">
        <PersonCard person={kabir} size={52} />
      </Appear>

      <Appear delay={0.25} className="absolute right-0 top-[112px] w-[262px]">
        <div className="rounded-2xl border border-line bg-paper p-4 shadow-lift">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-[#e3ece8] text-[#2f5f4f]">
              <FlaskConical className="size-4" aria-hidden />
            </span>
            <div className="leading-tight">
              <p className="text-[14px] font-semibold">{COMPANY}</p>
              <p className="text-[11px] text-ink-3">Vapi, Gujarat</p>
            </div>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-1.5">
            {CAPABILITIES.map((c, i) => (
              <Appear key={c} show={p > i}>
                <li className="rounded-lg bg-accent-soft px-2 py-1.5 text-[11.5px] font-medium leading-tight text-accent-strong">{c}</li>
              </Appear>
            ))}
          </ul>
          <Appear show={p >= 4}>
            <p className="mt-3 rounded-lg bg-canvas px-2.5 py-1.5 text-[12px] font-medium text-ink-2">Capacity for new brands this quarter</p>
          </Appear>
        </div>
      </Appear>

      {/* His facility */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.35 }}
        className="absolute left-0 top-2 w-[150px] rounded-2xl bg-paper p-2 pb-3 shadow-lift"
      >
        <Photo src="/scenes/kabir-filling.jpg" alt="Stainless-steel filling machine on Kabir's production floor" className="h-[190px] rounded-xl" pos="100% 50%" />
        <p className="mt-2 px-1 text-[11.5px] font-medium text-ink-2">Production floor</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.6 }}
        className="absolute bottom-6 left-6 w-[150px] rounded-2xl bg-paper p-2 pb-3 shadow-lift"
      >
        <Photo src="/scenes/kabir-lab.jpg" alt="A technician preparing samples in Kabir's quality-control lab" className="h-[150px] rounded-xl" pos="50% 40%" />
        <p className="mt-2 px-1 text-[11.5px] font-medium text-ink-2">Quality control</p>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3 · Two opportunities that never meet                               */
/* ------------------------------------------------------------------ */

const T_APART = [600, 1200, 1800, 2600, 3400] as const;

function Miss({ show, title, note, outcome }: { show: boolean; title: string; note: string; outcome: string }) {
  return (
    <Appear show={show}>
      <div className="rounded-xl border border-line bg-paper p-2.5">
        <p className="truncate text-[12px] font-semibold">{title}</p>
        <p className="mt-0.5 text-[10.5px] leading-snug text-ink-3">{note}</p>
        <p className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-medium text-accent-strong">
          <X className="size-3" strokeWidth={3} aria-hidden /> {outcome}
        </p>
      </div>
    </Appear>
  );
}

export function SceneApart() {
  const p = useTimeline(T_APART);
  const drift = p >= 5;
  return (
    <div className="relative grid h-full w-full grid-cols-2 gap-4">
      {/* Aanya, searching supplier websites */}
      <motion.div animate={{ x: drift ? -10 : 0, opacity: 1 }} transition={{ duration: 1.2, ease }} className="flex flex-col gap-2">
        <PersonCard person={{ ...aanya, role: "Looking for a manufacturer" }} size={36} className="p-2 pr-2" />
        <div className="rounded-2xl border border-line bg-paper p-2.5 shadow-lift">
          <div className="flex items-center gap-1.5 rounded-lg bg-canvas px-2 py-1.5 text-[11px] text-ink-2">
            <Search className="size-3" aria-hidden /> cosmetic manufacturer india
          </div>
          <div className="mt-2 space-y-2">
            <Miss show={p >= 1} title="Large contract manufacturer" note="Minimum order: 50,000 units" outcome="Too big for a first batch" />
            <Miss show={p >= 2} title="Supplier directory listing" note="Phone number only, no details" outcome="No answer" />
            <Miss show={p >= 3} title="Factory website" note="Contact form sent" outcome="No reply after two weeks" />
          </div>
        </div>
      </motion.div>

      {/* Kabir, waiting for the right enquiries */}
      <motion.div animate={{ x: drift ? 10 : 0, opacity: 1 }} transition={{ duration: 1.2, ease }} className="flex flex-col gap-2">
        <PersonCard person={{ ...kabir, role: "Looking for new brands" }} size={36} className="p-2 pr-2" />
        <div className="rounded-2xl border border-line bg-paper p-2.5 shadow-lift">
          <div className="flex items-center gap-1.5 rounded-lg bg-canvas px-2 py-1.5 text-[11px] text-ink-2">
            <Inbox className="size-3" aria-hidden /> Enquiries this month
          </div>
          <div className="mt-2 space-y-2">
            <Miss show={p >= 2} title="Bulk soap order" note="Not something his lab makes" outcome="Not a fit" />
            <Miss show={p >= 3} title="Capability deck" note="Sent to an old contact list" outcome="No replies" />
            <Miss show={p >= 4} title="Trade fair stall" note="Next one in six months" outcome="Still waiting" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4 · Introducing Nexora                                              */
/* ------------------------------------------------------------------ */

const T_NEXORA = [500, 1100, 1700, 2400] as const;
const CATEGORIES: Array<{ icon: LucideIcon; label: string }> = [
  { icon: Wrench, label: "Services" },
  { icon: Package, label: "Products" },
  { icon: Store, label: "Businesses" },
  { icon: House, label: "Spaces" },
  { icon: GraduationCap, label: "Expertise" },
  { icon: Boxes, label: "Resources" },
];

function Example({ person, text }: { person: Person; text: string }) {
  return (
    <p className="flex items-center gap-1.5 text-[11px] leading-tight text-ink-2">
      <Avatar person={person} size={18} className="ring-1" />
      <span className="min-w-0">
        <span className="font-semibold text-ink">{person.name.split(" ")[0]}:</span> {text}
      </span>
    </p>
  );
}

export function SceneNexora() {
  const p = useTimeline(T_NEXORA);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease }}
      className="h-full w-full"
    >
      <AppWindow className="h-full">
        <div className="p-5">
          <Appear show={p >= 1}>
            <p className="text-[19px] font-semibold tracking-tight">What are you here for today?</p>
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5 text-[13px] text-ink-3">
              <Search className="size-4" aria-hidden /> Search people, businesses, services, spaces…
            </div>
          </Appear>

          {/* Two actions, not two kinds of account: both of them use both */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Appear show={p >= 2}>
              <div className="h-full rounded-2xl border border-need/30 bg-need-soft p-3.5">
                <span className="grid size-9 place-items-center rounded-xl bg-need text-on-accent">
                  <Search className="size-4.5" aria-hidden />
                </span>
                <p className="mt-2.5 text-[15px] font-semibold leading-tight">I need something</p>
                <div className="mt-2.5 space-y-1.5">
                  <Appear show={p >= 3}>
                    <Example person={aanya} text="a manufacturer" />
                  </Appear>
                  <Appear show={p >= 3} delay={0.2}>
                    <Example person={kabir} text="a packaging supplier" />
                  </Appear>
                </div>
              </div>
            </Appear>
            <Appear show={p >= 2} delay={0.12}>
              <div className="h-full rounded-2xl border border-accent/30 bg-accent-soft p-3.5">
                <span className="grid size-9 place-items-center rounded-xl bg-accent text-on-accent">
                  <Sparkles className="size-4.5" aria-hidden />
                </span>
                <p className="mt-2.5 text-[15px] font-semibold leading-tight">I have something to offer</p>
                <div className="mt-2.5 space-y-1.5">
                  <Appear show={p >= 3} delay={0.1}>
                    <Example person={kabir} text="contract manufacturing" />
                  </Appear>
                  <Appear show={p >= 3} delay={0.3}>
                    <Example person={aanya} text="skincare for stores" />
                  </Appear>
                </div>
              </div>
            </Appear>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {CATEGORIES.map(({ icon: Icon, label }, i) => (
              <Appear key={label} show={p >= 4} delay={i * 0.06}>
                <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-2.5 py-2.5">
                  <Icon className="size-4 shrink-0 text-ink-2" aria-hidden />
                  <p className="truncate text-[11.5px] font-medium">{label}</p>
                </div>
              </Appear>
            ))}
          </div>
        </div>
      </AppWindow>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* 5 · She searches                                                    */
/* ------------------------------------------------------------------ */

const T_SEARCH = [1700, 2400, 3500] as const;
const QUERY = "Skincare manufacturers";
const RESULTS = [
  { id: "sarvam", name: COMPANY, place: "Vapi, Gujarat", offer: "Serums, creams & lotions · from 2,000 units", icon: FlaskConical, tone: "bg-[#e3ece8] text-[#2f5f4f]" },
  { id: "vedika", name: "Vedika Formulations", place: "Baddi, Himachal", offer: "Herbal & ayurvedic skincare", icon: FlaskConical, tone: "bg-[#efe6d6] text-[#7a5a1e]" },
  { id: "purefill", name: "Pure Fill Packaging", place: "Daman", offer: "Bottles, droppers & cartons", icon: Package, tone: "bg-[#e2e7f6] text-[#33468f]" },
];

function AanyaChip() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-2">
      <Avatar person={aanya} size={22} /> Aanya
    </span>
  );
}

export function SceneSearch() {
  const p = useTimeline(T_SEARCH);
  const typed = useTyped(QUERY, 350, 55);
  const done = typed.length === QUERY.length;
  return (
    <AppWindow className="h-full" right={<AanyaChip />}>
      <div className="p-4">
        <div className={cn("flex items-center gap-2 rounded-xl border bg-paper px-3 py-2.5 text-[14px] transition-colors", done ? "border-ink/30" : "border-need/50")}>
          <Search className="size-4 text-ink-3" aria-hidden />
          <span className="font-medium">{typed}</span>
          {!done && <Caret />}
        </div>
        <Appear show={done} className="mt-2 flex flex-wrap gap-1.5">
          {["Anywhere in India", "Businesses", "Small batches"].map((c, i) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-1 text-[11px] text-ink-2">
              {i === 0 && <MapPin className="size-3" aria-hidden />}
              {c}
            </span>
          ))}
        </Appear>

        <div className="relative mt-4">
          <AnimatePresence mode="wait">
            {p === 1 && (
              <motion.div key="loading" exit={{ opacity: 0 }} className="space-y-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-[66px] animate-pulse rounded-xl bg-canvas" />
                ))}
              </motion.div>
            )}
            {p >= 2 && (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="mb-2 text-[12px] text-ink-2">Businesses that offer this</p>
                <ul className="space-y-2">
                  {RESULTS.map((r, i) => {
                    const best = i === 0;
                    const Icon = r.icon;
                    return (
                      <motion.li
                        key={r.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: p >= 3 && !best ? 0.5 : 1, y: 0 }}
                        transition={{ duration: 0.45, ease, delay: p === 2 ? i * 0.15 : 0 }}
                        className={cn(
                          "relative flex items-center gap-3 rounded-xl border bg-paper p-2.5 transition-[box-shadow,border-color] duration-500",
                          best && p >= 3 ? "border-accent shadow-glow" : "border-line",
                        )}
                      >
                        <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", r.tone)}>
                          <Icon className="size-4.5" aria-hidden />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13.5px] font-semibold">{r.name}</p>
                          <p className="truncate text-[11px] text-ink-3">{r.place}</p>
                          <p className="truncate text-[11.5px] text-ink-2">
                            <span className="text-accent-strong">Offers</span> {r.offer}
                          </p>
                        </div>
                        {best && p >= 3 && (
                          <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-paper">View</span>
                        )}
                        {best && <Tap show={p >= 3} className="right-5 top-4" />}
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppWindow>
  );
}

/* ------------------------------------------------------------------ */
/* 6 · Kabir's company profile, and 7 · her enquiry                    */
/* ------------------------------------------------------------------ */

const FACILITY = [
  { src: "/scenes/kabir-filling.jpg", alt: "Filling machine", pos: "100% 50%" },
  { src: "/scenes/kabir-lab.jpg", alt: "Quality-control lab", pos: "50% 40%" },
  { src: "/scenes/kabir-line.jpg", alt: "Bottle production line", pos: "40% 50%" },
];

function CompanyProfile({ p }: { p: number }) {
  return (
    <>
      <div className="relative h-[80px]">
        <Photo src="/scenes/kabir-line.jpg" alt="" pos="50% 45%" cover />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="px-4">
        <div className="relative -mt-6 flex items-start gap-3">
          <span className="relative grid size-14 place-items-center rounded-2xl bg-[#e3ece8] text-[#2f5f4f] ring-4 ring-paper">
            <FlaskConical className="size-6" aria-hidden />
          </span>
          <div className="min-w-0 pt-[30px]">
            <p className="truncate text-[16px] font-semibold leading-tight">{COMPANY}</p>
            <p className="text-[11.5px] text-ink-2">Cosmetics manufacturer · Vapi, Gujarat</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-ink-2">
          <Avatar person={kabir} size={20} className="ring-1" /> Run by <span className="font-medium text-ink">Kabir Malhotra</span>
        </div>
        <Appear show={p >= 1} className="mt-3 flex flex-wrap gap-1.5">
          {CAPABILITIES.map((t) => (
            <span key={t} className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent-strong">
              {t}
            </span>
          ))}
        </Appear>
        <Appear show={p >= 1} delay={0.15} className="mt-3 grid grid-cols-2 gap-2 text-[11.5px]">
          <div className="rounded-lg bg-canvas px-2.5 py-2">
            <p className="text-ink-3">Makes</p>
            <p className="font-medium">Serums, creams, lotions</p>
          </div>
          <div className="rounded-lg bg-canvas px-2.5 py-2">
            <p className="text-ink-3">Batch size</p>
            <p className="font-medium">From 2,000 units</p>
          </div>
        </Appear>
        <p className="mt-3 text-[12px] font-medium text-ink-3">The facility</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {FACILITY.map((f, i) => (
            <motion.div
              key={f.src}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={p >= 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45, ease, delay: i * 0.1 }}
            >
              <Photo src={f.src} alt={f.alt} pos={f.pos} className="aspect-[16/9] rounded-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

const T_PROFILE = [700, 1400, 2400] as const;

export function SceneProfile() {
  const p = useTimeline(T_PROFILE);
  return (
    <AppWindow className="h-full" right={<AanyaChip />}>
      <CompanyProfile p={p} />
      <Appear show={p >= 3} className="absolute inset-x-4 bottom-4">
        <span className="flex w-full items-center justify-center gap-1.5 rounded-full bg-ink py-2.5 text-[13px] font-medium text-paper">
          Send an enquiry <Send className="size-3.5" aria-hidden />
        </span>
      </Appear>
    </AppWindow>
  );
}

const T_ENQUIRY = [300, 5600] as const;

export function SceneEnquiry() {
  const p = useTimeline(T_ENQUIRY);
  const message = useTyped(ENQUIRY, 700, 24);
  const sent = p >= 2;
  return (
    <AppWindow className="h-full" right={<AanyaChip />}>
      <div className="pointer-events-none opacity-60">
        <CompanyProfile p={3} />
      </div>
      <motion.div
        initial={{ y: "105%" }}
        animate={{ y: p >= 1 ? "0%" : "105%" }}
        transition={{ duration: 0.6, ease }}
        className="absolute inset-x-0 bottom-0 rounded-t-[22px] border-t border-line bg-paper p-4 shadow-[0_-12px_40px_-16px_rgb(22_21_26/0.25)]"
      >
        <p className="text-[13px] font-semibold">Enquiry to {COMPANY}</p>
        <div className="mt-2 min-h-[120px] rounded-xl border border-line bg-canvas p-3 text-[13px] leading-snug">
          {message}
          {!sent && message.length < ENQUIRY.length && <Caret />}
        </div>
        <div className="mt-3 flex justify-end">
          <motion.span
            layout
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
              sent ? "bg-emerald-600 text-white" : "bg-ink text-paper",
            )}
          >
            {sent ? (
              <>
                <Check className="size-3.5" strokeWidth={3} aria-hidden /> Enquiry sent
              </>
            ) : (
              <>
                Send enquiry <Send className="size-3.5" aria-hidden />
              </>
            )}
          </motion.span>
        </div>
        <Tap show={sent} className="bottom-4 right-10" />
      </motion.div>
    </AppWindow>
  );
}

/* ------------------------------------------------------------------ */
/* 8 · Kabir receives it and replies                                   */
/* ------------------------------------------------------------------ */

const T_REPLY = [200, 1100, 1700, 2400, 3500, 4400] as const;
/** Points along the arc from Aanya's phone, over Nexora, to Kabir's. */
const ARC = Array.from({ length: 13 }, (_, i) => {
  const s = i / 12;
  return [(1 - s) ** 2 * 120 + 2 * (1 - s) * s * 220 + s ** 2 * 320, (1 - s) ** 2 * 34 + 2 * (1 - s) * s * -6 + s ** 2 * 34];
});
const ARC_X = ARC.map(([x]) => x);
const ARC_Y = ARC.map(([, y]) => y);

function Phone({ who, title, children }: { who: Person; title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-paper shadow-lift">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <Avatar person={who} size={26} />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[12px] font-semibold">{title}</p>
          <p className="text-[10px] text-ink-3">on Nexora</p>
        </div>
      </div>
      <div className="relative flex flex-1 flex-col gap-2 bg-canvas/60 p-2.5">{children}</div>
    </div>
  );
}

function Bubble({ show, mine, children }: { show: boolean; mine: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease }}
          className={cn(
            "max-w-[90%] rounded-2xl px-3 py-2 text-[11px] leading-snug",
            mine ? "self-end rounded-br-md bg-ink text-paper" : "self-start rounded-bl-md border border-line bg-paper text-ink",
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SceneReply() {
  const p = useTimeline(T_REPLY);
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-0 top-[34px] h-[380px] w-[200px]">
        <p className="absolute -top-6 left-1 text-[11px] font-medium text-ink-3">Aanya&apos;s phone</p>
        <Phone who={kabir} title={COMPANY}>
          <Bubble show mine>
            {ENQUIRY}
          </Bubble>
          <Bubble show={p >= 5} mine={false}>
            {REPLY}
          </Bubble>
        </Phone>
      </div>
      <div className="absolute right-0 top-[34px] h-[380px] w-[200px]">
        <p className="absolute -top-6 right-1 text-[11px] font-medium text-ink-3">Kabir&apos;s phone</p>
        <Phone who={aanya} title="Aanya Kapoor">
          <AnimatePresence>
            {p === 2 && (
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
                className="flex items-center gap-2 rounded-xl border border-line bg-paper p-2 shadow-card"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-need-soft text-need">
                  <Bell className="size-3.5" aria-hidden />
                </span>
                <p className="text-[11px] leading-tight">
                  <span className="font-semibold">New enquiry</span>
                  <br />
                  from Aanya Kapoor
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          <Bubble show={p >= 3} mine={false}>
            {ENQUIRY}
          </Bubble>
          <Bubble show={p === 4} mine>
            <span className="inline-flex gap-1 py-0.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-1.5 rounded-full bg-paper"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </span>
          </Bubble>
          <Bubble show={p >= 5} mine>
            {REPLY}
          </Bubble>
        </Phone>
      </div>

      {/* The enquiry travels from Aanya to Kabir through Nexora, and the reply comes back */}
      <svg viewBox="0 0 440 60" className="absolute inset-x-0 top-0 h-[60px] w-full" aria-hidden>
        <path d="M 120 34 Q 220 -6 320 34" fill="none" stroke="var(--color-line)" strokeWidth="1.5" strokeDasharray="4 5" />
        {p >= 1 && p < 3 && (
          <motion.circle
            r="4.5"
            fill="var(--color-need)"
            initial={{ cx: ARC_X[0], cy: ARC_Y[0] }}
            animate={{ cx: ARC_X, cy: ARC_Y }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        )}
        {p >= 4 && p < 6 && (
          <motion.circle
            r="4.5"
            fill="var(--color-accent)"
            initial={{ cx: ARC_X[ARC_X.length - 1], cy: ARC_Y[ARC_Y.length - 1] }}
            animate={{ cx: [...ARC_X].reverse(), cy: [...ARC_Y].reverse() }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        )}
      </svg>
      <span className="absolute left-1/2 top-[1px] grid size-8 -translate-x-1/2 place-items-center rounded-full bg-ink text-paper shadow-card">
        <LogoMark className="h-3 w-5" />
      </span>

      <AnimatePresence>
        {p >= 6 && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="absolute inset-x-6 bottom-0 flex items-center gap-3 rounded-2xl bg-ink px-3.5 py-3 text-paper shadow-lift"
          >
            <span className="flex -space-x-2.5">
              <Avatar person={aanya} size={32} className="ring-ink" />
              <Avatar person={kabir} size={32} className="ring-ink" />
            </span>
            <p className="flex-1 text-[13px] font-medium leading-tight">Aanya and Kabir are talking</p>
            <span className="grid size-7 place-items-center rounded-full bg-emerald-500">
              <Check className="size-4" strokeWidth={3} aria-label="Connected" />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 9 · From connection to something real                               */
/* ------------------------------------------------------------------ */

const T_REAL = [200, 1100, 2000, 2900] as const;
const JOURNEY = [
  { label: "First call", note: "Talking through formulas and timelines", src: null },
  { label: "Samples", note: "Trial batches tested in the lab", src: "/scenes/kabir-lab.jpg", pos: "50% 40%" },
  { label: "Production", note: "The first run on the line", src: "/scenes/kabir-line.jpg", pos: "40% 50%" },
  { label: "Launch", note: "Aanya's first batch, ready to ship", src: "/scenes/finished.jpg", pos: "50% 45%" },
];

export function SceneReal() {
  const p = useTimeline(T_REAL);
  return (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-3">
      {JOURNEY.map((j, i) => (
        <motion.div
          key={j.label}
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={p > i ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
          transition={{ duration: 0.7, ease }}
          className="relative overflow-hidden rounded-2xl bg-paper shadow-lift"
        >
          {j.src ? (
            <Photo src={j.src} alt={j.note} pos={j.pos} cover />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(140deg,#fbe6dc,#e4e9fb)]">
              <span className="flex -space-x-3">
                <Avatar person={aanya} size={64} />
                <Avatar person={kabir} size={64} />
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 pt-10 text-white">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">0{i + 1}</p>
            <p className="text-[15px] font-semibold leading-tight">{j.label}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/80">{j.note}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 10 · Bigger than one industry                                       */
/* ------------------------------------------------------------------ */

const T_INDUSTRIES = [200, 1000, 1800, 2600] as const;
const USE_CASES: Array<{ icon: LucideIcon; label: string; src: string; pos?: string; need: string; offer: string }> = [
  {
    icon: Armchair,
    label: "Hospitality",
    src: "/scenes/use-carpenter.jpg",
    pos: "50% 35%",
    need: "An interior studio: custom furniture for a 40-room hotel",
    offer: "A furniture maker with capacity for new projects",
  },
  {
    icon: Users,
    label: "Events",
    src: "/scenes/use-conference.jpg",
    need: "A conference organiser: stage, lighting and AV",
    offer: "An event production company with the equipment",
  },
  {
    icon: Building2,
    label: "Workspace",
    src: "/scenes/use-office.jpg",
    need: "A growing team: a larger office",
    offer: "A property owner with commercial space",
  },
  {
    icon: Shirt,
    label: "Fashion",
    src: "/scenes/use-garments.jpg",
    pos: "60% 40%",
    need: "A new fashion label: a garment manufacturer",
    offer: "A garment unit looking for new brands",
  },
];

export function SceneIndustries() {
  const p = useTimeline(T_INDUSTRIES);
  return (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-3">
      {USE_CASES.map((u, i) => {
        const Icon = u.icon;
        const on = p > i;
        return (
          <motion.div
            key={u.label}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.7, ease }}
            className="relative overflow-hidden rounded-2xl shadow-lift"
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.15 }}
              animate={on ? { scale: 1 } : { scale: 1.15 }}
              transition={{ duration: 3, ease: "easeOut" }}
            >
              <Photo src={u.src} alt="" pos={u.pos} cover />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
            <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 p-2.5 text-[11px] font-medium text-white">
              <Icon className="size-3.5" aria-hidden /> {u.label}
            </div>
            <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-2.5">
              <Appear show={on} delay={0.35}>
                <p className="rounded-lg bg-need-soft/95 px-2 py-1.5 text-[10.5px] font-medium leading-snug text-ink">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-need">Needs </span>
                  {u.need}
                </p>
              </Appear>
              <Appear show={on} delay={0.7}>
                <p className="rounded-lg bg-accent-soft/95 px-2 py-1.5 text-[10.5px] font-medium leading-snug text-ink">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-accent-strong">Offers </span>
                  {u.offer}
                </p>
              </Appear>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 11 · The bigger vision                                              */
/* ------------------------------------------------------------------ */

const RING: Array<{ label: string; photo?: string; icon?: LucideIcon; angle: number }> = [
  { label: "Entrepreneurs", photo: "/people/divya.jpg", angle: -90 },
  { label: "Manufacturers", icon: FlaskConical, angle: -45 },
  { label: "Professionals", photo: "/people/karan.jpg", angle: 0 },
  { label: "Service providers", photo: "/people/priya.jpg", angle: 45 },
  { label: "Families", photo: "/people/sunita.jpg", angle: 90 },
  { label: "Property owners", photo: "/people/raj.jpg", angle: 135 },
  { label: "Businesses", icon: Store, angle: 180 },
  { label: "Organisations", icon: CircleCheck, angle: 225 },
];
const CX = 220;
const CY = 250;
const R = 170;

export function SceneVision() {
  return (
    <motion.div
      initial={{ scale: 1.9 }}
      animate={{ scale: 1 }}
      transition={{ duration: 2.2, ease }}
      style={{ transformOrigin: `${CX}px ${CY}px` }}
      className="relative h-full w-full"
    >
      <svg viewBox="0 0 440 500" className="absolute inset-0 h-full w-full" aria-hidden>
        {[70, 120, R].map((r, i) => (
          <motion.circle
            key={r}
            cx={CX}
            cy={CY}
            r={r}
            fill="none"
            stroke="var(--color-ink)"
            strokeOpacity={0.12 - i * 0.03}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease, delay: 0.6 + i * 0.25 }}
          />
        ))}
      </svg>

      {/* Aanya and Kabir at the centre, where the story started */}
      <div className="absolute flex -translate-x-1/2 -translate-y-1/2 -space-x-3" style={{ left: CX, top: CY }}>
        <Avatar person={aanya} size={58} className="shadow-card" />
        <Avatar person={kabir} size={58} className="shadow-card" />
      </div>

      {RING.map((n, i) => {
        const a = (n.angle * Math.PI) / 180;
        const Icon = n.icon;
        return (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease, delay: 1.2 + i * 0.12 }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
            style={{ left: CX + R * Math.cos(a), top: CY + R * Math.sin(a) }}
          >
            {n.photo ? (
              <Avatar person={{ id: n.label, name: n.label, photo: n.photo }} size={44} className="shadow-card" />
            ) : (
              Icon && (
                <span className="grid size-11 place-items-center rounded-full bg-paper text-ink-2 shadow-card ring-2 ring-line">
                  <Icon className="size-5" aria-hidden />
                </span>
              )
            )}
            <span className="whitespace-nowrap rounded-full border border-line bg-paper px-2 py-0.5 text-[10.5px] font-medium text-ink-2">{n.label}</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* 12 · Final brand reveal                                             */
/* ------------------------------------------------------------------ */

/** Two circles, like the Nexora mark: Aanya and Kabir drift together until they overlap. */
const ECHOES: Array<{ kind: "need" | "offer"; text: string; className: string; delay: number }> = [
  { kind: "need", text: "Stage & AV for 1,500 guests", className: "left-0 top-[18px]", delay: 1.6 },
  { kind: "offer", text: "Solid-wood furniture", className: "right-0 top-[52px]", delay: 1.8 },
  { kind: "offer", text: "An 8,000 sq ft office floor", className: "left-0 top-[368px]", delay: 2.0 },
  { kind: "need", text: "A garment manufacturer", className: "right-0 top-[402px]", delay: 2.2 },
];

function Echo({ kind, text, className, delay, i }: (typeof ECHOES)[number] & { i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease, delay }}
      className={cn("absolute", className)}
    >
      <motion.span
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: delay + 0.6 }}
        className="flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-[11.5px] font-medium shadow-card"
      >
        <span className={cn("size-1.5 rounded-full", kind === "need" ? "bg-need" : "bg-accent")} aria-hidden />
        <span className={cn("font-mono text-[9px] uppercase tracking-[0.12em]", kind === "need" ? "text-need" : "text-accent-strong")}>
          {kind === "need" ? "Needs" : "Offers"}
        </span>
        {text}
      </motion.span>
    </motion.div>
  );
}

export function SceneFinal() {
  return (
    <div className="relative h-full w-full">
      {ECHOES.map((e, i) => (
        <Echo key={e.text} {...e} i={i} />
      ))}

      {/* Aanya: the ring of the mark */}
      <motion.div
        initial={{ x: -70, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease }}
        className="absolute left-[50px] top-[100px] size-[200px] overflow-hidden rounded-full border-[7px] border-ink bg-line shadow-lift"
      >
        <Image src={aanya.photo} alt="Aanya" fill sizes="220px" className="object-cover" />
      </motion.div>
      {/* Kabir: the filled circle of the mark */}
      <motion.div
        initial={{ x: 70, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease }}
        className="absolute left-[190px] top-[100px] size-[200px] overflow-hidden rounded-full border-[7px] border-accent bg-line shadow-lift"
      >
        <Image src={kabir.photo} alt="Kabir" fill sizes="220px" className="object-cover" />
        <div className="absolute inset-0 bg-accent/10" />
      </motion.div>
      {/* Where they meet */}
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.3 }}
        className="absolute left-[209px] top-[189px] size-[22px] rounded-full bg-ink ring-4 ring-paper"
        aria-hidden
      />

      <Appear delay={1.1} className="absolute left-0 top-[312px]">
        <p className="rounded-xl bg-need-soft px-3 py-1.5 text-[12px] leading-tight">
          <span className="font-semibold">Aanya</span> needs a manufacturer
        </p>
      </Appear>
      <Appear delay={1.25} className="absolute right-0 top-[312px]">
        <p className="rounded-xl bg-accent-soft px-3 py-1.5 text-[12px] leading-tight">
          <span className="font-semibold">Kabir</span> offers manufacturing
        </p>
      </Appear>

      <Appear delay={2.5} className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2.5">
        <LogoMark className="h-6 w-9" />
        <span className="text-[22px] font-semibold tracking-[-0.03em]">Nexora</span>
        <span className="ml-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3">Discover. Connect. Grow.</span>
      </Appear>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export const scenes = [
  SceneIdea,
  SceneKabir,
  SceneApart,
  SceneNexora,
  SceneSearch,
  SceneProfile,
  SceneEnquiry,
  SceneReply,
  SceneReal,
  SceneIndustries,
  SceneVision,
  SceneFinal,
];
