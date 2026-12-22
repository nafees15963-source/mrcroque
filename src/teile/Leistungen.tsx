import Link from "next/link";

export const leistungen = [
  { id: "lieferservice", name: "Lieferservice", text: "Sie möchten entspannt zu Hause essen? Wir liefern unsere Speisen rund um Ahrensbök direkt zu Ihnen.", link: { href: "/liefergebiet", name: "Liefergebiet ansehen" } },
  { id: "abholservice", name: "Abholservice", text: "Sie möchten Ihre Speisen lieber selbst abholen? Besuchen Sie uns in Ahrensbök und holen Sie Ihre Bestellung direkt bei uns ab.", link: { href: "/kontakt", name: "So finden Sie uns" } },
  { id: "partyservice", name: "Partyservice", text: "Eine Feier steht an? Ob Geburtstag, Familienfest, Jubiläum oder eine andere Veranstaltung – wir bieten unseren Partyservice für unterschiedliche Anlässe an. Sprechen Sie uns persönlich an und informieren Sie sich über die Möglichkeiten.", link: { href: "/partyservice", name: "Zum Partyservice" } },
];

export function LeistungenListe() {
  return (
    <ul className="leistungen">
      {leistungen.map((l) => (
        <li key={l.id}><h3>{l.name}</h3><p>{l.text}</p><Link href={l.link.href}>{l.link.name}</Link></li>
      ))}
    </ul>
  );
}
