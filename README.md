# Mr. Croque Pizzaservice Ahrensbök

Unternehmenswebsite mit Next.js. Keine Bestellfunktion, keine Cookies, keine Datenbank.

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
