import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Registration forms are private workflow pages, so keep them noindex.
export const metadata: Metadata = noIndexMetadata;

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}

