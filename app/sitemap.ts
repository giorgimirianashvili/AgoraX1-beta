import type { MetadataRoute } from "next";
import { siteConfig } from "./seo";

// SEO: Static sitemap for the public marketing/discovery routes in this app.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1 },
    { path: "/feed", priority: 0.9 },
    { path: "/parties", priority: 0.8 },
    { path: "/medias", priority: 0.8 },
    { path: "/mobile-app", priority: 0.6 },
  ];

  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: path === "/" || path === "/feed" ? "daily" : "weekly",
    priority,
  }));
}

