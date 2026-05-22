"use client";

import { useState, useEffect, useMemo } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Link from "next/link";
import Footer from "../components/Footer";
import { Search, X, Filter, SlidersHorizontal, ThumbsUp, ThumbsDown, ShieldCheck, MessageCircle } from "lucide-react";

// Long mock body text for text-only posts
const MOCK_TEXT_POST_BODIES = [
  `ველოსიპედი შესანიშნავ მდგომარეობაშია, ბოლო წელს შევიძინე მაგრამ ნაკლებად ვიყენებ. ყველა აქსესუარი და ორიგინალი საბურავები. იყიდება იმიტომ რომ ბინაში ადგილი არ მაქვს. შეგიძლიათ მოხვიდეთ ნახვაზე. ტექნიკური მდგომარეობა იდეალურია. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ტექსტი კიდევ გრძელია რომ ვნახოთ როგორ იჭრება ინტერფეისი.`,
  `გირჩევნიათ ლაშქრობა? ეს აღწერა მხოლოდ ტექსტია, ფოტოების გარეშე. პროდუქტი: ტანსაცმელი და ტურისტული ტ equipმენტი. ყველაფერი სუფთა და მუშა მდგომარეობაში. ფასი შეთანხმებით. დეტალური ინფორმაცია პირადი შეკითხვისას. This is a text-only post with no media attached. The description can be as long as the author wants. We will only show a portion of it in the feed so the layout stays clean and readable. Click through to see the full post.`,
  `დიდი ტექსტი ტესტისთვის. ეს პოსტი არ შეიცავს სურათებს ან სხვა მედიას. აქ იქნება ძალიან გრძელი აღწერა: პირველი აბზაცი. მეორე აბზაცი იგივე თემის გაგრძელება. მესამე აბზაცი კიდევ მეტი ინფორმაციით. მეოთხე და მეხუთე აბზაცებიც. ზოგჯერ მომხმარებლები წერენ ნამდვილად გრძელ პოსტებს და ჩვენ უნდა ვაჩვენოთ მხოლოდ ნაწილი, რათა ფიდი არ გადაიტვირთოს. ბოლო წინადადებები აქ.`,
];

// Mock post/product data shaped to match the Product interface
const generateMockProducts = (count: number) => {
  const categories = ["ველოსიპედი", "ლაშქრობა", "კვადროციკლი", "თხილამურები"];
  const withMedia = Array.from({ length: count }, (_, index) => {
    const id = `img-${index + 1}`;
    const name = `Product ${index + 1}`;
    const category = categories[index % categories.length];
    const price = Math.floor(Math.random() * 1000) + 100;
    const rating = (Math.random() * 2 + 3).toFixed(1);
    const likes = Math.floor(Math.random() * 400) + 5;
    const dislikes = Math.floor(Math.random() * 30);
    const authenticity = Math.floor(Math.random() * 35) + 65;
    return {
      id,
      name,
      description: `This is a sample product description for ${name}. It showcases the product features and benefits.`,
      price,
      images: [`https://picsum.photos/seed/${encodeURIComponent(name)}/800/600`],
      owner: {
        name: { name: ["Nino", "Giorgi", "Ana", "Luka"][index % 4], surname: "Tester" },
        profilepic: "",
        identifier: `author-${(index % 3) + 1}`,
      },
      category,
      hash: `hash-${id}`,
      best_selling: Math.random() > 0.7,
      rating,
      reviews: Math.floor(Math.random() * 500) + 10,
      createdAt: new Date(Date.now() - index * 1000 * 60 * 60 * 24),
      likes,
      dislikes,
      authenticity,
    } as Product;
  });
  // Text-only posts (no media)
  const textOnly: Product[] = MOCK_TEXT_POST_BODIES.map((body, index) => ({
    id: `text-${index + 1}`,
    name: `ტექსტური პოსტი ${index + 1}`,
    description: body,
    price: Math.floor(Math.random() * 500) + 50,
    images: [],
    owner: {
      name: { name: ["ნინო", "გიორგი", "ანა"][index % 3], surname: "ტესტერი" },
      profilepic: "",
      identifier: `author-text-${index + 1}`,
    },
    category: categories[index % categories.length],
    hash: `hash-text-${index + 1}`,
    best_selling: index === 1,
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 100),
    createdAt: new Date(Date.now() - (count + index) * 1000 * 60 * 60 * 24),
    likes: Math.floor(Math.random() * 200) + 10,
    dislikes: Math.floor(Math.random() * 15),
    authenticity: Math.floor(Math.random() * 30) + 70,
  }));
  return [...withMedia, ...textOnly];
};

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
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
  createdAt: Date;
  likes?: number;
  dislikes?: number;
  authenticity?: number; // 0–100%
}

