import { cn } from "@/lib/utils";

/** Two overlapping circles: two people, one connection. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={cn("h-5 w-7", className)} aria-hidden>
      <circle cx="9" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="19" cy="10" r="7" fill="var(--color-accent)" fillOpacity="0.9" />
      <circle cx="14" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[17px] font-semibold tracking-tight", className)}>
      <LogoMark />
      Nexora
    </span>
  );
}
