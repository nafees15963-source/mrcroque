"use client";
import { useSyncExternalStore } from "react";

/** Aktuelle Minute als Zeitstempel. Auf dem Server null, damit die Seite statisch bleiben kann. */
const jetzt = () => Math.floor(Date.now() / 60000) * 60000;
const abo = (fn: () => void) => { const t = setInterval(fn, 15000); return () => clearInterval(t); };
export function useJetzt(): Date | null {
  const t = useSyncExternalStore(abo, jetzt, () => 0);
  return t ? new Date(t) : null;
}
