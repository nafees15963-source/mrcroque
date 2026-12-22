import { firma, lesbar, tel, whatsapp } from "@/lib/firma";
import { MapPin, Navigation } from "lucide-react";

export function Kontaktblock({ kopf = "h2" }: { kopf?: "h1" | "h2" }) {
  const H = kopf;
  return (
    <div className="kontakt">
      <H>Rufen Sie uns an</H>
      <a className="kontakt-nummer" href={tel(firma.telefon)}>{lesbar(firma.telefon)}</a>
      <div className="kontakt-felder">
        <dl>
          <div><dt>Zweite Leitung</dt><dd><a href={tel(firma.telefon2)}>{lesbar(firma.telefon2)}</a></dd></div>
          <div><dt>WhatsApp und bei Störungen</dt><dd><a href={whatsapp()} target="_blank" rel="noopener noreferrer">{lesbar(firma.whatsapp)}</a></dd></div>
          <div><dt>E-Mail</dt><dd><a href={`mailto:${firma.email}`}>{firma.email}</a></dd></div>
        </dl>
        <div className="kontakt-adresse">
          <address>{firma.name}<br />{firma.strasse}<br />{firma.plz} {firma.ort}</address>
          <div className="knoepfe">
            <a className="knopf knopf-linie" href={firma.maps} target="_blank" rel="noopener noreferrer"><MapPin size={20} strokeWidth={1.75} aria-hidden /> Auf Google Maps</a>
            <a className="knopf knopf-linie" href={firma.route} target="_blank" rel="noopener noreferrer"><Navigation size={20} strokeWidth={1.75} aria-hidden /> Route planen</a>
          </div>
        </div>
      </div>
    </div>
  );
}
