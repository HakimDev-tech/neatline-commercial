import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/site";

export const dynamic = "force-static";

const routes = [
  "/",
  "/services",
  "/sectors",
  "/quality-process",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
