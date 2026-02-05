export interface PostDto {
  id: string;
  title: string;
  content: string;
  images: string[];
  author: {
    name: { name: string; surname: string };
    profilepic?: string;
    identifier: string;
  };
  tags?: string[];
  createdAt: string;
}

function randomSentence() {
  const parts = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Praesent vitae eros eget tellus tristique bibendum.",
    "Donec rutrum sed sem quis venenatis.",
    "Proin quis tortor orci.",
    "Etiam at risus et justo dignissim congue.",
  ];
  return parts[Math.floor(Math.random() * parts.length)];
}

const now = Date.now();

export const testPosts: PostDto[] = Array.from({ length: 6 }).map((_, i) => {
  const id = `post-${i + 1}`;
  return {
    id,
    title: `Test Post ${i + 1}`,
    content: Array.from({ length: 6 })
      .map(() => randomSentence())
      .join(" "),
    images: [
      `https://picsum.photos/seed/${encodeURIComponent(id)}/1200/900`,
      `https://picsum.photos/seed/${encodeURIComponent(id)}-2/800/600`,
    ],
    author: {
      name: { name: ["Nino", "Giorgi", "Ana", "Luka"][i % 4], surname: "Tester" },
      identifier: `author-${(i % 3) + 1}`,
    },
    tags: ["test", "demo", i % 2 ? "news" : "blog"],
    createdAt: new Date(now - i * 1000 * 60 * 60 * 24).toISOString(),
  };
});

export function getPostById(id: string | undefined) {
  if (!id) return null;
  return testPosts.find((p) => p.id === id) ?? null;
}
