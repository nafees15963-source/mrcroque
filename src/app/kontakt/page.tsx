import type { Metadata } from "next";
import { Kontaktblock } from "@/teile/Kontaktblock";
import { GoogleKarte } from "@/teile/GoogleKarte";
import { HeuteOffen } from "@/teile/HeuteOffen";

export const metadata: Metadata = { title: "Kontakt & Anfahrt", description: "So erreichen Sie Mr. Croque: Telefon 04525 501100, Lübecker Straße 13, 23623 Ahrensbök. Mit Karte und Routenplanung.", alternates: { canonical: "/kontakt" } };

export default function Kontakt() {
  return (
    <>
      <section className="abschnitt erste"><div className="container"><Kontaktblock kopf="h1" /><HeuteOffen /></div></section>
      <section className="abschnitt dunkel"><div className="container"><h2 className="uhr-kopf">Lübecker Straße 13</h2><GoogleKarte /></div></section>
    </>
  );
}
