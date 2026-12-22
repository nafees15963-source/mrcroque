"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { firma, lesbar, tel, whatsapp } from "@/lib/firma";

const wege = [
  { name: "Online bestellen", text: "Alle Gerichte mit Preisen", href: firma.bestellseite, Bild: ShoppingBag, neu: true },
  { name: "Per WhatsApp", text: lesbar(firma.whatsapp), href: whatsapp(), Bild: MessageCircle, neu: true },
  { name: "Am Telefon", text: lesbar(firma.telefon), href: tel(firma.telefon), Bild: Phone, neu: false },
];

/** Beim Scrollen wird ein Stück aus der Pizza gehoben: gerenderte Einzelbilder auf einer Zeichenfläche */
export function Szene() {
  const rahmen = useRef<HTMLElement>(null);
  const flaeche = useRef<HTMLCanvasElement>(null);
  const [aktiv, setAktiv] = useState(0);

  useEffect(() => {
    const el = rahmen.current, c = flaeche.current, stift = c?.getContext("2d");
    if (!el || !c || !stift) return;
    const hochkant = matchMedia("(max-width: 60rem)").matches;
    const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const [ordner, anzahl, b, h] = hochkant ? (["hoch", 36, 640, 1138] as const) : (["quer", 48, 1280, 800] as const);
    c.width = b; c.height = h;
    const bilder: (HTMLImageElement | undefined)[] = Array(anzahl);
    let gezeigt = -1, takt = 0, ende = false;

    const zeichnen = () => {
      takt = 0;
      const r = el.getBoundingClientRect(), weg = r.height - innerHeight;
      const p = ruhig ? 1 : Math.min(1, Math.max(0, (-r.top + innerHeight * 0.25) / (weg + innerHeight * 0.25)));
      setAktiv(Math.min(2, Math.floor(p * 3)));
      const ziel = Math.round(p * (anzahl - 1));
      let n = -1;
      for (let d = 0; d < anzahl && n < 0; d++) n = bilder[ziel - d] ? ziel - d : bilder[ziel + d] ? ziel + d : -1;
      if (n < 0 || n === gezeigt) return;
      gezeigt = n;
      stift.clearRect(0, 0, b, h);
      stift.drawImage(bilder[n]!, 0, 0, b, h);
      c.dataset.bild = String(n);
    };
    const anstossen = () => { takt ||= requestAnimationFrame(zeichnen); };
    const laden = async (n: number) => {
      const i = new Image();
      i.src = `/szene/${ordner}/${String(n).padStart(2, "0")}.webp`;
      try { await i.decode(); } catch { return; }
      if (!ende) { bilder[n] = i; anstossen(); }
    };
    const waechter = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      waechter.disconnect();
      if (ruhig) return laden(anzahl - 1);
      // Erst grob über die ganze Bewegung, dann die Zwischenbilder
      const folge = [...new Set([8, 4, 2, 1].flatMap((s) => Array.from({ length: Math.ceil(anzahl / s) }, (_, k) => k * s)))];
      const arbeiter = async () => { for (let n = folge.shift(); n !== undefined && !ende; n = folge.shift()) await laden(n); };
      await Promise.all([arbeiter(), arbeiter(), arbeiter(), arbeiter()]);
    }, { rootMargin: "60% 0px" });
    waechter.observe(el);
    addEventListener("scroll", anstossen, { passive: true });
    addEventListener("resize", anstossen);
    return () => { ende = true; waechter.disconnect(); cancelAnimationFrame(takt); removeEventListener("scroll", anstossen); removeEventListener("resize", anstossen); };
  }, []);

  return (
    <section className="szene dunkel" ref={rahmen}>
      <div className="szene-buehne">
        <canvas ref={flaeche} className="szene-bild" role="img" aria-label="Salamipizza auf einem Holzbrett, ein Stück wird mit langen Käsefäden herausgehoben" />
        <div className="container szene-text">
          <h2>Greifen Sie zu.</h2>
          <ul>
            {wege.map(({ name, text, href, Bild, neu }, i) => (
              <li key={name} data-aktiv={i === aktiv || undefined}>
                <a href={href} {...(neu ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Bild size={24} strokeWidth={1.75} aria-hidden /><span><strong>{name}</strong>{text}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
