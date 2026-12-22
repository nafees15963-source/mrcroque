import type { Metadata } from "next";
import { firma, lesbar, tel } from "@/lib/firma";
export const metadata: Metadata = { title: "Datenschutz", alternates: { canonical: "/datenschutz" } };

export default function Datenschutz() {
  return (
    <article className="recht container">
      <h1>Datenschutzerklärung</h1>
      <p>Diese Webseite stellt unser Unternehmen vor. Sie setzt keine Cookies, nutzt keine Statistik- oder Werbedienste und hat keine Kundenkonten. Für Anfragen zum Partyservice gibt es ein Formular.</p>
      <h2>Verantwortliche Stelle</h2>
      <p>{firma.name}, Inhaber: {firma.inhaber}<br />{firma.strasse}, {firma.plz} {firma.ort}<br />Telefon: <a href={tel(firma.telefon)}>{lesbar(firma.telefon)}</a><br />E-Mail: <a href={`mailto:${firma.email}`}>{firma.email}</a></p>
      <h2>Aufruf der Webseite</h2>
      <p>Wenn Sie unsere Seite öffnen, verarbeitet der Server unseres Hosting-Anbieters technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Browser und Betriebssystem. Das ist nötig, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse ist der sichere Betrieb der Webseite. Der Anbieter verarbeitet die Daten in unserem Auftrag und löscht sie, sobald sie dafür nicht mehr gebraucht werden.</p>
      <h2>Schriften, Bilder und Liefergebietskarte</h2>
      <p>Schriften, Bilder und die Karte zum Liefergebiet liegen auf unserem eigenen Server. Dafür wird keine Verbindung zu anderen Anbietern aufgebaut. Die Ortssuche läuft nur in Ihrem Browser, Ihre Eingabe wird nicht übertragen.</p>
      <h2>Google Maps</h2>
      <p>Auf der Seite „Kontakt“ können Sie eine Karte von Google Maps laden. Erst wenn Sie auf „Google-Karte laden“ klicken, werden Daten an Google übertragen, darunter Ihre IP-Adresse. Dabei kann Google auch Cookies setzen. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 Buchst. a DSGVO und § 25 Abs. 1 TDDDG. Die Einwilligung gilt nur bis Sie die Seite verlassen oder neu laden. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Daten können dabei auch in die USA gelangen. Mehr dazu steht in der <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.</p>
      <h2>Formular für den Partyservice</h2>
      <p>Wenn Sie das Formular absenden, erhalten wir Ihre Angaben als E-Mail: Anlass, Datum, Gästezahl, Ort, Wünsche, Name, Telefonnummer und, wenn Sie sie angeben, Ihre E-Mail-Adresse. Wir brauchen sie, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO. Angaben zu Allergien sind freiwillig, wir verwenden sie nur für die Planung Ihrer Feier und nur mit Ihrer Einwilligung nach Art. 9 Abs. 2 Buchst. a DSGVO. Die Webseite speichert die Angaben nicht. Gegen Missbrauch hält der Server Ihre IP-Adresse für höchstens zehn Minuten im Arbeitsspeicher. Unser Postfach wird bei Google (Gmail) geführt.</p>
      <h2>WhatsApp</h2>
      <p>Sie können uns über WhatsApp schreiben. Der Knopf auf unserer Seite ist ein einfacher Link, Daten fließen erst, wenn Sie ihn öffnen. Dann verarbeitet die WhatsApp Ireland Limited, Merrion Road, Dublin 4, Irland, Ihre Telefonnummer, Ihre Nachricht und Nutzungsdaten. Daten können dabei auch in die USA gelangen. Rechtsgrundlage für unsere Antwort ist Art. 6 Abs. 1 Buchst. b DSGVO. Mehr dazu steht in der <a href="https://www.whatsapp.com/legal/privacy-policy-eea?lang=de" target="_blank" rel="noopener noreferrer">Datenschutzrichtlinie von WhatsApp</a>. Wenn Sie WhatsApp nicht nutzen möchten, rufen Sie uns einfach an.</p>
      <h2>Anruf und E-Mail</h2>
      <p>Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben, um Ihr Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO, wenn es um eine Bestellung oder Feier geht, sonst Buchst. f. Wir löschen die Angaben, wenn sie nicht mehr gebraucht werden und keine gesetzliche Aufbewahrungsfrist gilt. Unser E-Mail-Postfach wird bei Google (Gmail) geführt.</p>
      <h2>Links zu anderen Seiten</h2>
      <p>Wir verlinken auf unsere Bestellseite mrcroque.de, auf Google Maps, WhatsApp, Instagram, Facebook, TikTok und OpenStreetMap. Es sind einfache Links. Daten fließen erst, wenn Sie einen Link öffnen. Dann gilt die Datenschutzerklärung der jeweiligen Seite.</p>
      <h2>Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Eine Einwilligung können Sie jederzeit für die Zukunft widerrufen. Einer Verarbeitung, die auf unserem berechtigten Interesse beruht, können Sie aus Gründen Ihrer besonderen Situation widersprechen. Schreiben Sie uns dafür eine E-Mail oder rufen Sie an.</p>
      <p>Sie können sich auch bei einer Aufsichtsbehörde beschweren. Für uns zuständig ist das Unabhängige Landeszentrum für Datenschutz Schleswig-Holstein, Holstenstraße 98, 24103 Kiel, <a href="https://www.datenschutzzentrum.de" target="_blank" rel="noopener noreferrer">www.datenschutzzentrum.de</a>.</p>
      <p>Stand: Dezember 2026</p>
    </article>
  );
}
