"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  Clock3,
  Eye,
  Flag,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Newspaper,
  Search,
  Send,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

// This describes the old data format that comes from /api/products.
// We keep it here because the backend still sends product-like objects,
// even though this page now displays them as social media posts.
type Product = {
  id: string;
  name: string;
  description: string;
  images: string[];
  owner: {
    name: { name: string; surname: string };
    profilepic: string;
    identifier: string;
  };
  category: string;
  hash: string;
  best_selling: boolean;
  rating: string;
  reviews: number;
  createdAt: Date | string;
  likes?: number;
  dislikes?: number;
  authenticity?: number;
};

// This is the new shape that the feed UI wants to render.
// A "FeedPost" is easier to understand for a social media page:
// it has an author, title, body text, trust score, sources, likes, comments, and views.
type FeedPost = {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  verified: boolean;
  role: string;
  topic: string;
  title: string;
  body: string;
  image?: string;
  createdAt: Date;
  trustScore: number;
  sourceLabel: string;
  sourceCount: number;
  likes: number;
  comments: number;
  reposts: number;
  views: number;
  status: "checked" | "context" | "developing";
};

// These are the topic buttons shown in the left sidebar and mobile filter row.
const topics = ["ყველა", "პოლიტიკა", "მედია", "ეკონომიკა", "საზოგადოება"];

// These are fallback posts.
// If the API is empty or fails, the feed still looks realistic while developing/testing.
const mockPosts: FeedPost[] = [
  {
    id: "post-1",
    author: "ნინო გაბელია",
    handle: "nino.gabelia",
    avatar: "https://i.pravatar.cc/120?img=47",
    verified: true,
    role: "საზოგადოებრივი რედაქტორი",
    topic: "პოლიტიკა",
    title: "საკომიტეტო მოსმენის მთავარი საკითხები ერთ ქრონოლოგიაში",
    body:
      "დღევანდელი განხილვა სამ მთავარ თემას შეეხო: ბიუჯეტის ცვლილებას, რეგიონულ პროგრამებს და საჯარო ინფორმაციის ხელმისაწვდომობას. პოსტში თავმოყრილია მხოლოდ ოფიციალური ჩანაწერებით დადასტურებული ნაწილი.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
    createdAt: new Date(Date.now() - 1000 * 60 * 18),
    trustScore: 94,
    sourceLabel: "ოფიციალური ოქმი",
    sourceCount: 4,
    likes: 284,
    comments: 42,
    reposts: 31,
    views: 8400,
    status: "checked",
  },
  {
    id: "post-2",
    author: "ლუკა მაისურაძე",
    handle: "luka.factdesk",
    avatar: "https://i.pravatar.cc/120?img=12",
    verified: true,
    role: "ფაქტების შემმოწმებელი",
    topic: "მედია",
    title: "როგორ გავრცელდა ერთი ციტატა მედია ქსელებში",
    body:
      "პირველი ვერსია სააგენტოებიდან წამოვიდა, შემდეგ კი რამდენიმე ტელეარხმა კონტექსტის გარეშე გადაბეჭდა. ქვემოთ ჩანს წყაროების ჯაჭვი და სად დაემატა ინტერპრეტაცია.",
    createdAt: new Date(Date.now() - 1000 * 60 * 68),
    trustScore: 88,
    sourceLabel: "3 პირველწყარო",
    sourceCount: 7,
    likes: 191,
    comments: 27,
    reposts: 19,
    views: 5200,
    status: "context",
  },
  {
    id: "post-3",
    author: "ანა კაკაბაძე",
    handle: "ana.civic",
    avatar: "https://i.pravatar.cc/120?img=32",
    verified: false,
    role: "მოქალაქე ავტორი",
    topic: "საზოგადოება",
    title: "ადგილობრივი შეხვედრის ჩანაწერი და ღია კითხვები",
    body:
      "შეხვედრაზე მოსახლეობამ ტრანსპორტის გრაფიკი, ხმაური და მწვანე სივრცეების დაცვა დააყენა. დავამატე ჩანაწერის მონაკვეთები და მონიშნული კითხვები, რომელზეც პასუხი ჯერ არ არის მიღებული.",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
    trustScore: 76,
    sourceLabel: "საჯარო ჩანაწერი",
    sourceCount: 2,
    likes: 136,
    comments: 35,
    reposts: 12,
    views: 3100,
    status: "developing",
  },
];

