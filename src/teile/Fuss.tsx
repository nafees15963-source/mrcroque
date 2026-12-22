import Link from "next/link";
import { Navigation, Phone, UtensilsCrossed } from "lucide-react";
import { firma, lesbar, tel } from "@/lib/firma";

export function Fuss() {
  return (
    <>
      <footer className="fuss dunkel">
        <div className="container fuss-reihe">
          <p>{firma.name}<br />{firma.strasse}, {firma.plz} {firma.ort}<br /><a href={tel(firma.telefon)}>{lesbar(firma.telefon)}</a></p>
          <ul aria-label="Soziale Netzwerke">
            {firma.sozial.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}
          </ul>
          <ul aria-label="Rechtliches">
            <li><Link href="/impressum">Impressum</Link></li>
            <li><Link href="/datenschutz">Datenschutz</Link></li>
            <li><Link href="/bildnachweise">Bildnachweise</Link></li>
          </ul>
        </div>
      </footer>
      <nav className="leiste dunkel" aria-label="Schnellzugriff">
        <a href={tel(firma.telefon)} className="leiste-rot"><Phone size={20} strokeWidth={1.75} aria-hidden />Anrufen</a>
        <a href={firma.route} target="_blank" rel="noopener noreferrer"><Navigation size={20} strokeWidth={1.75} aria-hidden />Route</a>
        <Link href="/speisenangebot"><UtensilsCrossed size={20} strokeWidth={1.75} aria-hidden />Speisen</Link>
      </nav>
    </>
  );
}
