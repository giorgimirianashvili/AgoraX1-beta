import type { Metadata } from "next";
import { createPageMetadata } from "../seo";

// SEO: Route metadata for the mobile app announcement page.
export const metadata: Metadata = createPageMetadata({
  title: "მობილური აპლიკაცია | AgoraX",
  description:
    "AgoraX-ის მობილური აპლიკაცია მალე გახდის პოლიტიკურ დისკუსიებს და შეტყობინებებს უფრო ხელმისაწვდომს.",
  path: "/mobile-app",
});

export default function MobileAppLayout({ children }: { children: React.ReactNode }) {
  return children;
}

