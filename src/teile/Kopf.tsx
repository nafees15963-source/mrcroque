"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "@/bilder/logo.png";
import { firma, lesbar, navigation, tel } from "@/lib/firma";
import { HeuteOffen } from "./HeuteOffen";

export function Kopf() {
  const pfad = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [offen, setOffen] = useState(false);

  useEffect(() => { dialog.current?.close(); }, [pfad]);

  const links = navigation.map((n) => (
    <li key={n.href}>
      <Link href={n.href} aria-current={pfad === n.href ? "page" : undefined} onClick={() => dialog.current?.close()}>{n.name}</Link>
    </li>
  ));

  return (
    <header className="kopf dunkel">
      <div className="container kopf-reihe">
        <Link href="/" className="kopf-logo" aria-label="Mr. Croque, zur Startseite">
          <Image src={logo} alt="Mr. Croque, Croque & Pizza Lieferservice" sizes="124px" preload />
        </Link>
        <nav className="kopf-nav" aria-label="Hauptnavigation"><ul>{links}</ul></nav>
        <a className="knopf knopf-rot kopf-anruf" href={tel(firma.telefon)}>
          <Phone size={18} strokeWidth={1.75} aria-hidden /> {lesbar(firma.telefon)}
        </a>
        <button className="kopf-menue" type="button" aria-haspopup="dialog" aria-expanded={offen}
          onClick={() => { dialog.current?.showModal(); setOffen(true); }}>
          <Menu size={24} strokeWidth={1.75} aria-hidden /> Menü
        </button>
      </div>
      <dialog ref={dialog} className="menue dunkel" aria-label="Menü" onClose={() => setOffen(false)}>
        <div className="menue-kopf">
          <Image src={logo} alt="" sizes="124px" />
          <button type="button" className="kopf-menue" onClick={() => dialog.current?.close()}>
            <X size={24} strokeWidth={1.75} aria-hidden /> Schließen
          </button>
        </div>
        <nav aria-label="Hauptnavigation mobil"><ul>{links}</ul></nav>
        <div className="menue-fuss">
          <HeuteOffen />
          <a className="knopf knopf-rot" href={tel(firma.telefon)}><Phone size={18} strokeWidth={1.75} aria-hidden /> {lesbar(firma.telefon)}</a>
        </div>
      </dialog>
    </header>
  );
}
