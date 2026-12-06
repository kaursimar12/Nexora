import { Avatar } from "@/components/ui/avatar";
import type { Entity, Result } from "@/lib/story";
import { cn } from "@/lib/utils";

/** A person's photo, or an organisation's logo tile. */
export function Mark({ item, size = 36, className }: { item: Pick<Entity | Result, "id" | "name" | "photo" | "icon" | "tone">; size?: number; className?: string }) {
  if (item.photo) return <Avatar person={{ id: item.id, name: item.name, photo: item.photo }} size={size} className={className} />;
  const Icon = item.icon;
  const [bg, fg] = item.tone ?? ["#ebe7df", "#4b4952"];
  return (
    <span
      role="img"
      aria-label={item.name}
      className={cn("inline-grid shrink-0 place-items-center rounded-xl", className)}
      style={{ width: size, height: size, background: bg, color: fg }}
    >
      {Icon && <Icon style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={1.8} aria-hidden />}
    </span>
  );
}

export function NeedRow({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("rounded-lg bg-need-soft px-2.5 py-1.5", className)}>
      <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-need">Looking for</p>
      <p className="truncate text-[12.5px] font-medium leading-snug text-ink">{text}</p>
    </div>
  );
}

export function OfferRow({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("rounded-lg bg-accent-soft px-2.5 py-1.5", className)}>
      <p className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-accent-strong">Offers</p>
      <p className="truncate text-[12.5px] font-medium leading-snug text-ink">{text}</p>
    </div>
  );
}
