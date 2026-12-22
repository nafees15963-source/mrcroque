import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import sauce from "@/bilder/sauce.jpg";
import teig from "@/bilder/teig.jpg";
import teilen from "@/bilder/teilen.jpg";
import croque from "@/bilder/speise-croque.jpg";
import { LeistungenListe } from "@/teile/Leistungen";

export const metadata: Metadata = { title: "Über uns", description: "Mr. Croque ist Ihr Pizzaservice aus Ahrensbök: Pizza, Croques, Pasta, Burger und viele weitere Spezialitäten, mit Lieferung, Abholung und Partyservice.", alternates: { canonical: "/ueber-uns" } };

export default function UeberUns() {
  return (
    <>
      <section className="seite-kopf dunkel">
        <div className="container seite-raster">
          <h1>Mr. Croque – Ihr Pizzaservice aus Ahrensbök.</h1>
          <p>Wir möchten unseren Kunden eine abwechslungsreiche Auswahl an leckeren Speisen und einen unkomplizierten Service bieten.</p>
        </div>
        <div className="seite-bild"><Image src={sauce} alt="Tomatensauce wird auf Pizzaböden verteilt" fill preload sizes="100vw" /></div>
      </section>
      <section className="abschnitt">
        <div className="container paar">
          <div className="paar-bild hoch"><Image src={teig} alt="Hand drückt einen Pizzateig flach" fill sizes="(max-width: 60rem) 100vw, 40vw" /></div>
          <div className="paar-text">
            <h2>Pizza und Croques, und noch viel mehr</h2>
            <p>Unser Angebot reicht von Pizza und Croques über Pasta und Burger bis hin zu zahlreichen weiteren Spezialitäten.</p>
            <p>Der Croque gibt uns den Namen, mit Salat und einer Sauce nach Wahl. Einer heißt sogar wie ein Dorf in der Nachbarschaft, der Croque Cashagen mit Formschinken, Salami, Pute und Peperoni.</p>
            <Link className="knopf knopf-rot" href="/speisenangebot">Unser Angebot entdecken</Link>
            <div className="paar-bild quer"><Image src={croque} alt="Croque mit Hähnchen, Mais und Paprika" fill sizes="(max-width: 60rem) 100vw, 48vw" /></div>
          </div>
        </div>
      </section>
      <section className="breitbild dunkel">
        <Image src={teilen} alt="Mehrere Hände greifen nach Pizzastücken" fill sizes="100vw" />
        <div className="container"><h2>Ein gemütlicher Abend zu Hause, ein Essen mit Freunden, eine Familienfeier</h2><p>Wir freuen uns, Sie mit unserem Angebot zu begleiten. Persönlicher Kontakt und die Zufriedenheit unserer Kunden stehen für uns im Mittelpunkt.</p></div>
      </section>
      <section className="abschnitt"><div className="container"><h2 className="uhr-kopf">So kommen wir zusammen</h2><LeistungenListe /></div></section>
    </>
  );
}
