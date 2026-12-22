import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import runde from "@/bilder/party-runde.jpg";
import { firma, tel } from "@/lib/firma";

export function Partybuehne({ kopf = "h2" }: { kopf?: "h1" | "h2" }) {
  const H = kopf;
  return (
    <section className="party dunkel" data-seite={kopf === "h1" || undefined}>
      <div className="party-bild"><Image src={runde} alt="Festlich gedeckte Tafel bei Kerzenschein, Gäste stoßen an" fill sizes="100vw" preload={kopf === "h1"} /></div>
      <div className="container party-text">
        <H>Ihre Feier ist unser Anlass!</H>
        <div className="party-spalte">
          <p>Sie planen einen Geburtstag, ein Familienfest oder eine andere Feierlichkeit? Mit unserem Partyservice sind wir auch für besondere Anlässe Ihr Ansprechpartner.</p>
          <p>Ob gemütliche Familienrunde, Geburtstag oder größere Feier – wir freuen uns auf Ihre Anfrage. Schicken Sie uns das Formular oder rufen Sie an und besprechen Sie Ihre Wünsche direkt mit uns.</p>
          <div className="knoepfe">
            <Link className="knopf knopf-rot knopf-gross" href="/partyservice#anfrage">Partyservice anfragen</Link>
            <a className="knopf knopf-linie knopf-gross" href={tel(firma.telefon)}><Phone size={20} strokeWidth={1.75} aria-hidden /> Jetzt anrufen</a>
          </div>
        </div>
      </div>
    </section>
  );
}
