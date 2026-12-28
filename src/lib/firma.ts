export const firma = {
  name: "Mr. Croque Pizzaservice",
  inhaber: "Asia Mubashar",
  strasse: "Lübecker Straße 13",
  plz: "23623",
  ort: "Ahrensbök",
  telefon: "04525501100",
  telefon2: "04525501403",
  whatsapp: "015739078971",
  email: "kontakt.mrcroque@gmail.com",
  ustId: "DE415926126",
  geo: { lat: 54.0089322, lng: 10.5739387 },
  bestellseite: "https://www.mrcroque.de/",
  maps: "https://www.google.com/maps/search/?api=1&query=Mr.+Croque+L%C3%BCbecker+Stra%C3%9Fe+13+23623+Ahrensb%C3%B6k",
  route: "https://www.google.com/maps/dir/?api=1&destination=L%C3%BCbecker+Stra%C3%9Fe+13%2C+23623+Ahrensb%C3%B6k",
  mapsEinbettung: "https://www.google.com/maps?q=Mr.+Croque+L%C3%BCbecker+Stra%C3%9Fe+13+23623+Ahrensb%C3%B6k&hl=de&z=15&output=embed",
  sozial: [
    { name: "Instagram", url: "https://www.instagram.com/mr_croque_ahrensboek" },
    { name: "Facebook", url: "https://www.facebook.com/mrcroqueahrensboek/" },
    { name: "TikTok", url: "https://www.tiktok.com/@mr.croque_ahrensboek" },
  ],
} as const;

/** Internationale Schreibweise für tel:-Links */
export const tel = (nummer: string) => `tel:+49${nummer.replace(/^0/, "")}`;

/** Öffnet einen WhatsApp-Chat mit vorbereitetem Text */
export const whatsapp = (text = "Hallo Mr. Croque, ich möchte gern bestellen:\n\nMeine Bestellung: \nLieferung oder Abholung: \nName und Adresse: ") =>
  `https://wa.me/49${firma.whatsapp.replace(/^0/, "")}?text=${encodeURIComponent(text)}`;

/** Gut lesbare Schreibweise, Ziffern bleiben unverändert */
export const lesbar = (nummer: string) =>
  nummer.startsWith("04525") ? `04525 ${nummer.slice(5)}` : `${nummer.slice(0, 5)} ${nummer.slice(5)}`;

export const seitenUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Suchmaschinen dürfen nur die öffentliche Seite aufnehmen, keine Vorschau und keinen lokalen Stand */
export const veroeffentlicht = Boolean(process.env.NEXT_PUBLIC_SITE_URL) || process.env.VERCEL_ENV === "production";

export const navigation = [
  { href: "/", name: "Startseite" },
  { href: "/ueber-uns", name: "Über uns" },
  { href: "/leistungen", name: "Unsere Leistungen" },
  { href: "/speisenangebot", name: "Speisenangebot" },
  { href: "/partyservice", name: "Partyservice" },
  { href: "/liefergebiet", name: "Liefergebiet" },
  { href: "/oeffnungszeiten", name: "Öffnungszeiten" },
  { href: "/kontakt", name: "Kontakt" },
] as const;
