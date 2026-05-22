import type { MetadataRoute } from "next";
import { siteConfig } from "./seo";

// SEO: Tell crawlers which public pages can be indexed and keep private/utility pages out of results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/feed", "/parties", "/medias", "/mobile-app"],
      disallow: [
        "/api/",
        "/login",
        "/register",
        "/forgot-password",
        "/reset-password",
        "/email-verification",
        "/profile",
        "/me",
        "/logs",
        "/filters",
        "/products/upload",
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}

