import type { Metadata } from "next";
export const metadata: Metadata = { title: "Bildnachweise", alternates: { canonical: "/bildnachweise" }, robots: { index: false } };

const pexels: [string, number][] = [
  ["Pizza im Einstieg und in der Bestellszene der Startseite, bearbeitet", 35017345], ["Salami auf dieser Pizza, bearbeitet", 7970641], ["Pizza in der Uhr zu den Öffnungszeiten", 803290], ["Pizza mit Salami und Basilikum", 7970641],
  ["Pizzakarton, Lieferservice", 5056830], ["Pizza aus dem Karton, Abholservice", 4393520], ["Tafelrunde, Partyservice", 5791657], ["Gedeckter Tisch mit Kerzen", 5774934],
  ["Tomatensauce auf Pizzaböden", 5903539], ["Mehl über Pizzateig", 6937410], ["Hand auf Pizzateig", 20483146], ["Geteilte Pizza", 9543813],
  ["Indische Currys", 10508207], ["Calamares", 15801015], ["Glas Cola", 8879617],
];

export default function Bildnachweise() {
  return (
    <article className="recht container">
      <h1>Bildnachweise</h1>
      <h2>Eigene Bilder</h2>
      <p>Logo und die übrigen Speisenbilder stammen aus dem Bestand von Mr. Croque (mrcroque.de).</p>
      <h2>Pexels</h2>
      <p>Diese Fotos stehen unter der <a href="https://www.pexels.com/de-de/lizenz/" target="_blank" rel="noopener noreferrer">Pexels-Lizenz</a>. Sie sind Serviervorschläge und zeigen nicht unser Geschäft oder unsere Gäste.</p>
      <ul>{pexels.map(([n, id]) => <li key={n}><a href={`https://www.pexels.com/photo/${id}/`} target="_blank" rel="noopener noreferrer">{n}, Foto {id}</a></li>)}</ul>
      <h2>Karte</h2>
      <p>Straßenverläufe: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a> (ODbL). Ortskoordinaten: <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer">GeoNames</a> (CC BY 4.0). Küstenlinie: Natural Earth (gemeinfrei).</p>
    </article>
  );
}
