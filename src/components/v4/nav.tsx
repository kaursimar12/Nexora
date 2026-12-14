"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { VersionSwitcher } from "@/components/ui/version-switcher";
import { useJoin } from "@/components/join/join-provider";
import { cn, ease } from "@/lib/utils";

const links = [
  { href: "#apart", label: "The problem" },
  { href: "#product", label: "How it works" },
  { href: "#both", label: "Both sides" },
  { href: "#connections", label: "Who it's for" },
];

export function V4Nav() {
  const { openJoin } = useJoin();
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.nav
        aria-label="Main"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className={cn(
          "relative mx-auto flex h-14 max-w-[1440px] items-center justify-between rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-500",
          scrolled || open ? "border-[#e3e7f5] bg-white/90 shadow-card backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <a href="#top" aria-label="Nexora home" className="rounded-full text-[#172033] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          <Logo />
        </a>
        <ul className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3 py-2 text-sm text-[#4a5370] transition-colors hover:bg-[#172554]/5 hover:text-[#172033]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {/* On phones the switcher lives in the menu, so the bar never overflows */}
          <div className="hidden md:block">
            <VersionSwitcher />
          </div>
          <div className="hidden sm:block">
            <Button variant="primary" onClick={() => openJoin("both")}>
              Join early access
            </Button>
          </div>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-[#172033] hover:bg-[#172554]/5 xl:hidden"
            aria-expanded={open}
            aria-controls="v4-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <motion.span
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className={cn(
            "pointer-events-none absolute inset-x-8 -bottom-px h-px origin-left bg-gradient-to-r from-[#4169E1] to-[#8057E8] transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="v4-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
            className="mx-auto mt-2 max-w-[1440px] rounded-3xl border border-[#e3e7f5] bg-white p-3 shadow-lift xl:hidden"
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-[15px] sm:text-[17px] font-medium text-[#172033] hover:bg-[#f4f6ff]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 border-t border-[#e3e7f5] px-2 pt-3 md:hidden">
              <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#78809a]">Version</p>
              <VersionSwitcher />
            </div>
            <Button
              variant="primary"
              size="lg"
              className="mt-2 w-full sm:hidden"
              onClick={() => {
                setOpen(false);
                openJoin("both");
              }}
            >
              Join early access
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
