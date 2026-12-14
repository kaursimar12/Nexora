"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Search, Sparkles } from "lucide-react";
import { cn, ease } from "@/lib/utils";

/** Words that rise into place one after another. */
export function Words({ text, delay = 0, inView = false }: { text: string; delay?: number; inView?: boolean }) {
  const words = text.split(" ");
  // The line as a whole is watched (each word starts clipped, so it can't be watched itself).
  return (
    <motion.span
      aria-label={text}
      initial="hidden"
      {...(inView ? { whileInView: "show", viewport: { once: true, amount: 0.5 } } : { animate: "show" })}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.75, ease, delay: delay + i * 0.06 } } }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** "Offers …" (violet) or "Looking for …" (blue). */
export function Chip({ kind, text, delay = 0, light = false, className }: { kind: "offer" | "need"; text: string; delay?: number; light?: boolean; className?: string }) {
  const offer = kind === "offer";
  return (
    <motion.span
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease, delay }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium",
        light
          ? offer
            ? "bg-[#efe9fd] text-[#5b34c7]"
            : "bg-[#e8eefc] text-[#2a4fc4]"
          : offer
            ? "bg-[#8057E8] text-white"
            : "bg-[#4169E1] text-white",
        className,
      )}
    >
      {offer ? <Sparkles className="size-3.5" /> : <Search className="size-3.5" />}
      <span className="opacity-80">{offer ? "Offers" : "Looking for"}</span>
      <span>{text}</span>
    </motion.span>
  );
}

/** The small label above each scene. */
export function SceneLabel({ n, children, dark = false }: { n: number; children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]", dark ? "text-white/60" : "text-[#78809a]")}>
      <span className={dark ? "text-[#a98bff]" : "text-[#8057E8]"}>{String(n).padStart(2, "0")}</span>
      <span className={cn("h-px w-8", dark ? "bg-white/25" : "bg-[#cfd5ea]")} />
      {children}
    </p>
  );
}

/** A clear marker that a screen is a design preview, not a live feature. */
export function PreviewNote({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
        dark ? "border-white/15 text-white/60" : "border-[#e3e7f5] bg-white text-[#78809a]",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-amber-400" />
      Product preview
    </span>
  );
}

export function Face({ src, size = 40, className, ring }: { src: string; size?: number; className?: string; ring?: string }) {
  return (
    <span className={cn("relative inline-block shrink-0 overflow-hidden rounded-full bg-[#e3e7f5]", ring, className)} style={{ width: size, height: size }}>
      <Image src={src} alt="" fill sizes={`${size * 2}px`} className="object-cover" />
    </span>
  );
}

/** A minimal browser window for product screens. */
export function Browser({ children, url = "nexora.in", className }: { children: ReactNode; url?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[22px] border border-[#e3e7f5] bg-white shadow-[0_40px_80px_-36px_rgb(23_37_84/0.4)]", className)}>
      <div className="flex items-center gap-3 border-b border-[#eef1f8] bg-[#fafbff] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff6b6b]/70" />
          <span className="size-2.5 rounded-full bg-[#ffc14d]/70" />
          <span className="size-2.5 rounded-full bg-[#3ecf8e]/70" />
        </span>
        <span className="mx-auto w-full max-w-xs truncate rounded-full bg-white px-3 py-1 text-center text-[11px] text-[#78809a] ring-1 ring-[#eef1f8]">{url}</span>
        <span className="w-10" aria-hidden />
      </div>
      {children}
    </div>
  );
}

/** Fade-and-rise on scroll into view. */
export function Rise({ children, delay = 0, className, y = 20 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
