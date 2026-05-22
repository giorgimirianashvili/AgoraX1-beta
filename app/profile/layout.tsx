import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Account profile pages contain user state, so keep them out of search.
export const metadata: Metadata = noIndexMetadata;

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}

