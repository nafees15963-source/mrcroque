"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Dices } from "lucide-react";
import type { StaticImageData } from "next/image";

export type Wahl = { n: string; d: string; kat: string; id: string; bild: StaticImageData; alt: string };

const ZEILEN = 22;

/** Zieht ein zufälliges echtes Gericht aus der Karte. Reine Anregung, keine Bestellung. */
export function Vorschlag({ gerichte, start }: { gerichte: Wahl[]; start: Wahl }) {
  const [wahl, setWahl] = useState(start);
  const [rolle, setRolle] = useState<string[]>([start.n]);
  const [dreht, setDreht] = useState(false);
  const band = useRef<HTMLUListElement>(null);

  function drehen() {
    if (dreht) return;
    const zufall = () => gerichte[Math.floor(Math.random() * gerichte.length)];
    let ziel = zufall();
    while (ziel.n === wahl.n) ziel = zufall();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setWahl(ziel); setRolle([ziel.n]); return; }
    const namen = [wahl.n, ...Array.from({ length: ZEILEN - 2 }, () => zufall().n), ziel.n];
    setRolle(namen);
    setDreht(true);
    requestAnimationFrame(() => {
      const lauf = band.current?.animate(
        [{ transform: "translateY(0)" }, { transform: `translateY(${(-100 * (ZEILEN - 1)) / ZEILEN}%)` }],
        { duration: 1900, easing: "cubic-bezier(0.2, 0.7, 0.1, 1)", fill: "forwards" },
      );
      const fertig = () => { setWahl(ziel); setRolle([ziel.n]); setDreht(false); lauf?.cancel(); };
      if (lauf) lauf.onfinish = fertig; else fertig();
    });
  }

  return (
    <div className="vorschlag" data-dreht={dreht || undefined}>
      <div className="vorschlag-text">
        <h2>Worauf haben Sie Hunger?</h2>
        <div className="rolle"><ul ref={band} aria-hidden>{rolle.map((n, i) => <li key={i}>{n}</li>)}</ul></div>
        <div className="vorschlag-info" aria-live="polite">
          {!dreht && <><p className="visually-hidden">{wahl.n}</p><p className="vorschlag-zutaten">{wahl.d}</p></>}
        </div>
        <div className="knoepfe">
          <button type="button" className="knopf knopf-creme" onClick={drehen} aria-disabled={dreht}><Dices size={20} strokeWidth={1.75} aria-hidden /> Gericht vorschlagen</button>
          <Link className="knopf knopf-linie" href={`/speisenangebot#${wahl.id}`}>Alle {wahl.kat}</Link>
        </div>
      </div>
      <figure className="vorschlag-bild"><Image key={wahl.id} src={wahl.bild} alt={wahl.alt} fill sizes="(max-width: 60rem) 100vw, 50vw" /><figcaption>Serviervorschlag</figcaption></figure>
    </div>
  );
}
