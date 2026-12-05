"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { JoinIntent } from "@/lib/waitlist";
import { JoinDialog } from "./join-dialog";

type JoinContextValue = { openJoin: (intent?: JoinIntent) => void };

const JoinContext = createContext<JoinContextValue | null>(null);

export function JoinProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<JoinIntent>("both");

  const openJoin = useCallback((next: JoinIntent = "both") => {
    setIntent(next);
    setOpen(true);
  }, []);

  return (
    <JoinContext.Provider value={{ openJoin }}>
      {children}
      <JoinDialog open={open} initialIntent={intent} onClose={() => setOpen(false)} />
    </JoinContext.Provider>
  );
}

export function useJoin() {
  const ctx = useContext(JoinContext);
  if (!ctx) throw new Error("useJoin must be used inside <JoinProvider>");
  return ctx;
}
