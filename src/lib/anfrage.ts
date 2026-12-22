export const anlaesse = ["Geburtstag", "Familienfest", "Jubiläum", "Hochzeit", "Firmenfeier", "Andere Feier"] as const;

export type Anfragedaten = { anlass: string; datum: string; gaeste: string; ort: string; wuensche: string; name: string; telefon: string; email: string };

export const laengen: Record<keyof Anfragedaten, number> = { anlass: 40, datum: 10, gaeste: 4, ort: 160, wuensche: 2000, name: 100, telefon: 40, email: 160 };
const felder = Object.keys(laengen) as (keyof Anfragedaten)[];

export const lesen = (quelle: Record<string, unknown>): Anfragedaten =>
  Object.fromEntries(felder.map((f) => [f, String(quelle[f] ?? "").trim().slice(0, laengen[f])])) as Anfragedaten;

const heute = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());

/** Liefert je Feld einen Hinweis; leer heißt: alles in Ordnung */
export function pruefen(d: Anfragedaten) {
  const f: Partial<Record<keyof Anfragedaten, string>> = {};
  if (!(anlaesse as readonly string[]).includes(d.anlass)) f.anlass = "Bitte wählen Sie einen Anlass.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.datum) || Number.isNaN(Date.parse(d.datum))) f.datum = "Bitte geben Sie das Datum der Feier an.";
  else if (d.datum < heute()) f.datum = "Das Datum liegt in der Vergangenheit.";
  if (!/^[1-9]\d{0,3}$/.test(d.gaeste)) f.gaeste = "Bitte geben Sie die Gästezahl als Zahl an.";
  if (!d.name) f.name = "Bitte geben Sie Ihren Namen an.";
  if (d.telefon.replace(/\D/g, "").length < 6) f.telefon = "Bitte geben Sie eine Telefonnummer an, damit wir Sie erreichen.";
  if (d.email && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(d.email)) f.email = "Diese E-Mail-Adresse ist nicht vollständig.";
  return f;
}

export const datumDeutsch = (d: string) => d.split("-").reverse().join(".");

export const alsText = (d: Anfragedaten) =>
  [
    `Anlass: ${d.anlass}`, `Datum: ${datumDeutsch(d.datum)}`, `Gäste: ${d.gaeste}`, `Ort: ${d.ort || "nicht angegeben"}`,
    `Wünsche: ${d.wuensche || "nicht angegeben"}`, "", `Name: ${d.name}`, `Telefon: ${d.telefon}`, `E-Mail: ${d.email || "nicht angegeben"}`,
  ].join("\n");
