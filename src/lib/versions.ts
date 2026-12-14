"use client";

import { useSyncExternalStore } from "react";

/**
 * Site versions. V1–V3 are the same website in a different look: the colours
 * are CSS variables, and `html[data-version]` swaps the set (see globals.css).
 * V4 is a different website (a new story) and lives on its own route, `/v4`;
 * V5 is that same story in a dark look, on `/v5`.
 * To add a look, add it here and give it a `[data-version="…"]` block in globals.css.
 */
export const VERSIONS = [
  { id: "1", name: "Classic", swatch: ["#f5f3ee", "#e4572e", "#3552c8"] },
  { id: "2", name: "Indigo", swatch: ["#312e81", "#7c3aed", "#f472b6"] },
  { id: "3", name: "Dark", swatch: ["#0a0a0a", "#525252", "#ea580c"] },
  { id: "4", name: "New story", swatch: ["#172554", "#4169E1", "#8057E8"] },
  { id: "5", name: "New story · Dark", swatch: ["#0a0e1a", "#4169E1", "#8057E8"] },
] as const;

/** The route each version lives on. */
export const versionPath = (v: VersionId) => (v === "4" ? "/v4" : v === "5" ? "/v5" : "/");

/** Versions that are their own page rather than a look for the home page. */
export const STORY_VERSIONS: readonly string[] = ["4", "5"];

export type VersionId = (typeof VERSIONS)[number]["id"];

export const VERSION_KEY = "nexora-version";
const EVENT = "nexora-version";
const isVersion = (v: unknown): v is VersionId => VERSIONS.some((x) => x.id === v);

/**
 * Runs in <head> before the page paints, so a saved version never flashes the default first.
 * /v4 and /v5 are always versions 4 and 5; the home page with either saved goes straight there.
 */
export const versionBootScript = `try{var d=document.documentElement,p=location.pathname;if(p.indexOf("/v4")===0){d.dataset.version="4"}else if(p.indexOf("/v5")===0){d.dataset.version="5"}else{var v=localStorage.getItem("${VERSION_KEY}");if((v==="4"||v==="5")&&p==="/"){location.replace("/v"+v)}else if(${JSON.stringify(
  VERSIONS.filter((v) => v.id !== "4" && v.id !== "5").map((v) => v.id),
)}.indexOf(v)>-1)d.dataset.version=v}}catch(e){}`;

function read(): VersionId {
  const v = document.documentElement.dataset.version;
  return isVersion(v) ? v : "1";
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export function setVersion(v: VersionId) {
  const root = document.documentElement;
  // Let colours cross-fade instead of jumping.
  root.classList.add("version-switching");
  window.setTimeout(() => root.classList.remove("version-switching"), 600);
  root.dataset.version = v;
  try {
    localStorage.setItem(VERSION_KEY, v);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/** Sets the look without saving it (used when leaving /v4 or /v5 by the back button). */
export function showVersion(v: VersionId) {
  document.documentElement.dataset.version = v;
  window.dispatchEvent(new Event(EVENT));
}

export function useVersion(): VersionId {
  return useSyncExternalStore(subscribe, read, () => "1");
}
