# Mr. Croque Pizzaservice Ahrensbök

Unternehmenswebsite mit Next.js. Bestellt wird auf mrcroque.de, per WhatsApp oder am Telefon. Keine Cookies, keine Datenbank.

```bash
npm install
npm run dev
```

| Was ändern? | Wo? |
| --- | --- |
| Telefon, Adresse, Links | `src/lib/firma.ts` |
| Öffnungszeiten und Feiertage | `src/lib/zeiten.ts` |
| Kategorien und Bilder | `src/lib/speisen.ts` |
| Gerichte | `src/data/gerichte.json` |
| Lieferorte | `src/data/liefergebiet.json` |
| Farben und Schriftgrößen | `src/app/tokens.css` |

Vor der Veröffentlichung `NEXT_PUBLIC_SITE_URL` auf die endgültige Adresse setzen, zum Beispiel `https://www.beispiel.de`. Sie steht in Sitemap, Vorschaubild und Suchmaschinendaten. Solange sie fehlt, ist die Seite für Suchmaschinen gesperrt.

## Formular für den Partyservice

Das Formular schickt die Anfrage per E-Mail an die Adresse aus `src/lib/firma.ts`. Dafür braucht der Server ein Google-App-Passwort dieses Gmail-Kontos in der Umgebungsvariable `GMAIL_APP_PASSWORT`. Es gehört nur in die Einstellungen des Hosters, nie in dieses Repository. Fehlt es, bietet das Formular den fertigen Text per WhatsApp oder E-Mail-Programm an.
