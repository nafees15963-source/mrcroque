import type { Metadata } from "next";
import gebiet from "@/data/liefergebiet.json";
import { Karte } from "@/teile/Karte";

export const metadata: Metadata = { title: "Liefergebiet rund um Ahrensbök", description: "Lieferservice aus Ahrensbök für die Umgebung: Sehen Sie nach, ob Mr. Croque auch Ihren Ort beliefert.", alternates: { canonical: "/liefergebiet" } };

export default function Liefergebiet() {
  return (
    <>
      <section className="abschnitt erste">
        <div className="container gebiet-raster">
          <div className="gebiet-text"><h1>Aus Ahrensbök für die Umgebung.</h1><p>Unser Standort befindet sich in Ahrensbök. Von hier aus bieten wir unseren Lieferservice in der Umgebung an.</p></div>
          <Karte />
        </div>
      </section>
      <section className="abschnitt dunkel">
        <div className="container">
          <div className="abschnitt-kopf"><h2>Alle Orte auf unserer Liste</h2><p>Ihr Ort fehlt oder Sie sind unsicher? Rufen Sie uns an, wir sagen es Ihnen sofort.</p></div>
          <dl className="orte">{gebiet.map((g) => <div key={g.plz}><dt>{g.plz}</dt><dd>{g.orte.join(", ")}</dd></div>)}</dl>
        </div>
      </section>
    </>
  );
}
