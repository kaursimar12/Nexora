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
  { href: "#story", label: "How it works" },
  { href: "#explore", label: "Who it's for" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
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
          "relative mx-auto flex h-14 max-w-[1536px] items-center justify-between rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-500",
          scrolled || open
            ? "border-line/80 bg-paper/95 shadow-card backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <a href="#top" className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" aria-label="Nexora home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <VersionSwitcher />
          <div className="hidden sm:block">
            <Button variant="primary" onClick={() => openJoin("both")}>
              Join early access
            </Button>
          </div>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {/* Reading progress through the story */}
        <motion.span
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className={cn(
            "pointer-events-none absolute inset-x-8 -bottom-px h-px origin-left bg-accent transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
            className="mx-auto mt-2 max-w-[1536px] origin-top rounded-3xl border border-line bg-paper/95 p-3 shadow-lift backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-[17px] font-medium text-ink transition-colors hover:bg-canvas"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              variant="accent"
              size="lg"
              className="mt-2 w-full"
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
