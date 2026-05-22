import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Auth pages should not appear in search results.
export const metadata: Metadata = noIndexMetadata;

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}

