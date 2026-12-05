"use client";

import { MotionConfig } from "motion/react";
import { JoinProvider } from "@/components/join/join-provider";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { ProfileBuilder } from "@/components/sections/profile-builder";
import { Bridge } from "@/components/sections/bridge";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

/**
 * The landing page in four sections:
 * everyone has something to offer → add your profile and get found →
 * the right people find each other → contact us.
 */
export function Landing() {
  return (
    <MotionConfig reducedMotion="user">
      <JoinProvider>
        <Navbar />
        <main>
          <Hero />
          <ProfileBuilder />
          <Bridge />
          <Contact />
        </main>
        <Footer />
      </JoinProvider>
    </MotionConfig>
  );
}
