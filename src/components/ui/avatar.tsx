import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Person } from "@/lib/data";

type AvatarProps = {
  person: Pick<Person, "id" | "name" | "photo">;
  size?: number;
  className?: string;
  priority?: boolean;
};

/** Warm, low-contrast pairs for profiles that don't have a photo yet. */
const tones = [
  "bg-[#fbe1d5] text-[#a33f1c]",
  "bg-[#e2ecdc] text-[#3b6532]",
  "bg-[#dfe7f4] text-[#33507f]",
  "bg-[#f4e5c4] text-[#7f5c12]",
  "bg-[#ecdeed] text-[#723a72]",
  "bg-[#d9edeb] text-[#285f5c]",
];

function toneFor(id: string) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return tones[h % tones.length];
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export function Avatar({ person, size = 40, className, priority }: AvatarProps) {
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full ring-2 ring-paper",
        person.photo ? "bg-line" : toneFor(person.id),
        className,
      )}
      style={{ width: size, height: size }}
    >
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          width={size * 2}
          height={size * 2}
          sizes={`${size}px`}
          priority={priority}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          role="img"
          aria-label={person.name}
          className="select-none font-medium leading-none tracking-tight"
          style={{ fontSize: Math.max(10, Math.round(size * 0.38)) }}
        >
          {initials(person.name)}
        </span>
      )}
    </span>
  );
}
