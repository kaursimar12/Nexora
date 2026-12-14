"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { JoinProvider } from "@/components/join/join-provider";
import { STORY_VERSIONS, VERSION_KEY, VERSIONS, showVersion, type VersionId } from "@/lib/versions";
import { V4Nav } from "./nav";
import { Opening } from "./scenes/opening";
import { Apart } from "./scenes/apart";
import { Scattered } from "./scenes/scattered";
import { Together } from "./scenes/together";
import { Product } from "./scenes/product";
import { BothSides } from "./scenes/both-sides";
import { Connections } from "./scenes/connections";
import { Vision } from "./scenes/vision";
import { Reveal } from "./scenes/reveal";
import { V4Footer } from "./footer";

/**
 * V4: a new story, told in nine scenes.
 * 1 everyone has something to offer → 2 but they don't find each other → 3 why: everyone searches
 * in different places → 4 Nexora, one place → 5 the product, through Arjun and Neha →
 * 6 the same person on both sides → 7 many kinds of connection → 8 the bigger picture → 9 brand.
 */
/** `version`: "4" for the light look on /v4, "5" for the dark look on /v5. */
export function V4Landing({ version = "4" }: { version?: "4" | "5" }) {
  useEffect(() => {
    showVersion(version);
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      // Leaving the story (for example with the back button): show the last saved look of the home page.
      if (document.documentElement.dataset.version !== version) return;
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(VERSION_KEY);
      } catch {}
      const fallback = VERSIONS.some((v) => v.id === saved && !STORY_VERSIONS.includes(v.id)) ? (saved as VersionId) : "1";
      showVersion(fallback);
    };
  }, [version]);

  return (
    <MotionConfig reducedMotion="user">
      <JoinProvider>
        <div className="bg-white text-[#172033]">
          <V4Nav />
          <main>
            <Opening />
            <Apart />
            <Scattered />
            <Together />
            <Product />
            <BothSides />
            <Connections />
            <Vision />
            <Reveal />
          </main>
          <V4Footer />
        </div>
      </JoinProvider>
    </MotionConfig>
  );
}
