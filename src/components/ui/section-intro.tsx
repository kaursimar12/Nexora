import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  index: string;
  label: string;
  title: ReactNode;
  text?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  /** "md" for headings that sit in a column next to a visual. */
  size?: "lg" | "md";
};

export function SectionIntro({
  index,
  label,
  title,
  text,
  dark,
  align = "left",
  className,
  as: Heading = "h2",
  size = "lg",
}: SectionIntroProps) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <Reveal>
        <p
          className={cn(
            "inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]",
            dark ? "text-white/50" : "text-ink-3",
          )}
        >
          <span className="text-accent">{index}</span>
          <span className={cn("h-px w-6", dark ? "bg-white/20" : "bg-ink/20")} aria-hidden />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <Heading
          className={cn(
            size === "lg" ? "text-[clamp(2.25rem,5.2vw,4.25rem)]" : "text-[clamp(2.1rem,3.8vw,3.4rem)]",
            "mt-5 font-medium leading-[1.02] tracking-[-0.035em] text-balance",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </Heading>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 text-lg leading-relaxed text-pretty md:text-xl",
              align === "center" && "mx-auto",
              "max-w-xl",
              dark ? "text-white/60" : "text-ink-2",
            )}
          >
            {text}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Editorial serif accent for a word inside a headline. */
export function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn("font-serif font-normal italic tracking-[-0.01em]", className)}>{children}</em>;
}
