export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Shared easing curve: quick start, long soft settle. */
export const ease = [0.22, 1, 0.36, 1] as const;
