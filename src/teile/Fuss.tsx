import Link from "next/link";
import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { firma, lesbar, tel, whatsapp } from "@/lib/firma";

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
        <a href={tel(firma.telefon)}><Phone size={20} strokeWidth={1.75} aria-hidden />Anrufen</a>
        <a href={whatsapp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} strokeWidth={1.75} aria-hidden />WhatsApp</a>
        <a href={firma.bestellseite} target="_blank" rel="noopener noreferrer" className="leiste-rot"><ShoppingBag size={20} strokeWidth={1.75} aria-hidden />Bestellen</a>
      </nav>
    </>
  );
}
