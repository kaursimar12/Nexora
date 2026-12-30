"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { BadgeCheck, Clock, MapPin, MessageCircle, Phone, PhoneOff, Search, Send, Store, Star, X } from "lucide-react";
import { useJoin } from "@/components/join/join-provider";
import { cn, ease } from "@/lib/utils";
import { NEHA, PROFILE } from "../data";
import { Thread } from "../thread";
import { Face, PreviewNote, Rating, Rise, SceneLabel, Verified, Words } from "../ui";

const TABS = ["Offerings", "Requirements", "Reviews"] as const;
type Tab = (typeof TABS)[number];
type Action = "Enquire" | "Call" | "Message";

const TRUST = [
  { icon: BadgeCheck, title: "Verified profiles", text: "A badge shows that the business, its phone number and its address have been checked." },
  { icon: Star, title: "Reviews and ratings", text: "Left by people who actually sent an enquiry, so they mean something." },
  { icon: Clock, title: "Response signals", text: "See how quickly someone usually replies before you write to them." },
];

/** A business profile you can click through, and the signals that make it believable. */
export function Profile() {
  const [tab, setTab] = useState<Tab>("Offerings");
  // Which way of getting in touch is being previewed, if any.
  const [action, setAction] = useState<Action | null>(null);
  const { openJoin } = useJoin();

  return (
    <section id="trust" className="relative isolate flex min-h-svh flex-col justify-center bg-[#fffaf3] py-24">
      <Thread strands={[{ d: "M50 0 C 50 12, 97 12, 97 45 C 97 78, 50 86, 50 100" }]} />
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div>
          <SceneLabel n={4}>Trust</SceneLabel>
          <h2 className="mt-4 font-semibold tracking-[-0.03em] text-[clamp(1.64rem,3.6vw,3.0rem)] leading-[1.04] text-[#172033]">
            <Words inView text="Know who you’re dealing with, before you call." />
          </h2>
          <ul className="mt-8 space-y-5">
            {TRUST.map((t, i) => (
              <li key={t.title}>
                <Rise delay={i * 0.12} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-[#8057E8] shadow-card">
                    <t.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold text-[#172033]">{t.title}</span>
                    <span className="block max-w-md text-[14.5px] leading-relaxed text-[#4a5370]">{t.text}</span>
                  </span>
                </Rise>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => openJoin("offer")} className="btn-primary mt-9 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold">
            <Store className="size-4" /> Create your business profile
          </button>
          <p className="mt-3 text-[13px] text-[#78809a]">Join early and your page is there when buyers start searching.</p>
        </div>

        <Rise className="overflow-hidden rounded-[28px] border border-[#eadfce] bg-white shadow-[0_50px_90px_-45px_rgb(23_37_84/0.45)]">
          <div className="relative h-32 sm:h-40">
            <Image src="/v4/packaging.jpg" alt="Workers packing goods at a packaging unit" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <PreviewNote className="absolute right-4 top-4" />
          </div>
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-semibold text-[#172033]">{NEHA.business}</h3>
                <p className="mt-1 flex items-center gap-1 text-[13px] text-[#78809a]">
                  <MapPin className="size-3.5" /> Chakan, Pune · delivers to Pune and Mumbai
                </p>
              </div>
              <Face src={NEHA.photo} size={44} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {/* Each signal lands in turn: checked, then rated, then how fast they answer */}
              <motion.span className="inline-flex" initial={{ opacity: 0, scale: 2.4, rotate: -14 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.5 }}>
                <Verified />
              </motion.span>
              <Score />
              <motion.span className="inline-flex items-center gap-1 text-[12px] text-[#4a5370]" initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 1 }} transition={{ duration: 0.5, delay: 2 }}>
                <Clock className="size-3.5" /> Usually replies within a day
              </motion.span>
            </div>

            <div className="mt-5 flex gap-1 border-b border-[#eef1f8]" role="tablist" aria-label={`${NEHA.business} profile`}>
              {TABS.map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setAction(null); }} className={cn("relative px-3 pb-3 pt-1 text-[14px] font-medium", tab === t ? "text-[#172033]" : "text-[#78809a]")}>
                  {t}
                  {tab === t && <motion.span layoutId="profile-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[#8057E8]" />}
                </button>
              ))}
            </div>

            <div className="mt-4 min-h-[190px]" role="tabpanel">
              <AnimatePresence mode="wait">
                {action ? (
                  <ContactPreview key={action} action={action} onClose={() => setAction(null)} onJoin={() => openJoin("discover")} />
                ) : (
                <motion.ul key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className="space-y-2">
                  {tab === "Offerings" &&
                    PROFILE.offerings.map((o) => (
                      <li key={o.name} className="flex items-center justify-between gap-3 rounded-2xl bg-[#faf8ff] px-4 py-3 text-[14px]">
                        <span className="flex items-center gap-2.5 font-medium text-[#172033]">
                          <Store className="size-4 text-[#8057E8]" /> {o.name}
                        </span>
                        <span className="text-[12.5px] text-[#78809a]">{o.detail}</span>
                      </li>
                    ))}
                  {tab === "Requirements" &&
                    PROFILE.requirements.map((r) => (
                      <li key={r} className="flex items-center gap-2.5 rounded-2xl bg-[#f6f8ff] px-4 py-3 text-[14px] font-medium text-[#172033]">
                        <Search className="size-4 text-[#4169E1]" /> {r}
                      </li>
                    ))}
                  {tab === "Reviews" &&
                    PROFILE.reviews.map((r) => (
                      <li key={r.by} className="rounded-2xl border border-[#eef1f8] px-4 py-3">
                        <p className="flex items-center justify-between gap-3 text-[13px] font-semibold text-[#172033]">
                          {r.by} <Rating value={r.stars} />
                        </p>
                        <p className="mt-1 text-[13.5px] leading-snug text-[#4a5370]">{r.text}</p>
                      </li>
                    ))}
                </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-[13px] font-medium">
              {(
                [
                  { icon: Send, label: "Enquire" },
                  { icon: Phone, label: "Call" },
                  { icon: MessageCircle, label: "Message" },
                ] as const
              ).map((a) => (
                <button
                  key={a.label}
                  type="button"
                  aria-pressed={action === a.label}
                  onClick={() => setAction(a.label)}
                  className={cn("inline-flex h-11 items-center justify-center gap-1.5 rounded-full border", action === a.label ? "border-[#172033] bg-[#172033] text-white" : "border-[#e3e7f5] text-[#172033] hover:bg-[#f4f6ff]")}
                >
                  <a.icon className="size-4" /> {a.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-[#78809a]">Sample profile. Ratings and reviews are illustrative.</p>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/** The rating and review count climb to their values when first seen. */
function Score() {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 1 });
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!seen || reduce) return;
    const controls = animate(0, 1, { duration: 1.4, delay: 0.8, ease: "easeOut", onUpdate: setK });
    return () => controls.stop();
  }, [seen, reduce]);
  const t = reduce ? 1 : k;
  return (
    <span ref={ref} className="inline-flex tabular-nums">
      <Rating value={(4.8 * t).toFixed(1)} count={Math.round(32 * t)} />
    </span>
  );
}

/** What each contact button would do. Nothing is sent: the way through is early access. */
function ContactPreview({ action, onClose, onJoin }: { action: Action; onClose: () => void; onJoin: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className="rounded-2xl bg-[#f4f6ff] p-4">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold text-[#172033]">{action === "Enquire" ? "New enquiry" : action === "Call" ? "Calling from Nexora" : "Chat"}</p>
        <button type="button" onClick={onClose} aria-label="Close preview" className="grid size-7 place-items-center rounded-full text-[#78809a] hover:bg-white">
          <X className="size-4" />
        </button>
      </div>

      {action === "Enquire" && (
        <dl className="mt-2 space-y-1.5 text-[13px]">
          {[
            ["Product", "Food-grade boxes"],
            ["Quantity", "2,000 a month"],
            ["Needed by", "Next month"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between rounded-xl bg-white px-3 py-2">
              <dt className="text-[#78809a]">{k}</dt>
              <dd className="font-medium text-[#172033]">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      {action === "Call" && (
        <div className="mt-2 flex flex-col items-center gap-2 py-2">
          <Face src={NEHA.photo} size={52} ring="ring-4 ring-emerald-200" />
          <p className="text-[14px] font-semibold text-[#172033]">{NEHA.name}</p>
          <p className="text-[12px] text-[#78809a]">Ringing…</p>
          <button type="button" onClick={onClose} aria-label="End call" className="grid size-9 place-items-center rounded-full bg-[#e4572e] text-white">
            <PhoneOff className="size-4" />
          </button>
        </div>
      )}

      {action === "Message" && (
        <div className="mt-2 space-y-2 text-[13px] leading-snug">
          <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#4169E1] px-3 py-2 text-white">Do you make boxes with a printed logo?</p>
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-[#172033]">
            Yes, from 500 units. I can send a sample.
          </motion.p>
        </div>
      )}

      <button type="button" onClick={onJoin} className="btn-primary mt-3 h-10 w-full rounded-full text-[13px] font-semibold">
        Join early access to {action === "Enquire" ? "send enquiries" : action === "Call" ? "call businesses" : "message businesses"}
      </button>
    </motion.div>
  );
}
