import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/league-spartan/index.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "./globals.css";
import { Kopf } from "@/teile/Kopf";
import { Fuss } from "@/teile/Fuss";
import { firma, seitenUrl, veroeffentlicht } from "@/lib/firma";
import { gruppen } from "@/lib/zeiten";
import gebiet from "@/data/liefergebiet.json";

const titel = "Mr. Croque Ahrensbök | Pizza, Croques, Lieferservice & Partyservice";
const text = "Mr. Croque Pizzaservice aus Ahrensbök. Entdecken Sie unsere Speisen, unseren Lieferservice und unseren Partyservice für Geburtstage, Familienfeste und Veranstaltungen.";

export const metadata: Metadata = {
  metadataBase: new URL(seitenUrl),
  verification: { google: "W0jithltkgBnWHP09ecoGfMQWiCzfwYqVZtCVpQqqRo" },
  robots: { index: veroeffentlicht, follow: veroeffentlicht },
  title: { default: titel, template: "%s | Mr. Croque Ahrensbök" },
  description: text,
  keywords: ["Pizzaservice Ahrensbök", "Pizza Ahrensbök", "Lieferservice Ahrensbök", "Croque Ahrensbök", "Partyservice Ahrensbök", "Essen bestellen Ahrensbök"],
  openGraph: { title: titel, description: text, locale: "de_DE", type: "website", siteName: "Mr. Croque Ahrensbök" },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#120e0d", colorScheme: "light" };

const tage = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const daten = {
  "@context": "https://schema.org", "@type": "Restaurant", "@id": `${seitenUrl}/#restaurant`,
  name: "Mr. Croque Pizzaservice Ahrensbök", url: seitenUrl, image: `${seitenUrl}/opengraph-image.jpg`, logo: `${seitenUrl}/icon.png`,
  telephone: "+494525501100", email: firma.email, servesCuisine: ["Pizza", "Croques", "Pasta", "Burger", "Indisch", "Griechisch"],
  address: { "@type": "PostalAddress", streetAddress: firma.strasse, postalCode: firma.plz, addressLocality: firma.ort, addressCountry: "DE" },
  geo: { "@type": "GeoCoordinates", latitude: firma.geo.lat, longitude: firma.geo.lng },
  hasMenu: `${seitenUrl}/speisenangebot`, sameAs: firma.sozial.map((s) => s.url),
  areaServed: gebiet.flatMap((g) => g.orte.map((name) => ({ "@type": "Place", name }))),
  openingHoursSpecification: gruppen.map((g) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: g.tage.map((t) => tage[t]), opens: g.von, closes: g.bis })),
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a className="sprung" href="#inhalt">Zum Inhalt springen</a>
        <Kopf />
        <main id="inhalt">{children}</main>
        <Fuss />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(daten).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
