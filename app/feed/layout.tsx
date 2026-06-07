import type { Metadata } from "next";
import { createPageMetadata } from "../seo";

// This controls the browser/SEO title and description for the feed route.
// It is separate from page.tsx because Next.js reads metadata from layout files.
export const metadata: Metadata = createPageMetadata({
  title: "For You Feed",
  description:
    "აღმოაჩინე AgoraX-ის For You ფიდი პოლიტიკური პოსტებისთვის, საზოგადოებრივი დისკუსიებისთვის და ახალი მოსაზრებებისთვის.",
  path: "/feed",
});

export default function FeedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
