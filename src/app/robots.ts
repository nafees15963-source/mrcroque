import type { MetadataRoute } from "next";
import { seitenUrl } from "@/lib/firma";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${seitenUrl}/sitemap.xml` };
}
