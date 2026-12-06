"use client";

import { MotionConfig } from "motion/react";
import { JoinProvider } from "@/components/join/join-provider";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { StreetStory } from "@/components/sections/street-story";
import { Explore } from "@/components/sections/explore";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

/**
 * The landing page in four sections:
 * hero (a live demo of a need meeting an offer) → how it works (the street story) →
 * who it is for → contact.
 */
export function Landing() {
  return (
    <MotionConfig reducedMotion="user">
      <JoinProvider>
        <Navbar />
        <main>
          <Hero />
          <StreetStory />
          <Explore />
          <Contact />
        </main>
        <Footer />
      </JoinProvider>
    </MotionConfig>
  );
}
