import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { firma, lesbar, tel, whatsapp } from "@/lib/firma";

const wege = [
  { name: "Online bestellen", text: "Alle Gerichte mit Preisen", href: firma.bestellseite, Bild: ShoppingBag, neu: true },
  { name: "Per WhatsApp", text: lesbar(firma.whatsapp), href: whatsapp(), Bild: MessageCircle, neu: true },
  { name: "Am Telefon", text: lesbar(firma.telefon), href: tel(firma.telefon), Bild: Phone, neu: false },
];

export function Bestellwege() {
  return (
    <section className="wege dunkel">
      <div className="container">
        <h2>Greifen Sie zu.</h2>
        <ul>
          {wege.map(({ name, text, href, Bild, neu }) => (
            <li key={name}>
              <a href={href} {...(neu ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Bild size={28} strokeWidth={1.75} aria-hidden /><span><strong>{name}</strong>{text}</span></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
