"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { JoinProvider } from "@/components/join/join-provider";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Explore } from "@/components/sections/explore";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

/**
 * The landing page in four sections:
 * hero (a live demo of a need meeting an offer) → how it works (Aanya and Kabir's story) →
 * who it is for → contact.
 */
export function Landing() {
  // A reload always starts from the top, at the hero: no restored scroll position, no jump to a #section.
  useEffect(() => {
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    window.addEventListener("load", toTop, { once: true });
    return () => window.removeEventListener("load", toTop);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <JoinProvider>
        <Navbar />
        <main>
          <Hero />
          <HowItWorks />
          <Explore />
          <Contact />
        </main>
        <Footer />
      </JoinProvider>
    </MotionConfig>
  );
}
