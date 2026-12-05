export type JoinIntent = "offer" | "discover" | "both";

export type WaitlistEntry = {
  intent: JoinIntent;
  name: string;
  email: string;
  offering?: string;
};

/**
 * Placeholder for the early-access signup.
 * TODO: replace with a real API call (e.g. a Route Handler at /api/waitlist)
 * once a backend exists. For now the entry is only kept in this browser.
 */
export async function joinWaitlist(entry: WaitlistEntry): Promise<void> {
  try {
    const key = "nexora-waitlist";
    const existing = JSON.parse(localStorage.getItem(key) ?? "[]");
    localStorage.setItem(
      key,
      JSON.stringify([...existing, { ...entry, at: new Date().toISOString() }]),
    );
  } catch {
    // Storage can be unavailable (private mode); ignore.
  }
}
