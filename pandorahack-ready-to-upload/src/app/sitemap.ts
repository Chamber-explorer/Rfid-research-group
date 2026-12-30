import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const siteUrl = "https://pandorahack.com";

// Computed once at module-eval time so the sitemap stays a static,
// prerenderable value under Next's cacheComponents mode.
const buildTime = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/distributors", "/contact"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: buildTime,
  }));

  const productRoutes = products.map((p) => ({
    url: `${siteUrl}/products/${p.id}`,
    lastModified: buildTime,
  }));

  return [...staticRoutes, ...productRoutes];
}
