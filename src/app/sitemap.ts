import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/truck-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tournee",
    "/carte",
    "/privatisations",
    "/contact",
    "/mentions-legales",
  ];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/tournee" || route === "/carte" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/mentions-legales" ? 0.3 : 0.85,
  }));
}
