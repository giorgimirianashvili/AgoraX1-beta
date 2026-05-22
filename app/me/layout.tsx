import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Current-user pages are private and should not be indexed.
export const metadata: Metadata = noIndexMetadata;

export default function MeLayout({ children }: { children: React.ReactNode }) {
  return children;
}

