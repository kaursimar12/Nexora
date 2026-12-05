"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProfileCard } from "@/components/ui/profile-card";
import { Accent, SectionIntro } from "@/components/ui/section-intro";
import { Reveal } from "@/components/motion/reveal";
import { useJoin } from "@/components/join/join-provider";
import { categories, directory, matchesQuery, type Category } from "@/lib/data";
import { cn, ease } from "@/lib/utils";

type PossibilitiesProps = {
  query: string;
  onQueryChange: (q: string) => void;
  category: "All" | Category;
  onCategoryChange: (c: "All" | Category) => void;
};

export function Possibilities({ query, onQueryChange, category, onCategoryChange }: PossibilitiesProps) {
  const { openJoin } = useJoin();
  const results = directory.filter(
    (p) => (category === "All" || p.category === category) && matchesQuery(p, query),
  );

  return (
    <section id="discover" data-chapter="Possibilities" aria-labelledby="discover-title" className="relative pt-24 pb-8 md:pt-32 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            index="02"
            label="Possibilities"
            title={
              <span id="discover-title">
                Skills. Services. <Accent>Ideas.</Accent> Businesses.
              </span>
            }
            text="Different people. Different needs. One world of possibilities."
          />
          <Reveal delay={0.2} className="w-full lg:max-w-sm">
            <form role="search" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="discover-search" className="sr-only">
                Filter profiles
              </label>
              <div className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 shadow-card focus-within:border-ink/30">
                <Search className="size-4 shrink-0 text-ink-3" aria-hidden />
                <input
                  id="discover-search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Search by skill, place or need"
                  className="h-11 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink-3"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => onQueryChange("")}
                    aria-label="Clear search"
                    className="grid size-7 place-items-center rounded-full text-ink-3 hover:bg-canvas hover:text-ink"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div
            role="group"
            aria-label="Filter by category"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {categories.map((c) => {
              const active = c === category;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(c)}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                    active ? "text-paper" : "border border-line text-ink-2 hover:border-ink/25 hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {results.length} profiles shown
        </p>

        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((person, i) => (
              <motion.li
                key={person.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.7, ease, delay: (i % 4) * 0.07 }}
              >
                <ProfileCard person={person} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <AnimatePresence>
          {results.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-2 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line px-6 py-14 text-center"
            >
              <p className="text-lg text-ink">
                No one in this preview offers {query ? <>“{query}”</> : "that"} — yet.
              </p>
              <p className="max-w-sm text-ink-2">The person someone is looking for could be you.</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button variant="primary" onClick={() => openJoin("offer")}>
                  Show what you do
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    onQueryChange("");
                    onCategoryChange("All");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center text-xs text-ink-3">Profiles shown are illustrative examples.</p>
      </div>
    </section>
  );
}
