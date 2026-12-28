"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Bell, Box, Check, Clock, ImagePlus, MapPin, MousePointer2, Package, Search, Send, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { LogoMark } from "@/components/ui/logo";
import { cn, ease } from "@/lib/utils";
import { ARJUN, ENQUIRY, NEHA, PROVIDERS, REPLY } from "../data";
import { Face, Rating, Verified } from "../ui";

/** Types out `text` once, after `delay` ms. Shows it whole when motion is reduced. */
function useTyped(text: string, speed = 28, delay = 300) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let t: number;
    const tick = () => {
      i += 1;
      setN(i);
      if (i < text.length) t = window.setTimeout(tick, speed);
    };
    t = window.setTimeout(tick, delay);
    return () => window.clearTimeout(t);
  }, [text, speed, delay, reduce]);
  return reduce ? text : text.slice(0, n);
}

function AppBar({ who, photo }: { who: string; photo: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[#eef1f8] px-5 py-3">
      <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172033]">
        <LogoMark className="text-[#172033]" /> Nexora
      </span>
      <span className="inline-flex items-center gap-2 text-[12px] text-[#4a5370]">
        <Face src={photo} size={26} /> {who}
      </span>
    </div>
  );
}

const pop = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease, delay: 0.15 + i * 0.12 },
});

/* ------------------------------------------------------------------ */
/* Arjun: looking for packaging                                        */
/* ------------------------------------------------------------------ */

export function ArjunScreen({ step }: { step: number }) {
  return (
    <div className="flex h-full flex-col">
      <AppBar who="Arjun" photo={ARJUN.photo} />
      <div className="relative flex-1 overflow-hidden p-5 sm:p-7">
        {step === 0 && <AHome />}
        {step === 1 && <ASearch />}
        {step === 2 && <AResults />}
        {step === 3 && <AProfile />}
        {step === 4 && <ADetails />}
        {step === 5 && <AContact />}
      </div>
    </div>
  );
}

function AHome() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <motion.p {...pop(0)} className="text-[20px] sm:text-[22px] font-semibold text-[#172033]">
        Good morning, Arjun
      </motion.p>
      <motion.p {...pop(1)} className="mt-1 text-[14px] text-[#78809a]">
        What are you here for today?
      </motion.p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <motion.div {...pop(2)} className="relative rounded-2xl bg-gradient-to-br from-[#4169E1] to-[#2f52c8] p-5 text-white">
          <Search className="size-5" />
          <p className="mt-6 text-[15px] sm:text-[17px] font-semibold">I need something</p>
          <p className="text-[12.5px] text-white/75">Find people and businesses</p>
          {!reduce && (
            <motion.span
              className="absolute inset-0 rounded-2xl ring-4 ring-[#4169E1]/40"
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: [0, 1, 0], scale: [1, 1.04, 1.06] }}
              transition={{ duration: 0.8, delay: 1.9 }}
            />
          )}
        </motion.div>
        <motion.div {...pop(3)} className="rounded-2xl border border-[#e3e7f5] bg-[#faf8ff] p-5 text-[#172033]">
          <Sparkles className="size-5 text-[#8057E8]" />
          <p className="mt-6 text-[15px] sm:text-[17px] font-semibold">I have something to offer</p>
          <p className="text-[12.5px] text-[#78809a]">Show what you do</p>
        </motion.div>
      </div>
      {!reduce && (
        <motion.span
          aria-hidden
          className="absolute left-0 top-0 text-[#172033] drop-shadow"
          initial={{ x: 420, y: 260, opacity: 0 }}
          animate={{ x: 150, y: 150, opacity: 1, scale: [1, 1, 0.85, 1] }}
          transition={{ duration: 1.4, ease, delay: 0.6, scale: { times: [0, 0.8, 0.9, 1], duration: 1.6, delay: 0.6 } }}
        >
          <MousePointer2 className="size-6 fill-white" />
        </motion.span>
      )}
    </div>
  );
}

