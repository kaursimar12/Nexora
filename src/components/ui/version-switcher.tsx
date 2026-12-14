"use client";

import { motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { VERSIONS, setVersion, useVersion, versionPath, type VersionId } from "@/lib/versions";
import { cn } from "@/lib/utils";

/** Switch between site versions. V1–V3 change the look; V4 is a different page (/v4), and V5 is V4 in dark (/v5). */
export function VersionSwitcher({ className }: { className?: string }) {
  const current = useVersion();
  const router = useRouter();
  const pathname = usePathname();

  const choose = (v: VersionId) => {
    setVersion(v);
    const path = versionPath(v);
    if (path !== pathname) {
      router.push(path);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <div role="radiogroup" aria-label="Site version" className={cn("inline-flex items-center rounded-full border border-line bg-paper/80 p-0.5 backdrop-blur", className)}>
      {VERSIONS.map((v) => {
        const on = v.id === current;
        return (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`Version ${v.id}: ${v.name}`}
            title={`V${v.id} · ${v.name}`}
            onClick={() => choose(v.id)}
            className={cn(
              "relative flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent",
              on ? "text-paper" : "text-ink-2 hover:text-ink",
            )}
          >
            {on && <motion.span layoutId="version-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            {/* A tiny preview of the version's colours */}
            <span className="relative flex -space-x-1" aria-hidden>
              {v.swatch.slice(1).map((c) => (
                <span key={c} className="size-2.5 rounded-full ring-1 ring-paper" style={{ background: c }} />
              ))}
            </span>
            <span className="relative">V{v.id}</span>
          </button>
        );
      })}
    </div>
  );
}
