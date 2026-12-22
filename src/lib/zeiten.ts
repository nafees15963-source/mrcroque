/** Öffnungszeiten. Abholung und Lieferung haben dieselben Zeiten. */
export type Zeit = { von: string; bis: string };
export const gruppen = [
  { id: "woche", name: "Montag bis Freitag", tage: [1, 2, 3, 4, 5], von: "16:30", bis: "21:45" },
  { id: "samstag", name: "Samstag", tage: [6], von: "15:00", bis: "21:45" },
  { id: "sonntag", name: "Sonntag", tage: [0], von: "12:30", bis: "21:45" },
] as const;

/** Abweichende Tage laut www.mrcroque.de (Stand 22.12.2026). Vergangene Einträge werden nicht mehr angezeigt. */
export const sondertage: { datum: string; name: string; zeit: Zeit | null; hinweis?: string }[] = [
  { datum: "2026-12-24", name: "Heiligabend, 24. Dezember", zeit: null },
  { datum: "2026-12-25", name: "1. Weihnachtstag, 25. Dezember", zeit: { von: "12:30", bis: "21:45" } },
  { datum: "2026-12-26", name: "2. Weihnachtstag, 26. Dezember", zeit: { von: "12:30", bis: "21:45" } },
  { datum: "2026-12-31", name: "Silvester, 31. Dezember", zeit: { von: "12:30", bis: "21:45" }, hinweis: "Abholung ab 16:30 Uhr" },
  { datum: "2027-01-01", name: "Neujahr, 1. Januar", zeit: { von: "12:30", bis: "21:45" } },
];

export const minuten = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

/** Datum, Wochentag und Uhrzeit in Ahrensbök, unabhängig von der Zeitzone des Geräts */
export function ortszeit(jetzt: Date) {
  const teile = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(jetzt).map((t) => [t.type, t.value]),
  );
  const datum = `${teile.year}-${teile.month}-${teile.day}`;
  return { datum, wochentag: new Date(`${datum}T12:00:00Z`).getUTCDay(), min: Number(teile.hour) * 60 + Number(teile.minute) };
}

export function zeitAm(datum: string, wochentag: number): Zeit | null {
  const sonder = sondertage.find((s) => s.datum === datum);
  if (sonder) return sonder.zeit;
  const g = gruppen.find((x) => (x.tage as readonly number[]).includes(wochentag))!;
  return { von: g.von, bis: g.bis };
}

export function status(jetzt: Date) {
  const { datum, wochentag, min } = ortszeit(jetzt);
  const heute = zeitAm(datum, wochentag);
  const offen = !!heute && min >= minuten(heute.von) && min < minuten(heute.bis);
  if (offen) return { offen, text: `Jetzt geöffnet, heute bis ${heute.bis} Uhr` };
  if (heute && min < minuten(heute.von)) return { offen, text: `Heute ab ${heute.von} Uhr geöffnet` };
  for (let i = 1; i < 8; i++) {
    const d = new Date(`${datum}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + i);
    const z = zeitAm(d.toISOString().slice(0, 10), d.getUTCDay());
    if (z) {
      const tag = i === 1 ? "morgen" : new Intl.DateTimeFormat("de-DE", { weekday: "long", timeZone: "UTC" }).format(d);
      return { offen, text: `${heute ? "Geschlossen" : "Heute geschlossen"}, ${tag} ab ${z.von} Uhr` };
    }
  }
  return { offen, text: "Geschlossen" };
}
