"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { firma } from "@/lib/firma";

/** Google Maps lädt erst nach einem Klick, vorher fließen keine Daten. */
export function GoogleKarte() {
  const [an, setAn] = useState(false);
  if (an) return <iframe className="google" src={firma.mapsEinbettung} title="Standort von Mr. Croque auf Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />;
  return (
    <div className="google google-aus">
      <p>Beim Laden der Karte werden Daten an Google übertragen, zum Beispiel Ihre IP-Adresse.</p>
      <button type="button" className="knopf knopf-rot" onClick={() => setAn(true)}><MapPin size={20} strokeWidth={1.75} aria-hidden /> Google-Karte laden</button>
    </div>
  );
}
