import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import { Avatar } from "./avatar";
import { cn } from "@/lib/utils";
import type { Person } from "@/lib/data";

type ProfileCardProps = {
  person: Person;
  variant?: "full" | "compact";
  highlight?: boolean;
  dark?: boolean;
  badge?: ReactNode;
  className?: string;
  priority?: boolean;
};

/**
 * The core "profile" object of the platform. Hover motion is pure CSS so it
 * never fights with Motion transforms applied by parent wrappers.
 */
export function ProfileCard({
  person,
  variant = "full",
  highlight,
  dark,
  badge,
  className,
  priority,
}: ProfileCardProps) {
  const surface = dark
    ? "bg-night-2/90 border-night-line text-white"
    : "bg-paper border-line text-ink";
  const muted = dark ? "text-white/55" : "text-ink-3";

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "group flex items-center gap-3 rounded-2xl border p-2.5 pr-4 shadow-card backdrop-blur",
          "transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-lift",
          surface,
          highlight && "border-accent shadow-glow",
          className,
        )}
      >
        <Avatar person={person} size={38} priority={priority} className={dark ? "ring-night-2" : undefined} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium leading-tight">{person.name}</p>
          <p className={cn("truncate text-xs leading-tight mt-0.5", dark ? "text-white/65" : "text-ink-2")}>
            {person.role}
          </p>
        </div>
        {badge}
      </div>
    );
  }

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[1.25rem] border p-4 shadow-card",
        "transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:shadow-lift hover:border-ink/15",
        surface,
        highlight && "border-accent shadow-glow",
        className,
      )}
    >
      <header className="flex items-start gap-3">
        <Avatar person={person} size={44} priority={priority} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-medium leading-snug">{person.name}</h3>
          <p className={cn("truncate text-sm", dark ? "text-white/70" : "text-ink-2")}>{person.role}</p>
        </div>
        {badge}
      </header>
      <p className={cn("mt-3 text-[13px] leading-relaxed", dark ? "text-white/70" : "text-ink-2")}>
        {person.blurb}
      </p>
      {person.tags.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
          {person.tags.map((tag) => (
            <li
              key={tag}
              className={cn(
                "rounded-full border px-2 py-0.5 text-[11px]",
                dark ? "border-night-line text-white/70" : "border-line text-ink-2",
              )}
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <footer className={cn("mt-auto flex items-center justify-between gap-2 pt-4 text-xs", muted)}>
        <span className="inline-flex min-w-0 items-center gap-1">
          <MapPin className="size-3.5 shrink-0" aria-hidden />
          <span className="truncate">{person.location}</span>
        </span>
        {person.rate && <span className={cn("shrink-0 font-medium", dark ? "text-white" : "text-ink")}>{person.rate}</span>}
      </footer>
    </article>
  );
}
