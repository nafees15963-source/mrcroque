"use client";
import Image from "next/image";
import { useState } from "react";
import type { CSSProperties } from "react";
import pizza from "@/bilder/pizza-uhr.webp";
import { gruppen, minuten, ortszeit, sondertage } from "@/lib/zeiten";
import { useJetzt } from "./uhr";
import { HeuteOffen } from "./HeuteOffen";

const grad = (t: string) => (minuten(t) % 720) / 2;

/** Zifferblatt aus Pizza: Sichtbar ist genau das Stück, in dem geöffnet ist. */
export function Pizzauhr() {
  const jetzt = useJetzt();
  const ort = jetzt && ortszeit(jetzt);
  const heute = ort ? gruppen.findIndex((g) => (g.tage as readonly number[]).includes(ort.wochentag)) : 0;
  const [gewaehlt, setGewaehlt] = useState<number | null>(null);
  const i = gewaehlt ?? heute;
  const g = gruppen[i];
  const kommend = ort ? sondertage.filter((s) => s.datum >= ort.datum) : [];

  return (
    <div className="uhr-reihe">
      <div className="uhr" style={{ "--start": `${grad(g.von)}deg`, "--weite": `${(minuten(g.bis) - minuten(g.von)) / 2}deg` } as CSSProperties}
        role="img" aria-label={`Uhr aus Pizza: ${g.name} geöffnet von ${g.von} bis ${g.bis} Uhr`}>
        <div className="uhr-teller" />
        <Image src={pizza} alt="" className="uhr-pizza" sizes="(max-width: 60rem) 84vw, 560px" />
        {Array.from({ length: 12 }, (_, n) => (
          <span key={n} className="uhr-zahl" style={{ "--n": n + 1 } as CSSProperties} aria-hidden>{n + 1}</span>
        ))}
        {ort && <span className="uhr-zeiger" style={{ rotate: `${(ort.min % 720) / 2}deg` }} aria-hidden />}
      </div>
      <div>
        <HeuteOffen />
        <ul className="tage">
          {gruppen.map((x, n) => (
            <li key={x.id}>
              <button type="button" aria-pressed={n === i} onClick={() => setGewaehlt(n)}>
                <span>{x.name}</span><time>{x.von} bis {x.bis}</time>
              </button>
            </li>
          ))}
        </ul>
        <p className="tage-hinweis">Die Zeiten gelten für Abholung und Lieferung.</p>
        {kommend.length > 0 && (
          <div className="feiertage">
            <h3>Rund um die Feiertage</h3>
            <dl>
              {kommend.map((s) => (
                <div key={s.datum}><dt>{s.name}</dt><dd>{s.zeit ? `${s.zeit.von} bis ${s.zeit.bis}` : "geschlossen"}{s.hinweis && <small>{s.hinweis}</small>}</dd></div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
