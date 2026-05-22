import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Interactive filter flows are utility pages, so search crawlers should skip them.
export const metadata: Metadata = noIndexMetadata;

export default function FiltersLayout({ children }: { children: React.ReactNode }) {
  return children;
}

