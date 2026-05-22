import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Email verification pages should not be indexed.
export const metadata: Metadata = noIndexMetadata;

export default function EmailVerificationLayout({ children }: { children: React.ReactNode }) {
  return children;
}

