import { Search } from "lucide-react";
import { Avatar } from "./avatar";
import { cn } from "@/lib/utils";
import type { Person } from "@/lib/data";

type RequestChipProps = {
  who: Person;
  text: string;
  status?: string;
  dark?: boolean;
  active?: boolean;
  /** Let long requests wrap instead of truncating. */
  wrap?: boolean;
  className?: string;
};

/** A "need" posted by someone: the counterpart to a profile card. */
export function RequestChip({ who, text, status, dark, active, wrap, className }: RequestChipProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 border py-1.5 pl-1.5 pr-4 shadow-card",
        wrap ? "rounded-[1.25rem]" : "rounded-full",
        " backdrop-blur transition-[border-color,box-shadow] duration-500",
        dark ? "border-night-line bg-night-2/90 text-white" : "border-line bg-paper text-ink",
        active && "border-accent shadow-glow",
        className,
      )}
    >
      <Avatar person={who} size={32} className={dark ? "ring-night-2" : undefined} />
      <div className="min-w-0">
        <p className={cn("flex gap-1.5 text-[13px] font-medium leading-tight", wrap ? "items-start" : "items-center truncate")}>
          <Search className={cn("size-3.5 shrink-0", wrap && "mt-px", active ? "text-accent" : dark ? "text-white/50" : "text-ink-3")} aria-hidden />
          <span className={wrap ? undefined : "truncate"}>{text}</span>
        </p>
        {status && (
          <p className={cn("mt-0.5 truncate text-[11px] leading-tight", dark ? "text-white/50" : "text-ink-3")}>{status}</p>
        )}
      </div>
    </div>
  );
}
