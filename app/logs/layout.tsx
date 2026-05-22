import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import { noIndexMetadata } from "../seo";

// SEO: Logs are operational/private pages and should not appear in search results.
export const metadata: Metadata = noIndexMetadata;

export default function LogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen w-full flex-col">LOADING LOGS...</div>
      }
    >
      <div className="flex min-h-screen w-full flex-col">
        <Navbar></Navbar>
        {children}
      </div>
    </Suspense>
  );
}
