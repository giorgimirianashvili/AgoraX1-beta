import type { Metadata } from "next";
import "./globals.css";
import CookieNotification from "./components/CookieNotification";
import { Analytics } from "@vercel/analytics/next"
import { createPageMetadata, siteConfig } from "./seo";

// SEO: Global default metadata used by pages that do not define a more specific title.
export const metadata: Metadata = {
  ...createPageMetadata({
    title: siteConfig.title,
    description: siteConfig.description,
    path: "/",
  }),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: "AgoraX" }],
  creator: "AgoraX",
  publisher: "AgoraX",
  category: "politics",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // SEO: Structured data helps search engines understand the platform as a Georgian discussion website.
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "ka-GE",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/favicon.png`,
    },
  };

  return (
    // SEO: Georgian is the primary page language, which helps crawlers and browsers classify the content correctly.
    <html lang="ka">
      <body
        // SEO: System fonts avoid render-blocking external font requests and make production builds deterministic.
        className="font-sans antialiased"
      >
        {/* SEO: JSON-LD is emitted once at the app root for crawler-readable site context. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
        <CookieNotification />
        <Analytics/>
      </body>
    </html>
  );
}
