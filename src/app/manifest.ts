import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Mr. Croque Pizzaservice Ahrensbök", short_name: "Mr. Croque", start_url: "/", display: "browser", background_color: "#120e0d", theme_color: "#120e0d", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }] };
}
