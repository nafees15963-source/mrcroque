"use client";
import { Clock } from "lucide-react";
import { status } from "@/lib/zeiten";
import { useJetzt } from "./uhr";

export function HeuteOffen() {
  const jetzt = useJetzt();
  return (
    <p className="heute"><Clock size={18} strokeWidth={1.75} aria-hidden />{jetzt ? status(jetzt).text : "Täglich geöffnet, Montag bis Freitag ab 16:30 Uhr"}</p>
  );
}
