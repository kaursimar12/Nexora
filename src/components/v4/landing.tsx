"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { JoinProvider } from "@/components/join/join-provider";
import { V4Nav } from "./nav";
import { Hero } from "./scenes/hero";
import { Scattered } from "./scenes/scattered";
import { Together } from "./scenes/together";
import { Product } from "./scenes/product";
import { Profile } from "./scenes/profile";
import { BothSides } from "./scenes/both-sides";
import { Audiences } from "./scenes/audiences";
import { Ecosystem } from "./scenes/ecosystem";
import { Reveal } from "./scenes/reveal";
import { V4Footer } from "./footer";

/**
 * The landing page: the two-sided idea → the problem → Nexora → how it works for a buyer and a
 * provider → trust → one person on both sides → who it starts with → the vision → join.
 */
export function V4Landing() {
  // A reload always starts from the top: no restored scroll position, no jump to a #section.
  useEffect(() => {
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <JoinProvider>
        <div className="bg-white text-[#172033]">
          <V4Nav />
          <main>
            <Hero />
            <Scattered />
            <Together />
            <Product />
            <Profile />
            <BothSides />
            <Audiences />
            <Ecosystem />
            <Reveal />
          </main>
          <V4Footer />
        </div>
      </JoinProvider>
    </MotionConfig>
  );
}