function ASearch() {
  const q = useTyped("food packaging suppliers", 55, 250);
  const done = q.length >= "food packaging suppliers".length;
  return (
    <div>
      <div className="flex items-center gap-3 rounded-2xl border-2 border-[#4169E1] bg-white px-4 py-3.5 shadow-[0_0_0_6px_rgb(65_105_225/0.12)]">
        <Search className="size-5 text-[#4169E1]" />
        <span className="text-[15px] sm:text-[17px] text-[#172033]">
          {q}
          <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-blink bg-[#172033]" />
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          { icon: MapPin, t: "Near Pune" },
          { icon: Package, t: "Food-grade" },
          { icon: Box, t: "Small batches" },
        ].map((c, i) => (
          <motion.span
            key={c.t}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={done ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.35, delay: i * 0.12 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#e8eefc] px-3 py-1.5 text-[13px] font-medium text-[#2a4fc4]"
          >
            <c.icon className="size-3.5" /> {c.t}
          </motion.span>
        ))}
      </div>
      <div className="mt-8 space-y-3" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={done ? { opacity: 1 } : {}} transition={{ delay: 0.4 + i * 0.1 }} className="h-16 animate-pulse rounded-2xl bg-[#f4f6ff]" />
        ))}
      </div>
    </div>
  );
}

