import type { Metadata } from "next";
import { firma, lesbar, tel } from "@/lib/firma";
export const metadata: Metadata = { title: "Impressum", alternates: { canonical: "/impressum" } };

export default function Impressum() {
  return (
    <article className="recht container">
      <h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>{firma.name}<br />Inhaber: {firma.inhaber}<br />{firma.strasse}<br />{firma.plz} {firma.ort}</p>
      <h2>Kontakt</h2>
      <p>Telefon: <a href={tel(firma.telefon)}>{lesbar(firma.telefon)}</a><br />Telefon: <a href={tel(firma.telefon2)}>{lesbar(firma.telefon2)}</a><br />E-Mail: <a href={`mailto:${firma.email}`}>{firma.email}</a></p>
      <h2>Umsatzsteuer-ID</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {firma.ustId}</p>
      <h2>Handelsregister</h2>
      <p>Es ist kein Eintrag im Handelsregister vorhanden.</p>
      <h2>Verantwortlich für den Inhalt</h2>
      <p>{firma.inhaber}, {firma.strasse}, {firma.plz} {firma.ort}</p>
    </article>
  );
}
