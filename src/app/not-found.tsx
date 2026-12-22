import Link from "next/link";
export default function NichtGefunden() {
  return (
    <section className="abschnitt erste dunkel leer"><div className="container"><h1>Dieses Stück ist schon weg</h1><p>Die Seite gibt es nicht oder nicht mehr.</p>
      <div className="knoepfe"><Link className="knopf knopf-rot" href="/">Zur Startseite</Link><Link className="knopf knopf-linie" href="/speisenangebot">Speisenangebot</Link></div></div></section>
  );
}
