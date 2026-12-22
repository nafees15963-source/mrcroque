import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown, ExternalLink } from "lucide-react";
import { kategorien } from "@/lib/speisen";
import { firma } from "@/lib/firma";

export const metadata: Metadata = { title: "Speisenangebot: Pizza, Croques, Pasta & mehr", description: "Pizza, Calzone, Croques, Salate, Pasta, indische und griechische Spezialitäten, Grill, Fisch und Burger: das ganze Angebot von Mr. Croque in Ahrensbök.", alternates: { canonical: "/speisenangebot" } };

export default function Speisenangebot() {
  return (
    <>
      <section className="seite-kopf dunkel knapp">
        <div className="container seite-raster">
          <h1>Was es bei uns gibt</h1>
          <div>
            <p>Klappen Sie eine Kategorie auf und sehen Sie alle Gerichte mit ihren Zutaten. Aktuelle Preise stehen auf unserer Bestellseite. Fragen zu Allergenen klären wir gern am Telefon.</p>
            <a className="knopf knopf-linie" href={firma.bestellseite} target="_blank" rel="noopener noreferrer"><ExternalLink size={20} strokeWidth={1.75} aria-hidden /> Zur Bestellseite mrcroque.de</a>
          </div>
        </div>
      </section>
      <nav className="sprungleiste" aria-label="Speisekategorien"><ul className="container">{kategorien.map((k) => <li key={k.id}><a href={`#${k.id}`}>{k.name}</a></li>)}</ul></nav>
      <section className="karten container" aria-label="Kategorien">
        {kategorien.map((k, i) => (
          <article key={k.id} id={k.id} className="gang">
            <div className="gang-bild"><Image src={k.bild} alt={k.alt} fill preload={i < 2} sizes="(max-width: 40rem) 100vw, (max-width: 72rem) 50vw, 430px" /></div>
            <h2>{k.name}</h2>
            <p>{k.text}</p>
            <details>
              <summary>{k.id === "getraenke" ? `Alle ${k.gerichte.length} Getränke` : `Alle ${k.gerichte.length} Gerichte`}<ChevronDown size={20} strokeWidth={1.75} aria-hidden /></summary>
              <ul>{k.gerichte.map((g, n) => <li key={n}><strong>{g.n}</strong>{g.d && <span>{g.d}</span>}</li>)}</ul>
            </details>
          </article>
        ))}
      </section>
    </>
  );
}
