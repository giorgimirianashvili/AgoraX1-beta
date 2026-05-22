import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Password recovery pages should not be indexed.
export const metadata: Metadata = noIndexMetadata;

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}

