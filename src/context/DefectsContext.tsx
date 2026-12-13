"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { DEMO_TODAY, SEED_DEFECTS, type Defect } from "@/data/defects";

export type NewDefect = Omit<Defect, "id" | "status" | "createdAt">;

interface DefectsContextValue {
  defects: Defect[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  assignBrigade: (id: number, brigade: string, dueDate: string) => void;
  addDefect: (d: NewDefect) => number;
  /** id of a defect the catalogue should open right away (set by /new before navigating) */
  pendingOpenId: number | null;
  setPendingOpenId: (id: number | null) => void;
}

const DefectsContext = createContext<DefectsContextValue | null>(null);

// shortcut: state lives in memory only (resets on reload); add localStorage if persistence is needed.
export function DefectsProvider({ children }: { children: ReactNode }) {
  const [defects, setDefects] = useState<Defect[]>(SEED_DEFECTS);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [pendingOpenId, setPendingOpenId] = useState<number | null>(null);

  const toggleFavorite = (id: number) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const assignBrigade = (id: number, brigade: string, dueDate: string) =>
    setDefects((all) =>
      all.map((d) => (d.id === id ? { ...d, brigade, dueDate, status: "assigned", assignedAt: DEMO_TODAY } : d)),
    );

  const addDefect = (d: NewDefect) => {
    const id = Math.max(0, ...defects.map((x) => x.id)) + 1;
    setDefects((all) => [{ ...d, id, status: "new", createdAt: DEMO_TODAY }, ...all]);
    return id;
  };

  return (
    <DefectsContext.Provider
      value={{ defects, favorites, toggleFavorite, assignBrigade, addDefect, pendingOpenId, setPendingOpenId }}
    >
      {children}
    </DefectsContext.Provider>
  );
}

export function useDefects() {
  const ctx = useContext(DefectsContext);
  if (!ctx) throw new Error("useDefects must be used inside <DefectsProvider>");
  return ctx;
}
