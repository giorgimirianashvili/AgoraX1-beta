import type { Metadata } from "next";
import { noIndexMetadata } from "../seo";

// SEO: Password reset pages should not be indexed.
export const metadata: Metadata = noIndexMetadata;

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}

