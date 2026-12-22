import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import lieferung from "@/bilder/lieferung.jpg";
import abholung from "@/bilder/abholung.jpg";
import partyPizza from "@/bilder/party-pizza.jpg";
import sauce from "@/bilder/sauce.jpg";
import mehl from "@/bilder/mehl.jpg";
import salami from "@/bilder/salami.jpg";
import { kategorien } from "@/lib/speisen";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { firma, whatsapp } from "@/lib/firma";
import { Bestellwege } from "@/teile/Bestellwege";
import { Pizza } from "@/teile/Pizza";
import { HeuteOffen } from "@/teile/HeuteOffen";
import { Vorschlag, type Wahl } from "@/teile/Vorschlag";
import { Speisenliste } from "@/teile/Speisenliste";
import { LeistungenListe } from "@/teile/Leistungen";
import { Partybuehne } from "@/teile/Partybuehne";
import { Karte } from "@/teile/Karte";
import { Pizzauhr } from "@/teile/Pizzauhr";
import { Kontaktblock } from "@/teile/Kontaktblock";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const wahl: Wahl[] = kategorien
  .filter((k) => !["getraenke", "beilagen"].includes(k.id))
  .flatMap((k) => k.gerichte.filter((g) => g.d && g.n.length < 27 && !/^\d/.test(g.n)).map((g) => ({ n: g.n, d: g.d!, kat: k.name, id: k.id, bild: k.bild, alt: k.alt })));
const start = wahl.find((w) => w.n === "Croque Cashagen") ?? wahl[0];

export default function Startseite() {
  return (
    <>
      <section className="held dunkel">
        <Pizza />
        <div className="container held-text">
          <h1><span className="held-name">MR. CROQUE</span> <span className="held-ort">PIZZASERVICE AHRENSBÖK</span></h1>
          <p className="held-unter">Lecker essen. Gemeinsam genießen. Wir sind für Sie da!</p>
          <p className="held-lang">Willkommen bei Mr. Croque! Entdecken Sie unsere vielfältige Auswahl an Pizza, Croques und zahlreichen weiteren Spezialitäten. Wir sind Ihr Ansprechpartner für leckeres Essen, Lieferung rund um Ahrensbök und unseren Partyservice für besondere Anlässe.</p>
          <div className="knoepfe">
            <a className="knopf knopf-rot knopf-gross" href={firma.bestellseite} target="_blank" rel="noopener noreferrer"><ShoppingBag size={20} strokeWidth={1.75} aria-hidden /> Jetzt online bestellen</a>
            <a className="knopf knopf-linie knopf-gross" href={whatsapp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} strokeWidth={1.75} aria-hidden /> Per WhatsApp bestellen</a>
          </div>
          <Link className="held-angebot" href="/speisenangebot">Unser Angebot entdecken</Link>
          <HeuteOffen />
        </div>
      </section>

      <Bestellwege />

      <section className="faecher dunkel" aria-label="Lieferservice, Abholservice und Partyservice">
        <Link href="/leistungen#lieferservice" className="fach fach-1">
          <Image src={lieferung} alt="Geöffneter Pizzakarton mit frischer Pizza" fill sizes="(max-width: 60rem) 100vw, 45vw" />
          <div className="fach-text"><h2>LIEFERSERVICE</h2><p>Wir liefern rund um Ahrensbök.</p></div>
        </Link>
        <Link href="/leistungen#abholservice" className="fach fach-2">
          <Image src={abholung} alt="Hand nimmt ein Stück Salamipizza aus dem Karton" fill sizes="(max-width: 60rem) 100vw, 45vw" />
          <div className="fach-text"><h2>ABHOLSERVICE</h2><p>Ihre Lieblingsgerichte direkt bei uns abholen.</p></div>
        </Link>
        <Link href="/partyservice" className="fach fach-3">
          <Image src={partyPizza} alt="Freunde teilen sich eine große Partypizza" fill sizes="(max-width: 60rem) 100vw, 45vw" />
          <div className="fach-text"><h2>PARTYSERVICE</h2><p>Wir sind auch für Geburtstage, Familienfeste und Feiern da.</p></div>
        </Link>
      </section>

      <section className="ueber">
        <div className="container ueber-raster">
          <div className="ueber-text">
            <h2>Mr. Croque – Ihr Pizzaservice aus Ahrensbök.</h2>
            <p>Wir möchten unseren Kunden eine abwechslungsreiche Auswahl an leckeren Speisen und einen unkomplizierten Service bieten. Unser Angebot reicht von Pizza und Croques über Pasta und Burger bis hin zu zahlreichen weiteren Spezialitäten.</p>
            <p>Ob ein gemütlicher Abend zu Hause, ein gemeinsames Essen mit Freunden oder eine besondere Familienfeier – wir freuen uns, Sie mit unserem Angebot zu begleiten.</p>
            <p>Persönlicher Kontakt und die Zufriedenheit unserer Kunden stehen für uns im Mittelpunkt.</p>
            <Link className="knopf knopf-linie" href="/ueber-uns">Mehr über uns</Link>
          </div>
          <div className="ueber-bild-1"><Image src={sauce} alt="Tomatensauce wird auf Pizzaböden verteilt" fill sizes="(max-width: 60rem) 100vw, 56vw" /></div>
          <div className="ueber-bild-2"><Image src={mehl} alt="Mehl rieselt auf einen Pizzaboden" fill sizes="(max-width: 60rem) 45vw, 22vw" /></div>
        </div>
      </section>

      <section className="rot hunger"><Vorschlag gerichte={wahl} start={start} /></section>

      <section className="dienste dunkel">
        <div className="container dienste-raster">
          <div className="dienste-bild"><Image src={salami} alt="Pizza mit Salami, Käse und Basilikum auf Holz" fill sizes="(max-width: 60rem) 100vw, 40vw" /></div>
          <div><h2>Liefern, abholen, feiern</h2><LeistungenListe /></div>
        </div>
      </section>

      <div className="laufband" aria-hidden="true">
        <p>Pizza Croques Pasta Burger Salate</p>
        <p>Schnitzel Gyros Currys Calzone Aufläufe</p>
      </div>

      <section className="abschnitt">
        <div className="container">
          <div className="abschnitt-kopf">
            <h2>Von Pizza bis Chicken Masala</h2>
            <p>18 Speisekategorien, vom Croque bis zum Grillteller. Tippen Sie auf eine Kategorie und sehen Sie alle Gerichte.</p>
          </div>
          <Speisenliste eintraege={kategorien.map(({ id, name, bild }) => ({ id, name, bild }))} />
        </div>
      </section>

      <Partybuehne />

      <section className="abschnitt">
        <div className="container gebiet-raster">
          <div className="gebiet-text">
            <h2>Aus Ahrensbök für die Umgebung.</h2>
            <p>Unser Standort befindet sich in Ahrensbök. Von hier aus bieten wir unseren Lieferservice in der Umgebung an.</p>
          </div>
          <Karte />
        </div>
      </section>

      <section className="abschnitt dunkel">
        <div className="container"><h2 className="uhr-kopf">Öffnungszeiten</h2><Pizzauhr /></div>
      </section>

      <section className="abschnitt"><div className="container"><Kontaktblock /></div></section>
    </>
  );
}
