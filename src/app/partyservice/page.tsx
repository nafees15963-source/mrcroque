import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import blech from "@/bilder/party-pizza.jpg";
import tafel from "@/bilder/party-tafel.jpg";
import { Partybuehne } from "@/teile/Partybuehne";
import { firma, lesbar, tel } from "@/lib/firma";

export const metadata: Metadata = { title: "Partyservice für Geburtstage & Familienfeste", description: "Partyservice in Ahrensbök: Mr. Croque ist Ihr Ansprechpartner für Geburtstage, Familienfeste, Jubiläen und größere Feiern. Rufen Sie uns an.", alternates: { canonical: "/partyservice" } };

export default function Partyservice() {
  return (
    <>
      <Partybuehne kopf="h1" />
      <section className="abschnitt">
        <div className="container paar">
          <div className="paar-text">
            <h2>Geburtstag, Familienfest, Jubiläum</h2>
            <p>Wir bieten unseren Partyservice für unterschiedliche Anlässe an. Sprechen Sie uns persönlich an und informieren Sie sich über die Möglichkeiten.</p>
            <h3>Gut zu wissen, bevor Sie anrufen</h3>
            <ul className="merkliste">
              <li>Wann und wo wird gefeiert?</li>
              <li>Wie viele Gäste kommen ungefähr?</li>
              <li>Welche Speisen wünschen Sie sich?</li>
              <li>Isst jemand vegetarisch oder gibt es Allergien?</li>
            </ul>
          </div>
          <div className="paar-bild hoch"><Image src={tafel} alt="Festlich gedeckter Tisch mit Kerzen" fill sizes="(max-width: 60rem) 100vw, 48vw" /></div>
        </div>
      </section>
      <section className="breitbild dunkel">
        <Image src={blech} alt="Freunde teilen sich eine große Partypizza" fill sizes="100vw" />
        <div className="container"><h2>Party Pizza, 40 × 60 cm</h2><p>Von unserer Speisekarte: mit Tomatensauce, Käse und vier weiteren Belägen nach Wahl.</p></div>
      </section>
      <section className="abschnitt rot anruf"><div className="container"><h2>Erzählen Sie uns von Ihrer Feier</h2><a className="knopf knopf-creme knopf-gross" href={tel(firma.telefon)}><Phone size={20} strokeWidth={1.75} aria-hidden /> {lesbar(firma.telefon)}</a></div></section>
    </>
  );
}
