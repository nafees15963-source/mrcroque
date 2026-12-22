"use client";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";

type Eintrag = { id: string; name: string; bild: StaticImageData };

/** Alle Kategorien als große Liste. Mit Maus oder Tastatur wechselt das Bild, mobil steht es in der Zeile. */
export function Speisenliste({ eintraege }: { eintraege: Eintrag[] }) {
  const [aktiv, setAktiv] = useState(0);
  const [vorher, setVorher] = useState(0);
  const zeige = (i: number) => { if (i !== aktiv) { setVorher(aktiv); setAktiv(i); } };
  return (
    <div className="speisen">
      <ul className="speisen-liste">
        {eintraege.map((e, i) => (
          <li key={e.id}>
            <Link href={`/speisenangebot#${e.id}`} data-aktiv={i === aktiv || undefined} onPointerEnter={() => zeige(i)} onFocus={() => zeige(i)}>
              <span className="speisen-mini"><Image src={e.bild} alt="" fill sizes="96px" /></span>{e.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="speisen-bild" aria-hidden>
        {eintraege.map((e, i) => (
          <Image key={e.id} src={e.bild} alt="" fill sizes="(max-width: 60rem) 1px, 620px" data-lage={i === aktiv ? "vorn" : i === vorher ? "hinten" : undefined} />
        ))}
      </div>
    </div>
  );
}
