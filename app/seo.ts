import type { Metadata } from "next";

// SEO: Keep core site metadata in one place so titles, canonical URLs, and social previews stay consistent.
export const siteConfig = {
  name: "AgoraX",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://agorax.ge",
  locale: "ka_GE",
  title: "AgoraX - თავისუფალი სიტყვის პლატფორმა",
  description:
    "AgoraX არის თავისუფალი სიტყვის პლატფორმა პოლიტიკური დისკუსიებისთვის, მედიის წყაროების შესაფასებლად და ცივილური საზოგადოებრივი საუბრისთვის.",
  keywords: [
    "AgoraX",
    "თავისუფალი სიტყვა",
    "პოლიტიკური დისკუსია",
    "საქართველო",
    "მედია",
    "პარტიები",
    "საზოგადოებრივი პლატფორმა",
  ],
};

// SEO: Shared metadata helper for public pages with canonical URLs and Open Graph/Twitter tags.
export function createPageMetadata({
  title,
  description = siteConfig.description,
  path = "/",
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} social preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

// SEO: Reusable noindex metadata for account, auth, and utility pages that should not rank in search.
export const noIndexMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

