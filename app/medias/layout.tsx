import type { Metadata } from "next";
import { createPageMetadata } from "../seo";

// SEO: Route metadata for media source evaluation.
export const metadata: Metadata = createPageMetadata({
  title: "მედია წყაროები | AgoraX",
  description:
    "დააკვირდი მედია წყაროებს, სანდოობის მაჩვენებლებს და ინფორმაციის წარმომავლობას AgoraX-ზე.",
  path: "/medias",
});

export default function MediasLayout({ children }: { children: React.ReactNode }) {
  return children;
}

