import type { Metadata } from "next";
import { createPageMetadata } from "../seo";

// SEO: Route metadata for political party discovery.
export const metadata: Metadata = createPageMetadata({
  title: "პარტიები | AgoraX",
  description:
    "შეადარე პოლიტიკური პარტიები, იდეოლოგიები, პოპულარობა და საზოგადოებრივი პოზიციები AgoraX-ზე.",
  path: "/parties",
});

export default function PartiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

