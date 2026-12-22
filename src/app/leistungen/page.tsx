import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import lieferung from "@/bilder/lieferung.jpg";
import abholung from "@/bilder/abholung.jpg";
import tafel from "@/bilder/party-tafel.jpg";
import { leistungen } from "@/teile/Leistungen";
import { Kontaktblock } from "@/teile/Kontaktblock";

export const metadata: Metadata = { title: "Lieferservice, Abholung & Partyservice", description: "Unsere Leistungen in Ahrensbök: Lieferservice rund um Ahrensbök, Abholung in der Lübecker Straße 13 und Partyservice für Ihre Feier.", alternates: { canonical: "/leistungen" } };
const bilder = [
  { src: lieferung, alt: "Geöffneter Pizzakarton mit frischer Pizza" },
  { src: abholung, alt: "Hand nimmt ein Stück Salamipizza aus dem Karton" },
  { src: tafel, alt: "Festlich gedeckter Tisch mit Kerzen" },
];

export default function Leistungen() {
  return (
    <>
      <section className="seite-kopf dunkel knapp"><div className="container seite-raster"><h1>Wir liefern, Sie holen ab, wir feiern mit</h1><p>Drei Wege zu Ihrem Essen von Mr. Croque.</p></div></section>
      {leistungen.map((l, i) => (
        <section key={l.id} id={l.id} className={`dienst ${i === 1 ? "" : "dunkel"}`}>
          <div className="dienst-bild"><Image {...bilder[i]} fill preload={i === 0} sizes="(max-width: 60rem) 100vw, 58vw" /></div>
          <div className="dienst-text"><h2>{l.name}</h2><p>{l.text}</p><Link className={`knopf ${i === 2 ? "knopf-rot" : "knopf-linie"}`} href={l.link.href}>{l.link.name}</Link></div>
        </section>
      ))}
      <section className="abschnitt"><div className="container"><Kontaktblock /></div></section>
    </>
  );
}
