import nodemailer from "nodemailer";
import { alsText, datumDeutsch, lesen, pruefen } from "@/lib/anfrage";
import { firma } from "@/lib/firma";

export const runtime = "nodejs";
export const maxDuration = 25;

const FENSTER = 10 * 60_000;
const zugriffe = new Map<string, number[]>();

/** Höchstens fünf Anfragen in zehn Minuten je Anschluss */
function zuViele(ip: string) {
  const jetzt = Date.now();
  for (const [k, v] of zugriffe) if (jetzt - v[v.length - 1] > FENSTER) zugriffe.delete(k);
  const zeiten = (zugriffe.get(ip) ?? []).filter((t) => jetzt - t < FENSTER);
  if (zeiten.length >= 5) return true;
  zugriffe.set(ip, [...zeiten, jetzt]);
  return false;
}

const antwort = (status: number, inhalt: object) => Response.json(inhalt, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const herkunft = req.headers.get("origin");
  if (herkunft && URL.parse(herkunft)?.host !== req.headers.get("host")) return antwort(403, { fehler: "herkunft" });
  const roh = await req.text();
  if (roh.length > 12_000) return antwort(413, { fehler: "zu-lang" });
  let quelle: Record<string, unknown>;
  try { quelle = JSON.parse(roh); } catch { return antwort(400, { fehler: "format" }); }
  if (!quelle || typeof quelle !== "object") return antwort(400, { fehler: "format" });
  // Unsichtbares Feld: Nur Programme füllen es aus
  if (quelle.webseite) return antwort(200, { ok: true });

  const daten = lesen(quelle);
  const hinweise = pruefen(daten);
  if (Object.keys(hinweise).length) return antwort(422, { fehler: "angaben", hinweise });

  const passwort = process.env.GMAIL_APP_PASSWORT?.replace(/\s/g, "");
  if (!passwort) return antwort(503, { fehler: "nicht-eingerichtet" });
  if (zuViele(req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unbekannt")) return antwort(429, { fehler: "zu-viele" });

  try {
    await nodemailer
      .createTransport({ host: process.env.SMTP_HOST ?? "smtp.gmail.com", port: Number(process.env.SMTP_PORT ?? 465), secure: process.env.SMTP_PORT ? process.env.SMTP_PORT === "465" : true, auth: { user: firma.email, pass: passwort }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000 })
      .sendMail({
        from: { name: "Webseite Mr. Croque", address: firma.email },
        to: firma.email,
        replyTo: daten.email || undefined,
        subject: `Partyservice: ${daten.anlass} am ${datumDeutsch(daten.datum)}, ${daten.gaeste} Gäste`,
        text: `Neue Anfrage über die Webseite\n\n${alsText(daten)}\n`,
      });
    return antwort(200, { ok: true });
  } catch (e) {
    console.error("Anfrage nicht versendet:", (e as { code?: string }).code ?? "unbekannt");
    return antwort(502, { fehler: "versand" });
  }
}
