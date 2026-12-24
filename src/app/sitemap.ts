import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/heor", "/diagnostics", "/exporters"];
  return routes.map((route) => ({
    url: `${SITE_META.baseUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.9,
  }));
}
