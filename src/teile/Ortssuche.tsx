"use client";
import "@astryxdesign/core/astryx.css";
import { Theme, defineTheme } from "@astryxdesign/core/theme";
import { Typeahead, createStaticSource } from "@astryxdesign/core/Typeahead";
import { useMemo } from "react";

export type Ort = { id: string; label: string; auxiliaryData: { plz: string } };

/** Astryx-Bausteine übernehmen Farben und Schrift der Seite */
const thema = defineTheme({
  name: "mr-croque",
  tokens: {
    "--color-accent": "var(--color-rot)", "--color-on-accent": "var(--color-creme)",
    "--color-background-surface": "var(--color-creme)", "--color-background-popover": "var(--color-creme)",
    "--color-text-primary": "var(--color-tinte)", "--color-text-secondary": "var(--color-tinte-2)",
    "--color-border-control": "var(--color-tinte-2)", "--radius-element": "6px", "--radius-container": "6px", "--size-element-lg": "52px",
  },
});

export default function Ortssuche({ orte, wert, onWert }: { orte: Ort[]; wert: Ort | null; onWert: (o: Ort | null) => void }) {
  const quelle = useMemo(() => createStaticSource(orte, { keywords: (o) => [o.auxiliaryData.plz] }), [orte]);
  return (
    <Theme theme={thema} mode="light">
      <Typeahead<Ort> label="Ihr Ort oder Ihre Postleitzahl" placeholder="zum Beispiel Gnissau" size="lg" width="100%" searchSource={quelle}
        value={wert} onChange={onWert} debounceMs={0} maxMenuItems={5} emptySearchText="Nicht auf der Liste. Bitte rufen Sie uns kurz an."
        renderItem={(o) => <span className="ort-zeile">{o.label}<span>{o.auxiliaryData.plz}</span></span>} />
    </Theme>
  );
}