function formatTimeAgo(date: Date): string {
  const sec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (sec < 60) return "ახლახან";
  if (sec < 3600) return `${Math.floor(sec / 60)} წუთის წინ`;
  if (sec < 86400) return `${Math.floor(sec / 3600)} საათის წინ`;
  if (sec < 604800) return `${Math.floor(sec / 86400)} დღის წინ`;
  return date.toLocaleDateString("ka-GE");
}

interface FeedPageProps {
  products?: Product[];
}

export default function FeedPage({ products: propProducts }: FeedPageProps) {
  const [products, setProducts] = useState<Product[]>(propProducts || []);
  const [loading, setLoading] = useState(!propProducts);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [imageMap, setImageMap] = useState<{ [id: string]: string }>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // If products are passed via props, don't fetch from API
    if (propProducts) {
      setProducts(propProducts);
      setLoading(false);
      return;
    }

    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        let productsArray: Product[] = [];
        if (Array.isArray(data)) {
          productsArray = data;
        } else if (typeof data === "object" && data !== null) {
          productsArray = Object.values(data).flat() as any[];
        }

        // If API returns nothing, fall back to generated mock products
        if (!productsArray || productsArray.length === 0) {
          productsArray = generateMockProducts(8);
        }

        setProducts(productsArray);
      } catch (err) {
        console.log("err", err);
        // fallback to mock data on error
        setProducts(generateMockProducts(8));
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [propProducts]);

  useEffect(() => {
    if (products.length === 0) return;
    const fetchImages = async () => {
      const newImageMap: { [id: string]: string } = {};
      await Promise.all(
        products.map(async (product) => {
          try {
            const res = await fetch(`http://localhost:3000/image/${product.owner.identifier}`);
            if (res.ok) {
              const blob = await res.blob();
              newImageMap[product.id] = URL.createObjectURL(blob);
            }
          } catch (e) {}
        })
      );
      setImageMap(newImageMap);
    };
    fetchImages();
  }, [products]);

  // Filter products based on search query
  // Remember this code: it allows users to search for products by name, description, or category, and updates the displayed products in real-time as they type.
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const query = searchQuery.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Navbar />

      <div className="flex">
        <main className="flex-1">
          {/* Hero Section with Search */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 py-8 md:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
                  For You
                </h1>
                <p className="text-lg text-red-50">
                  აღმოაჩინე მეტი პროდუქტი
                </p>
              </div>

              {/* Enhanced Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="relative max-w-3xl mx-auto"
              >
                <div className="relative flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-transparent focus-within:border-red-400 transition-all duration-300">
                  <div className="absolute left-4 text-gray-400 pointer-events-none">
                    <Search className="w-5 h-5" />
                  </div>

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ძიება პროდუქტების, კატეგორიების ან აღწერის მიხედვით..."
                    className="w-full pl-12 pr-12 py-4 text-base md:text-lg text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
                  />

                  {searchQuery && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-20 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label="Clear search"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}

                  <button
                    type="submit"
                    className="absolute right-0 h-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 md:px-8 py-4 font-semibold transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
                  >
                    <Search className="w-5 h-5" />
                    <span className="hidden sm:inline">ძიება</span>
                  </button>
                </div>

                {searchQuery && (
                  <div className="mt-4 text-center">
                    <p className="text-white/90 text-sm">
                      {filteredProducts.length === 0
                        ? "პოსტები არ მოიძებნა"
                        : `ნაპოვნია ${filteredProducts.length} პოსტი`}
                    </p>
                  </div>
                )}
              </form>

              {/* Filter Toggle */}
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all duration-200 backdrop-blur-sm"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span className="text-sm font-medium">ფილტრები</span>
                </button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Filter className="w-5 h-5 text-red-600" />
                    ფილტრები
                  </h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-gray-500">
                  ფილტრების ფუნქციონალი მალე დაემატება
                </p>
              </div>
            </div>
          )}

          {/* Products as List */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            {filteredProducts.length === 0 && !loading && (
              <div className="text-center py-16">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-lg text-gray-600 mb-2">
                  {searchQuery ? "პოსტები არ მოიძებნა" : "პოსტები არ არის"}
                </p>
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="text-red-600 hover:text-red-700 font-medium"
                  >
                    გასუფთავება
                  </button>
                )}
              </div>
            )}

            {filteredProducts.map((product) => {
              const likes = product.likes ?? 0;
              const dislikes = product.dislikes ?? 0;
              const authenticity = product.authenticity ?? 0;
              const authorName = [product.owner.name.name, product.owner.name.surname].filter(Boolean).join(" ") || "Anonymous";
              const hasMedia = product.images && product.images.length > 0;
              return (
                <article
                  key={product.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex"
                >
                  {/* Vote column (Reddit-style) */}
                  <div className="flex flex-col items-center py-3 px-2 bg-gray-50/80 border-r border-gray-100 min-w-[52px]">
                    <button type="button" className="p-1 rounded hover:bg-gray-200 text-gray-500 hover:text-red-500 transition-colors" aria-label="Like">
                      <ThumbsUp className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-semibold text-gray-700 py-0.5 tabular-nums">
                      {likes - dislikes}
                    </span>
                    <button type="button" className="p-1 rounded hover:bg-gray-200 text-gray-500 hover:text-blue-600 transition-colors" aria-label="Dislike">
                      <ThumbsDown className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 flex flex-col min-w-0">
                    {/* Post header: author, time, flair */}
                    <div className="px-4 pt-4 pb-1 flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-medium text-gray-900">{authorName}</span>
                      <span className="text-gray-400">·</span>
                      <span className="text-gray-500">{formatTimeAgo(product.createdAt)}</span>
                      <span className="text-gray-400">·</span>
                      <span className="text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded">
                        r/{product.category}
                      </span>
                      {product.best_selling && (
                        <span className="text-green-700 bg-green-100 px-2 py-0.5 rounded text-xs font-medium">
                          Best Selling
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="px-4 pt-1 pb-2 text-xl font-semibold text-gray-900 leading-tight">
                      {product.name}
                    </h2>

                    {/* Image only when post has media */}
                    {hasMedia && (
                      <Link href={`/products/${product.id}`} className="block w-full focus:outline-none">
                        <div className="w-full h-56 sm:h-72 bg-gray-100">
                          <img
                            src={
                              imageMap[product.id] ||
                              product.images?.[0] ||
                              `https://picsum.photos/400/300?random=${product.id}`
                            }
                            alt={product.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    )}

                    {/* Body: for media posts short excerpt, for text-only posts show more but clamp long text */}
                    <div className="px-4 py-3">
                      <p
                        className={`text-gray-600 text-sm ${hasMedia ? "line-clamp-2" : "line-clamp-8"}`}
                        title={!hasMedia ? product.description : undefined}
                      >
                        {product.description}
                      </p>
                    </div>

                    {/* Action bar: likes, dislikes, authenticity, view post, price */}
                    <div className="px-4 pb-4 pt-1 flex flex-wrap items-center gap-4 text-sm text-gray-500 border-t border-gray-100 mt-auto">
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="w-4 h-4 text-gray-400" />
                        <span className="tabular-nums">{likes}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <ThumbsDown className="w-4 h-4 text-gray-400" />
                        <span className="tabular-nums">{dislikes}</span>
                      </span>
                      {authenticity > 0 && (
                        <span className="flex items-center gap-1 text-emerald-600 font-medium" title="Authenticity">
                          <ShieldCheck className="w-4 h-4" />
                          <span>{authenticity}%</span>
                        </span>
                      )}
                      <Link
                        href={`/products/${product.id}`}
                        className="flex items-center gap-1 text-blue-600 hover:underline font-medium ml-auto"
                      >
                        <MessageCircle className="w-4 h-4" />
                        ნახე პოსტი
                      </Link>
                      <span className="text-green-600 font-semibold tabular-nums">
                        {product.price}₾
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            {loading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">
                  იტვირთება მეტი პოსტი...
                </span>
              </div>
            )}

            {!hasMore && products.length > 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600">
                  პოსტების ნახვის ლიმიტი ამოიწურა
                </p>
              </div>
            )}
          </div>
        </main>

        <Sidebar />
      </div>
      <Footer />
    </div>
  );
}