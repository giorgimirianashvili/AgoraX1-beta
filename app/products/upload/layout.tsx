import type { Metadata } from "next";
import { noIndexMetadata } from "../../seo";

// SEO: Product upload is an authenticated workflow and should not be indexed.
export const metadata: Metadata = noIndexMetadata;

export default function ProductUploadLayout({ children }: { children: React.ReactNode }) {
  return children;
}

