"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CircleCheck, Mail, MessageCircle, Send } from "lucide-react";
import { alsText, anlaesse, laengen, lesen, pruefen, type Anfragedaten } from "@/lib/anfrage";
import { firma, lesbar, tel, whatsapp } from "@/lib/firma";

type Stand = "offen" | "sendet" | "fertig" | "ausweichen" | "zuviele";

export function Anfrage() {
  const [stand, setStand] = useState<Stand>("offen");
  const [hinweise, setHinweise] = useState<Partial<Record<keyof Anfragedaten, string>>>({});
  const [daten, setDaten] = useState<Anfragedaten | null>(null);
  const form = useRef<HTMLFormElement>(null);

  function zeigen(h: typeof hinweise) {
    setHinweise(h);
    const erstes = Object.keys(h)[0];
    if (erstes) form.current?.querySelector<HTMLElement>(`[name="${erstes}"]`)?.focus();
    return Boolean(erstes);
  }

  async function senden(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (stand === "sendet") return;
    const roh = Object.fromEntries(new FormData(e.currentTarget));
    const d = lesen(roh);
    if (zeigen(pruefen(d))) { setStand("offen"); return; }
    setDaten(d);
    setStand("sendet");
    try {
      const r = await fetch("/api/anfrage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, webseite: roh.webseite }) });
      if (r.ok) return setStand("fertig");
      if (r.status === 422) { zeigen((await r.json()).hinweise ?? {}); return setStand("offen"); }
      setStand(r.status === 429 ? "zuviele" : "ausweichen");
    } catch { setStand("ausweichen"); }
  }

  if (stand === "fertig" && daten)
    return (
      <div className="anfrage-fertig" role="status">
        <CircleCheck size={40} strokeWidth={1.75} aria-hidden />
        <h3>Danke, {daten.name}. Ihre Anfrage ist bei uns.</h3>
        <p>Wir melden uns unter {daten.telefon}. Wenn es eilt, rufen Sie an: <a href={tel(firma.telefon)}>{lesbar(firma.telefon)}</a></p>
      </div>
    );

  const feld = (name: keyof Anfragedaten) => ({ id: `a-${name}`, name, maxLength: laengen[name], "aria-invalid": hinweise[name] ? true : undefined, "aria-describedby": hinweise[name] ? `h-${name}` : undefined });
  const hinweis = (name: keyof Anfragedaten) => hinweise[name] && <span className="feld-hinweis" id={`h-${name}`}>{hinweise[name]}</span>;
  const text = daten ? `Hallo Mr. Croque, ich möchte den Partyservice anfragen.\n\n${alsText(daten)}` : "";

  return (
    <form ref={form} className="formular" onSubmit={senden} noValidate>
      <div className="feld"><label htmlFor="a-anlass">Anlass</label>
        <select {...feld("anlass")} defaultValue="" required><option value="" disabled>Bitte wählen</option>{anlaesse.map((a) => <option key={a}>{a}</option>)}</select>{hinweis("anlass")}</div>
      <div className="feld"><label htmlFor="a-datum">Datum der Feier</label><input {...feld("datum")} type="date" required />{hinweis("datum")}</div>
      <div className="feld"><label htmlFor="a-gaeste">Gäste, ungefähr</label><input {...feld("gaeste")} inputMode="numeric" required />{hinweis("gaeste")}</div>
      <div className="feld"><label htmlFor="a-ort">Ort der Feier (freiwillig)</label><input {...feld("ort")} />{hinweis("ort")}</div>
      <div className="feld breit"><label htmlFor="a-wuensche">Speisen, Wünsche, Allergien (freiwillig)</label><textarea {...feld("wuensche")} rows={4} /></div>
      <div className="feld"><label htmlFor="a-name">Ihr Name</label><input {...feld("name")} autoComplete="name" required />{hinweis("name")}</div>
      <div className="feld"><label htmlFor="a-telefon">Telefon</label><input {...feld("telefon")} type="tel" autoComplete="tel" required />{hinweis("telefon")}</div>
      <div className="feld breit"><label htmlFor="a-email">E-Mail (freiwillig)</label><input {...feld("email")} type="email" autoComplete="email" />{hinweis("email")}</div>
      <div className="visually-hidden" aria-hidden="true"><label>Webseite<input name="webseite" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="breit formular-ende">
        <button className="knopf knopf-rot knopf-gross" type="submit" aria-disabled={stand === "sendet"}><Send size={20} strokeWidth={1.75} aria-hidden /> {stand === "sendet" ? "Wird gesendet" : "Anfrage senden"}</button>
        <p>Wir nutzen Ihre Angaben nur für diese Anfrage. Mehr dazu im <Link href="/datenschutz">Datenschutz</Link>.</p>
      </div>
      <div className="breit" role="alert">
        {stand === "zuviele" && <p className="formular-meldung">Das waren viele Anfragen kurz hintereinander. Bitte warten Sie zehn Minuten oder rufen Sie an: <a href={tel(firma.telefon)}>{lesbar(firma.telefon)}</a></p>}
        {stand === "ausweichen" && (
          <div className="formular-meldung">
            <p><strong>Ihre Anfrage wurde noch nicht gesendet.</strong> Der direkte Versand klappt gerade nicht. Schicken Sie uns den fertigen Text mit einem Tipp:</p>
            <div className="knoepfe">
              <a className="knopf knopf-creme" href={whatsapp(text)} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} strokeWidth={1.75} aria-hidden /> Per WhatsApp senden</a>
              <a className="knopf knopf-linie" href={`mailto:${firma.email}?subject=${encodeURIComponent("Anfrage Partyservice")}&body=${encodeURIComponent(text)}`}><Mail size={20} strokeWidth={1.75} aria-hidden /> Per E-Mail senden</a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
