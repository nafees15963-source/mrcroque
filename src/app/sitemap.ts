import type { MetadataRoute } from "next";
import { navigation, seitenUrl } from "@/lib/firma";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...navigation.map((n) => n.href), "/impressum", "/datenschutz"].map((p) => ({ url: new URL(p, seitenUrl).href }));
}
