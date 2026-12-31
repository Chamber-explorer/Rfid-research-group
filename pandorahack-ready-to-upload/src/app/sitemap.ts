import type { MetadataRoute } from "next";
import { series } from "@/lib/series";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://pandorahack.com").replace(/\/$/,"");
  return ["","/shop","/about","/contact","/distributors","/privacy-policy","/terms","/shipping-returns",...series.map(p=>`/series/${p.slug}`)].map(path=>({url:base+path}));
}
