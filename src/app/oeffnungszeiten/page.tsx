import type { Metadata } from "next";
import { Pizzauhr } from "@/teile/Pizzauhr";
import { Kontaktblock } from "@/teile/Kontaktblock";

export const metadata: Metadata = { title: "Öffnungszeiten für Abholung & Lieferung", description: "Mr. Croque Ahrensbök: Montag bis Freitag 16:30 bis 21:45, Samstag 15:00 bis 21:45, Sonntag 12:30 bis 21:45 Uhr, für Abholung und Lieferung.", alternates: { canonical: "/oeffnungszeiten" } };

export default function Oeffnungszeiten() {
  return (
    <>
      <section className="abschnitt erste dunkel"><div className="container"><h1 className="uhr-kopf">Öffnungszeiten</h1><Pizzauhr /></div></section>
      <section className="abschnitt"><div className="container"><Kontaktblock /></div></section>
    </>
  );
}