function AResults({ open = false }: { open?: boolean }) {
  return (
    <div>
      <p className="text-[13px] text-[#78809a]">
        Businesses that offer <span className="font-medium text-[#172033]">food packaging</span> near Pune
      </p>
      <div className="mt-4 space-y-3">
        {PROVIDERS.map((p, i) => (
          <motion.div
            key={p.name}
            {...pop(i)}
            className={cn(
              "flex items-center gap-4 rounded-2xl border p-3.5",
              i === 0 ? "border-[#4169E1]/50 bg-[#f6f8ff] shadow-[0_10px_30px_-18px_rgb(65_105_225/0.8)]" : "border-[#eef1f8]",
              open && i > 0 && "opacity-50",
            )}
          >
            <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#efe9fd] text-[#8057E8]">
              {p.photo ? <Image src={p.photo} alt="" fill sizes="96px" className="object-cover" /> : <Package className="size-5" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-semibold text-[#172033]">
                {p.name}
                {p.verified && <Verified />}
                <Rating value={p.rating} />
              </span>
              <span className="block truncate text-[13px] text-[#4a5370]">
                <span className="text-[#8057E8]">Offers</span> {p.offer}
              </span>
            </span>
            <span className="hidden items-center gap-1 text-[12px] text-[#78809a] sm:inline-flex">
              <MapPin className="size-3" /> {p.place}
            </span>
            {i === 0 && <span className="rounded-full bg-[#4169E1] px-3 py-1.5 text-[12px] font-medium text-white">View</span>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ProfileHead() {
  return (
    <>
      <div className="relative -mx-5 -mt-5 h-28 sm:-mx-7 sm:-mt-7 sm:h-32">
        <Image src="/v4/packaging.jpg" alt="" fill sizes="800px" className="object-cover" style={{ objectPosition: "50% 60%" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="flex items-end gap-3">
        <span className="relative -mt-8 grid size-16 shrink-0 place-items-center rounded-2xl border-4 border-white bg-[#efe9fd] text-[#8057E8] shadow">
          <Package className="size-6" />
        </span>
        <div className="pb-1 pt-3">
          <p className="text-[16px] sm:text-[18px] font-semibold leading-tight text-[#172033]">{NEHA.business}</p>
          <p className="flex items-center gap-1 text-[12.5px] text-[#78809a]">
            <MapPin className="size-3" /> Chakan, Pune · Packaging manufacturer
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-2">
            <Verified />
            <Rating value="4.8" count={32} />
          </p>
        </div>
      </div>
    </>
  );
}

function AProfile() {
  return (
    <div>
      <ProfileHead />
      <motion.p {...pop(1)} className="mt-4 flex items-center gap-2 text-[13px] text-[#4a5370]">
        <Face src={NEHA.photo} size={22} /> Run by <span className="font-medium text-[#172033]">{NEHA.name}</span>
      </motion.p>
      <motion.p {...pop(2)} className="mt-3 max-w-lg text-[14px] leading-relaxed text-[#4a5370]">
        We make food-grade boxes, containers and paper bags for restaurants, cloud kitchens and sweet shops. Small batches welcome.
      </motion.p>
      <motion.div {...pop(3)} className="mt-4 flex flex-wrap gap-2">
        {["Food boxes", "Containers", "Paper bags", "Custom printing"].map((t) => (
          <span key={t} className="rounded-full bg-[#efe9fd] px-3 py-1 text-[12.5px] font-medium text-[#5b34c7]">
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function ADetails() {
  const facts: [ReactNode, string, string][] = [
    [<ShoppingBag key="a" className="size-4" />, "Minimum order", "500 units"],
    [<Clock key="b" className="size-4" />, "Lead time", "7 to 10 days"],
    [<Truck key="c" className="size-4" />, "Delivers to", "Pune and Mumbai"],
    [<Sparkles key="d" className="size-4" />, "Custom printing", "Yes, with your logo"],
  ];
  return (
    <div>
      <p className="text-[15px] font-semibold text-[#172033]">{NEHA.business} · details</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {facts.map(([icon, k, v], i) => (
          <motion.div key={k} {...pop(i)} className="rounded-2xl border border-[#eef1f8] p-4">
            <span className="grid size-8 place-items-center rounded-lg bg-[#efe9fd] text-[#8057E8]">{icon}</span>
            <p className="mt-3 text-[12px] text-[#78809a]">{k}</p>
            <p className="text-[15px] font-semibold text-[#172033]">{v}</p>
          </motion.div>
        ))}
      </div>
      <motion.div {...pop(4)} className="mt-4 grid grid-cols-3 gap-2">
        {["50% 30%", "20% 70%", "80% 60%"].map((pos) => (
          <span key={pos} className="relative h-20 overflow-hidden rounded-xl">
            <Image src="/v4/packaging.jpg" alt="" fill sizes="200px" className="object-cover" style={{ objectPosition: pos }} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function AContact() {
  const msg = useTyped(ENQUIRY, 16, 300);
  const sent = msg.length >= ENQUIRY.length;
  return (
    <div>
      <p className="flex items-center gap-2 text-[15px] font-semibold text-[#172033]">
        Enquiry to <Face src={NEHA.photo} size={22} /> {NEHA.business}
      </p>
      <div className="mt-4 min-h-[150px] rounded-2xl border border-[#e3e7f5] bg-[#fafbff] p-4 text-[15px] leading-relaxed text-[#172033]">
        {msg}
        {!sent && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-[#172033]" />}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[12px] text-[#78809a]">Goes straight to Neha</span>
        <motion.span
          animate={sent ? { backgroundColor: "#16a34a" } : { backgroundColor: "#4169E1" }}
          transition={{ duration: 0.3, delay: sent ? 0.4 : 0 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-white"
        >
          {sent ? <Check className="size-4" /> : <Send className="size-4" />}
          {sent ? "Enquiry sent" : "Send enquiry"}
        </motion.span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Neha: offering packaging                                            */
/* ------------------------------------------------------------------ */

export function NehaScreen({ step }: { step: number }) {
  return (
    <div className="flex h-full flex-col">
      <AppBar who="Neha" photo={NEHA.photo} />
      <div className="relative flex-1 overflow-hidden p-5 sm:p-7">
        {step === 0 && <NCreate />}
        {step === 1 && <NShowcase />}
        {step === 2 && <NDetails />}
        {step === 3 && <NDiscoverable />}
        {step === 4 && <NEnquiry />}
        {step === 5 && <NReply />}
      </div>
    </div>
  );
}

function Field({ label, value, i }: { label: string; value: string; i: number }) {
  const v = useTyped(value, 40, 250 + i * 700);
  return (
    <motion.label {...pop(i)} className="block">
      <span className="text-[12px] font-medium text-[#78809a]">{label}</span>
      <span className="mt-1 flex h-11 items-center rounded-xl border border-[#e3e7f5] bg-white px-3.5 text-[15px] text-[#172033]">{v}</span>
    </motion.label>
  );
}

function NCreate() {
  return (
    <div>
      <p className="text-[18px] sm:text-[20px] font-semibold text-[#172033]">Create your business page</p>
      <p className="text-[13px] text-[#78809a]">Tell people what you do. You can add more later.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Business name" value={NEHA.business} i={0} />
        <Field label="Location" value="Chakan, Pune" i={1} />
      </div>
      <motion.div {...pop(3)} className="mt-5">
        <span className="text-[12px] font-medium text-[#78809a]">What do you do?</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Packaging", "Manufacturing", "Food-grade", "Printing"].map((t, i) => (
            <motion.span
              key={t}
              initial={{ backgroundColor: "#f4f6ff", color: "#4a5370" }}
              animate={{ backgroundColor: "#8057E8", color: "#ffffff" }}
              transition={{ delay: 1.8 + i * 0.25 }}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium"
            >
              {t}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function NShowcase() {
  const items = [
    { t: "Food boxes", pos: "50% 30%" },
    { t: "Containers", pos: "20% 70%" },
    { t: "Paper bags", pos: "80% 60%" },
  ];
  return (
    <div>
      <p className="text-[16px] sm:text-[18px] font-semibold text-[#172033]">Show what you make</p>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {items.map((it, i) => (
          <motion.div key={it.t} {...pop(i)}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#f4f6ff]">
              <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 + i * 0.4, duration: 0.5 }}>
                <Image src="/v4/packaging.jpg" alt="" fill sizes="240px" className="object-cover" style={{ objectPosition: it.pos }} />
              </motion.div>
              <motion.span
                className="absolute inset-x-3 bottom-3 h-1.5 origin-left rounded-full bg-[#8057E8]"
                initial={{ scaleX: 0, opacity: 1 }}
                animate={{ scaleX: 1, opacity: 0 }}
                transition={{ scaleX: { duration: 0.8, delay: 0.1 + i * 0.4 }, opacity: { delay: 1 + i * 0.4 } }}
              />
            </div>
            <p className="mt-2 text-[13px] font-medium text-[#172033]">{it.t}</p>
          </motion.div>
        ))}
      </div>
      <motion.p {...pop(4)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-[#cfd5ea] px-3 py-1.5 text-[12.5px] text-[#78809a]">
        <ImagePlus className="size-3.5" /> Add photos of your work
      </motion.p>
    </div>
  );
}

function NDetails() {
  const rows = [
    ["Minimum order", "500 units"],
    ["Lead time", "7 to 10 days"],
    ["Delivers to", "Pune and Mumbai"],
    ["Custom printing", "Yes"],
  ];
  return (
    <div>
      <p className="text-[16px] sm:text-[18px] font-semibold text-[#172033]">Add the details buyers ask about</p>
      <div className="mt-5 divide-y divide-[#eef1f8] rounded-2xl border border-[#e3e7f5]">
        {rows.map(([k, v], i) => (
          <motion.div key={k} {...pop(i)} className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[14px] text-[#4a5370]">{k}</span>
            <motion.span initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.3 }} className="flex items-center gap-2 text-[14px] font-semibold text-[#172033]">
              {v} <Check className="size-4 text-emerald-600" />
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function NDiscoverable() {
  return (
    <div>
      <div className="flex items-center justify-between rounded-2xl border border-[#e3e7f5] p-4">
        <div>
          <p className="text-[15px] font-semibold text-[#172033]">Show my business in search</p>
          <p className="text-[12.5px] text-[#78809a]">People looking for what you offer can find you</p>
        </div>
        <motion.span
          className="flex h-7 w-12 items-center rounded-full p-1"
          initial={{ backgroundColor: "#e3e7f5" }}
          animate={{ backgroundColor: "#8057E8" }}
          transition={{ delay: 0.7 }}
        >
          <motion.span className="size-5 rounded-full bg-[#fff] shadow" initial={{ x: 0 }} animate={{ x: 20 }} transition={{ delay: 0.7, type: "spring", stiffness: 500, damping: 30 }} />
        </motion.span>
      </div>
      <motion.p {...pop(3)} className="mt-6 text-[12px] font-medium uppercase tracking-[0.12em] text-[#78809a]">
        How people will see you
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease, delay: 1.2 }}
        className="mt-3 flex items-center gap-4 rounded-2xl border border-[#8057E8]/40 bg-[#faf8ff] p-3.5 shadow-[0_14px_34px_-20px_rgb(128_87_232/0.9)]"
      >
        <span className="relative size-12 shrink-0 overflow-hidden rounded-xl">
          <Image src="/v4/packaging.jpg" alt="" fill sizes="96px" className="object-cover" />
        </span>
        <span className="min-w-0">
          <span className="block text-[15px] font-semibold text-[#172033]">{NEHA.business}</span>
          <span className="block truncate text-[13px] text-[#4a5370]">
            <span className="text-[#8057E8]">Offers</span> Food-grade boxes, containers and paper bags
          </span>
        </span>
      </motion.div>
      <motion.div {...pop(6)} className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px] text-[#78809a]">
        Found by searches like
        {["food packaging", "food boxes", "paper bags"].map((t) => (
          <span key={t} className="rounded-full bg-[#e8eefc] px-2.5 py-1 font-medium text-[#2a4fc4]">
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function NEnquiry() {
  return (
    <div>
      <p className="text-[16px] sm:text-[18px] font-semibold text-[#172033]">Your business page</p>
      <div className="mt-4 space-y-2" aria-hidden>
        <div className="h-14 rounded-2xl bg-[#f4f6ff]" />
        <div className="h-14 rounded-2xl bg-[#f4f6ff]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.5 }}
        className="absolute inset-x-5 top-5 rounded-2xl border border-[#4169E1]/30 bg-white p-4 shadow-[0_24px_50px_-20px_rgb(23_37_84/0.45)] sm:inset-x-7 sm:top-7"
      >
        <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#4169E1]">
          <Bell className="size-3.5" /> New enquiry
        </p>
        <div className="mt-3 flex items-start gap-3">
          <Face src={ARJUN.photo} size={40} />
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-[#172033]">
              {ARJUN.name} <span className="font-normal text-[#78809a]">· {ARJUN.business}</span>
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#4a5370]">{ENQUIRY}</p>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <span className="rounded-full bg-[#8057E8] px-4 py-2 text-[13px] font-medium text-white">Reply</span>
        </div>
      </motion.div>
    </div>
  );
}

function NReply() {
  const r = useTyped(REPLY, 22, 700);
  const done = r.length >= REPLY.length;
  return (
    <div className="flex h-full flex-col">
      <p className="flex items-center gap-2 text-[14px] font-semibold text-[#172033]">
        <Face src={ARJUN.photo} size={26} /> {ARJUN.name} <span className="font-normal text-[#78809a]">· {ARJUN.business}</span>
      </p>
      <div className="mt-4 flex-1 space-y-3">
        <motion.p {...pop(0)} className="max-w-[80%] rounded-2xl rounded-bl-sm bg-[#e8eefc] px-4 py-2.5 text-[14px] leading-relaxed text-[#172033]">
          {ENQUIRY}
        </motion.p>
        {r && (
          <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-[#8057E8] px-4 py-2.5 text-[14px] leading-relaxed text-white">
            {r}
            {!done && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-white" />}
          </p>
        )}
        {done && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-right text-[11px] text-[#78809a]">
            Sent · Neha and Arjun are now talking
          </motion.p>
        )}
      </div>
    </div>
  );
}
