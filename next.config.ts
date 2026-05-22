import type { NextConfig } from "next";

// SEO: Use a single Next config export and add crawl/cache-friendly headers for generated SEO files.
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(robots.txt|sitemap.xml|manifest.webmanifest)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
