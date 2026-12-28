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

Die öffentliche Seite bei Vercel ist für Suchmaschinen freigegeben, Vorschauen sind gesperrt. Die Adresse in Sitemap, Vorschaubild und Suchmaschinendaten kommt von Vercel. Mit `NEXT_PUBLIC_SITE_URL` lässt sie sich fest vorgeben, zum Beispiel `https://www.beispiel.de`.

## Formular für den Partyservice

Das Formular schickt die Anfrage per E-Mail an die Adresse aus `src/lib/firma.ts`. Dafür braucht der Server ein Google-App-Passwort dieses Gmail-Kontos in der Umgebungsvariable `GMAIL_APP_PASSWORT`. Es gehört nur in die Einstellungen des Hosters, nie in dieses Repository. Fehlt es, bietet das Formular den fertigen Text per WhatsApp oder E-Mail-Programm an.