// Each post has a status. This object decides what Georgian label and colors to show for that status.
const statusCopy = {
  checked: { label: "დადასტურებულია", className: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  context: { label: "კონტექსტით", className: "text-blue-700 bg-blue-50 border-blue-200" },
  developing: { label: "ვითარდება", className: "text-amber-700 bg-amber-50 border-amber-200" },
};

// Turns a Date into short Georgian relative time, for example: "18 წთ" or "4 სთ".
function formatTimeAgo(value: Date): string {
  const seconds = Math.floor((Date.now() - value.getTime()) / 1000);
  if (seconds < 60) return "ახლახან";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} წთ`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} სთ`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} დღე`;
  return value.toLocaleDateString("ka-GE");
}

// Makes large numbers shorter in the UI, for example 8400 becomes something compact.
function compactNumber(value: number): string {
  return Intl.NumberFormat("ka-GE", {
    notation: value >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

// Builds fallback avatar letters from a person's name when there is no profile photo.
// Example: "ნინო გაბელია" becomes "ნგ".
function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

// Converts old backend product data into the new FeedPost format.
// This lets us redesign the frontend now without waiting for the backend to change.
function normalizeProduct(product: Product, index: number): FeedPost {
  const author = [product.owner?.name?.name, product.owner?.name?.surname].filter(Boolean).join(" ") || "AgoraX ავტორი";
  const trustScore = product.authenticity ?? 72 + (index % 4) * 6;

  return {
    id: product.id,
    author,
    handle: product.owner?.identifier || `author-${index + 1}`,
    avatar: product.owner?.profilepic || "",
    verified: trustScore >= 85,
    role: trustScore >= 85 ? "დადასტურებული ავტორი" : "საზოგადოებრივი ავტორი",
    topic: product.category || topics[(index % (topics.length - 1)) + 1],
    title: product.name || "საზოგადოებრივი პოსტი",
    body: product.description || "დეტალები დაემატება ავტორის მიერ.",
    image: product.images?.[0] || undefined,
    createdAt: new Date(product.createdAt),
    trustScore,
    sourceLabel: product.hash ? "წყარო მითითებულია" : "წყარო მოსაძიებელია",
    sourceCount: product.hash ? 2 : 0,
    likes: product.likes ?? 30 + index * 12,
    comments: product.reviews ?? 8 + index * 3,
    reposts: Math.max(2, Math.floor((product.likes ?? 25) / 8)),
    views: 1200 + index * 850,
    status: trustScore >= 85 ? "checked" : trustScore >= 75 ? "context" : "developing",
  };
}

export default function FeedPage() {
  // React state stores values that can change while the user is on the page.
  // posts: all posts in the feed
  // loading: whether posts are still being fetched
  // searchQuery: text typed into the search input
  // activeTopic: selected topic filter
  // showFilters: whether mobile filters are open
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState("ყველა");
  const [showFilters, setShowFilters] = useState(false);

  // useEffect runs after the page loads in the browser.
  // Here it fetches the old API data, converts it to FeedPost objects,
  // and falls back to mockPosts if the API is unavailable.
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();
        const rawProducts = Array.isArray(data)
          ? data
          : typeof data === "object" && data !== null
            ? (Object.values(data).flat() as Product[])
            : [];

        setPosts(rawProducts.length ? rawProducts.map(normalizeProduct) : mockPosts);
      } catch {
        setPosts(mockPosts);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // useMemo recalculates filteredPosts only when posts/search/topic changes.
  // It filters posts by the selected topic and by the user's search text.
  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const topicMatches = activeTopic === "ყველა" || post.topic === activeTopic;
      const queryMatches =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.topic.toLowerCase().includes(query);

      return topicMatches && queryMatches;
    });
  }, [activeTopic, posts, searchQuery]);

  // Static trending topics for the right sidebar.
  // Later this can come from an API instead of being hardcoded.
  const trendingTopics = useMemo(
    () => [
      { label: "წყაროების გამჭვირვალობა", posts: 128 },
      { label: "არჩევნების მონიტორინგი", posts: 96 },
      { label: "მედიის ანალიზი", posts: 74 },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Navbar />

      {/* Main page grid: left sidebar, center feed, right sidebar on large screens. */}
      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)_300px] lg:px-8">
        {/* Left sidebar: topic navigation and explanation of trust signals. */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold text-slate-900">თემები</h2>
              <div className="space-y-1">
                {topics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition ${
                      activeTopic === topic
                        ? "bg-red-50 text-red-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                  >
                    <span>{topic}</span>
                    {activeTopic === topic && <CheckCircle2 className="h-4 w-4" />}
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                სანდოობის ცენტრი
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                <p>წყაროს ბეჯები ჩანს მხოლოდ მაშინ, როცა პოსტს აქვს მითითებული პირველწყარო ან კონტექსტი.</p>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-[86%] rounded-full bg-emerald-500" />
                </div>
                <p className="font-medium text-slate-900">საშუალო სანდოობა: 86%</p>
              </div>
            </section>
          </div>
        </aside>

        <section className="min-w-0 space-y-4">
          {/* Page heading: tells users what this feed is about. */}
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">AgoraX</p>
                <h1 className="text-2xl font-bold text-slate-950">For You</h1>
              </div>
              <p className="text-sm text-slate-500">გადამოწმებული წყაროები, კონტექსტი და ცივილური დისკუსია</p>
            </div>
          </div>

          {/* Composer card: this looks like the place where a user would start writing a new post. */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 font-semibold text-red-700">
                AG
              </div>
              <div className="min-w-0 flex-1">
                <button className="flex w-full items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm text-slate-500 transition hover:border-slate-300 hover:bg-white">
                  გააზიარე გადამოწმებული ინფორმაცია...
                </button>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
                    <Newspaper className="h-4 w-4" />
                    წყარო
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
                    <ShieldCheck className="h-4 w-4" />
                    ფაქტი
                  </button>
                  <button className="ml-auto inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
                    <Send className="h-4 w-4" />
                    გამოქვეყნება
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Search and filters: users can search text or open topic filters on mobile. */}
          <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="ძიება ავტორით, თემით ან ტექსტით"
                  className="h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 rounded-md p-1 text-slate-400 transition -translate-y-1/2 hover:bg-slate-100 hover:text-slate-700"
                    aria-label="ძიების გასუფთავება"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </label>
              <button
                type="button"
                onClick={() => setShowFilters((value) => !value)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-200 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <SlidersHorizontal className="h-4 w-4" />
                ფილტრი
              </button>
            </div>

            {showFilters && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
                {topics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${
                      activeTopic === topic
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading && (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 shadow-sm">
              იტვირთება სანდო ფიდი...
            </div>
          )}

          {!loading && filteredPosts.length === 0 && (
            <div className="rounded-lg border border-slate-200 bg-white p-10 text-center shadow-sm">
              <Search className="mx-auto mb-3 h-10 w-10 text-slate-300" />
              <h2 className="text-lg font-semibold text-slate-900">პოსტები არ მოიძებნა</h2>
              <p className="mt-1 text-sm text-slate-500">სცადე სხვა სიტყვა ან შეცვალე თემა.</p>
            </div>
          )}

          {/* Post list: each FeedPost becomes one social media style post card. */}
          {filteredPosts.map((post) => {
            // Pick the correct status label/colors and choose a fallback image when a post has no image.
            const status = statusCopy[post.status];
            const image = post.image || `https://picsum.photos/seed/${encodeURIComponent(post.id)}/1100/620`;

            return (
              <article key={post.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <div className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    {/* Avatar: use the author's photo if available, otherwise show their initials. */}
                    {post.avatar ? (
                      <img src={post.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                        {initials(post.author)}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      {/* Author row: name, verification badge, handle, and time. */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <Link href={`/seller/${post.handle}`} className="truncate font-semibold text-slate-950 hover:underline">
                          {post.author}
                        </Link>
                        {post.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-blue-600" />}
                        <span className="text-sm text-slate-500">@{post.handle}</span>
                        <span className="text-sm text-slate-300">•</span>
                        <span className="inline-flex items-center gap-1 text-sm text-slate-500">
                          <Clock3 className="h-3.5 w-3.5" />
                          {formatTimeAgo(post.createdAt)}
                        </span>
                      </div>
                      {/* Trust/status badges under the author row. */}
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium">
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">{post.role}</span>
                        <span className={`rounded-full border px-2.5 py-1 ${status.className}`}>{status.label}</span>
                      </div>
                    </div>

                    <button className="rounded-md p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label="მეტი მოქმედება">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </div>

                  <Link href={`/products/${post.id}`} className="mt-4 block">
                    <h2 className="text-xl font-semibold leading-snug text-slate-950 hover:underline">{post.title}</h2>
                  </Link>
                  {/* Post body text. */}
                  <p className="mt-3 text-[15px] leading-7 text-slate-700">{post.body}</p>

                  {/* Post image. */}
                  <div className="mt-4 overflow-hidden rounded-md border border-slate-200 bg-slate-100">
                    <img src={image} alt="" className="h-64 w-full object-cover sm:h-80" loading="lazy" />
                  </div>

                  {/* Trust panel: explains why the post should feel credible. */}
                  <div className="mt-4 grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm sm:grid-cols-3">
                    <div className="flex items-center gap-2 text-slate-700">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      <span className="font-medium">{post.trustScore}% სანდოობა</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Newspaper className="h-4 w-4 text-blue-600" />
                      <span>{post.sourceLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Sparkles className="h-4 w-4 text-amber-600" />
                      <span>{post.sourceCount} წყარო</span>
                    </div>
                  </div>
                </div>

                {/* Action bar: like, comment, share, views, save, and report buttons. */}
                <div className="flex flex-wrap items-center gap-1 border-t border-slate-100 px-3 py-2 text-sm text-slate-600">
                  <button className="inline-flex items-center gap-2 rounded-md px-3 py-2 font-medium transition hover:bg-rose-50 hover:text-rose-700">
                    <Heart className="h-4 w-4" />
                    {compactNumber(post.likes)}
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md px-3 py-2 font-medium transition hover:bg-blue-50 hover:text-blue-700">
                    <MessageCircle className="h-4 w-4" />
                    {compactNumber(post.comments)}
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-md px-3 py-2 font-medium transition hover:bg-emerald-50 hover:text-emerald-700">
                    <Share2 className="h-4 w-4" />
                    {compactNumber(post.reposts)}
                  </button>
                  <span className="ml-auto inline-flex items-center gap-2 px-3 py-2 text-slate-500">
                    <Eye className="h-4 w-4" />
                    {compactNumber(post.views)}
                  </span>
                  <button className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800" aria-label="შენახვა">
                    <Bookmark className="h-4 w-4" />
                  </button>
                  <button className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800" aria-label="რეპორტი">
                    <Flag className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Right sidebar: trending topics and rules that make the feed feel moderated/trustworthy. */}
        <aside className="hidden xl:block">
          <div className="sticky top-24 space-y-4">
            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <TrendingUp className="h-4 w-4 text-red-600" />
                აქტუალური
              </div>
              <div className="space-y-3">
                {trendingTopics.map((item, index) => (
                  <Link key={item.label} href="/feed" className="block rounded-md p-2 transition hover:bg-slate-50">
                    <div className="text-xs text-slate-400">#{index + 1}</div>
                    <div className="text-sm font-medium text-slate-900">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.posts} პოსტი</div>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="mb-3 text-sm font-semibold text-slate-900">ფიდის წესები</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  მიუთითე პირველწყარო, როცა ფაქტს აზიარებ.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  მონიშნე მოსაზრება და დადასტურებული ფაქტი ცალ-ცალკე.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  კონტექსტის დამატება ზრდის პოსტის სანდოობას.
                </li>
              </ul>
            </section>
          </div>
        </aside>
      </main>

      <Footer />
    </div>
  );
}
