import Image from "next/image";
import ganz from "@/bilder/pizza.webp";
import stueck from "@/bilder/pizza-stueck.webp";

/** Zwei freigestellte Ebenen desselben Fotos: Das Stück löst sich beim Laden aus der Pizza. */
export function Pizza() {
  return (
    <div className="pizza" role="img" aria-label="Pizza mit Kirschtomaten und Basilikum, ein Stück wird herausgezogen">
      <div className="pizza-dreh">
        <Image src={ganz} alt="" preload fetchPriority="high" quality={82} sizes="(max-width: 60rem) 130vw, 1000px" />
        <Image src={stueck} alt="" preload quality={82} className="pizza-stueck" sizes="(max-width: 60rem) 130vw, 1000px" />
      </div>
    </div>
  );
}
