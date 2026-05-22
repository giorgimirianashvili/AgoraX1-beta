import type { Metadata } from "next";
import { createPageMetadata } from "../seo";

// SEO: Route metadata for the public discussion feed.
export const metadata: Metadata = createPageMetadata({
  title: "For You Feed | AgoraX",
  description:
    "აღმოაჩინე AgoraX-ის For You ფიდი პოლიტიკური პოსტებისთვის, საზოგადოებრივი დისკუსიებისთვის და ახალი მოსაზრებებისთვის.",
  path: "/feed",
});

export default function FeedLayout({ children }: { children: React.ReactNode }) {
  return children;
}

