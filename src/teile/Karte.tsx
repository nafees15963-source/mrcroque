"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import karte from "@/data/karte.json";
import gebiet from "@/data/liefergebiet.json";
import type { Ort } from "./Ortssuche";

const Ortssuche = dynamic(() => import("./Ortssuche"), { ssr: false, loading: () => <div className="suche-platz" /> });

/** Postleitzahl-Raum zu dem Ort, der auf der Karte eingezeichnet ist */
const anker: Record<string, string> = {
  "23611": "Bad Schwartau", "23617": "Stockelsdorf", "23619": "Heilshoop", "23683": "Scharbeutz",
  "23719": "Glasau", "23730": "Sierksdorf", "23815": "Westerrade", "23820": "Pronstorf", "23823": "Seedorf", "23827": "Travenhorst", "23837": "Wensin",
};
const orte: Ort[] = gebiet.flatMap((g) => g.orte.map((name) => ({ id: `${g.plz}-${name}`, label: name, auxiliaryData: { plz: g.plz } })))
  .sort((a, b) => a.label.localeCompare(b.label, "de"));
const links = new Set(["Seedorf", "Wensin", "Travenhorst", "Geschendorf", "Westerrade", "Pronstorf", "Glasau"]);

export function Karte() {
  const [ort, setOrt] = useState<Ort | null>(null);
  const suche = useRef<HTMLDivElement>(null);
  const [nah, setNah] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNah(true); o.disconnect(); } }, { rootMargin: "1200px" });
    if (suche.current) o.observe(suche.current);
    return () => o.disconnect();
  }, []);
  const plz = ort?.auxiliaryData.plz;
  const ziel = ort && (karte.orte.find((o) => o.name === ort.label)?.name ?? anker[plz!]);
  const prozent = (x: number, y: number) => ({ left: `${(x / karte.w) * 100}%`, top: `${(y / karte.h) * 100}%` }) as CSSProperties;

  return (
    <div className="gebiet">
      <div className="gebiet-suche" ref={suche}>
        {nah ? <Ortssuche orte={orte} wert={ort} onWert={setOrt} /> : <div className="suche-platz" />}
        <p className="gebiet-antwort" aria-live="polite">
          {ort ? <><strong>Ja, {ort.label} steht auf unserer Lieferliste.</strong> Mindestbestellwert und Liefergebühr nennen wir Ihnen am Telefon.</>
            : "Geben Sie Ihren Ort ein und sehen Sie gleich nach, ob wir zu Ihnen liefern."}
        </p>
      </div>
      <figure className="karte">
        <div className="karte-feld" data-gewaehlt={ort ? "" : undefined}>
          <svg viewBox={`0 0 ${karte.w} ${karte.h}`} role="img" aria-label="Straßenkarte: Von Ahrensbök führen die Lieferwege in alle Richtungen">
            {karte.land.map((d, i) => <path key={i} d={d} className="karte-land" />)}
            {karte.orte.map((o, i) => <path key={o.name} d={o.d} pathLength={1} className="karte-weg" style={{ "--i": i } as CSSProperties} data-an={o.name === ziel || undefined} />)}
          </svg>
          {karte.orte.map((o) => (
            <span key={o.name} className="karte-ort" data-links={links.has(o.name) || undefined} data-an={o.name === ziel || undefined} style={prozent(o.x, o.y)}>{o.name}</span>
          ))}
          <span className="karte-hier" style={prozent(karte.hub[0], karte.hub[1])}>Ahrensbök</span>
        </div>
        <figcaption>Straßenverläufe © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a></figcaption>
      </figure>
    </div>
  );
}
