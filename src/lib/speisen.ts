import type { StaticImageData } from "next/image";
import gerichte from "@/data/gerichte.json";
import pizza from "@/bilder/speise-pizza.jpg";
import calzone from "@/bilder/speise-calzone.jpg";
import croque from "@/bilder/speise-croque.jpg";
import broetchen from "@/bilder/speise-pizzabroetchen.jpg";
import fladen from "@/bilder/speise-fladenbrot.jpg";
import salat from "@/bilder/speise-salat.jpg";
import nudeln from "@/bilder/speise-nudeln.jpg";
import reis from "@/bilder/speise-reis.jpg";
import indisch from "@/bilder/speise-indisch.jpg";
import auflauf from "@/bilder/speise-auflauf.jpg";
import schnitzel from "@/bilder/speise-schnitzel.jpg";
import haehnchen from "@/bilder/speise-haehnchen.jpg";
import griechisch from "@/bilder/speise-griechisch.jpg";
import grill from "@/bilder/speise-grill.jpg";
import fisch from "@/bilder/speise-fisch.jpg";
import burger from "@/bilder/speise-burger.jpg";
import beilagen from "@/bilder/speise-beilagen.jpg";
import getraenke from "@/bilder/speise-getraenke.jpg";

export type Gericht = { n: string; d?: string };
export type Kategorie = { id: string; name: string; text: string; alt: string; bild: StaticImageData; gerichte: Gericht[] };

const k = (id: keyof typeof gerichte, name: string, bild: StaticImageData, text: string, alt: string): Kategorie => ({
  id, name, bild, text, alt, gerichte: gerichte[id] as Gericht[],
});

/** Beschreibungen stützen sich nur auf Gerichte, die auf der bisherigen Karte stehen. */
export const kategorien: Kategorie[] = [
  k("pizza", "Pizza", pizza, "Von Margherita über Salami bis Mr. Croque Spezial, in 22, 26 oder 36 cm.", "Pizza mit Salami, Champignons und Oliven auf dunklem Holz"),
  k("calzone", "Calzone", calzone, "Gefüllte Teigtaschen, zum Beispiel mit Salami, Thunfisch oder Gyros.", "Goldbraune Calzone mit Tomatensauce"),
  k("croques", "Croques", croque, "Unser Namensgeber, belegt nach Ihrem Geschmack, mit Salat und einer Sauce nach Wahl.", "Croque mit Hähnchen, Mais und Paprika"),
  k("pizzabroetchen", "Pizzabrötchen", broetchen, "Sieben Stück mit Formschinken, Salami oder Käse, dazu Knoblauchsauce.", "Teller mit gefüllten Pizzabrötchen"),
  k("fladenbrote", "Gefüllte Fladenbrote", fladen, "Mit Salami, Thunfisch, Gyros, Pute oder vegetarisch, immer mit Salat.", "Gefülltes Fladenbrot mit Tomaten und Salat"),
  k("salate", "Salate", salat, "Bauernsalat, Hirtensalat, Chefsalat oder Nizza-Salat.", "Gemischter Salat mit Tomaten, Gurken, Mais und Oliven"),
  k("nudeln", "Nudelgerichte", nudeln, "Spaghetti, Maccaroni, Tortellini, Nudelpfannen und Lasagne.", "Spaghetti Bolognese mit Basilikum"),
  k("reis", "Reisgerichte", reis, "Reispfannen mit Gemüse, Huhn oder Pute.", "Bunte Reispfanne mit Erbsen, Mais und Paprika"),
  k("indisch", "Indische Spezialitäten", indisch, "Chicken Masala, Curry, Saag und Jalfrise, dazu Reis.", "Vier Schalen mit indischen Currys"),
  k("auflaeufe", "Gemüseaufläufe", auflauf, "Broccoli, Blumenkohl, Kartoffeln und Spinat, dazu ein halbes Brot.", "Überbackener Gemüseauflauf mit Broccoli"),
  k("schnitzel", "Schnitzel", schnitzel, "Jägerschnitzel, Pfeffer-Schnitzel oder klassisch mit Zitrone.", "Paniertes Schnitzel mit Zitrone, Pommes frites und Salat"),
  k("haehnchen", "Hähnchengerichte", haehnchen, "Hähnchen und Pute vom Grill oder in Sauce, dazu Nuggets und Wings.", "Gegrillte Hähnchenbrustfilets"),
  k("griechisch", "Griechische Spezialitäten", griechisch, "Gyros mit Tzatziki, überbacken oder als Gyros Samos mit Calamari.", "Gyros mit Reis und Tzatziki"),
  k("grill", "Grillspezialitäten", grill, "Grillteller Athen, Korfu und Kreta, für eine oder zwei Personen.", "Lammkoteletts auf dem Grillrost"),
  k("fisch", "Fischgerichte", fisch, "Calamares mit Knobisauce, Scampis und Scampis Mafia.", "Knusprige Calamares mit Dip"),
  k("burger", "Burger", burger, "Jumbo-Burger mit Pommes, vom Hamburger bis zum Gyrosburger.", "Burger mit zwei Lagen Fleisch, Käse und Salat"),
  k("beilagen", "Beilagen", beilagen, "Pommes frites, Kroketten, Currywurst und viele Saucen.", "Goldgelbe Pommes frites"),
  k("getraenke", "Getränke", getraenke, "Cola, Fanta, Wasser, Ayran und mehr.", "Glas Cola mit Eiswürfeln"),
];
