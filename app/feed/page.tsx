"use client";

import { useState, useEffect, useMemo } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Link from "next/link";
import Footer from "../components/Footer";
import { Search, X, Filter, SlidersHorizontal } from "lucide-react";

// Mock product data shaped to match the Product interface
const generateMockProducts = (count: number) => {
  const categories = ["ველოსიპედი", "ლაშქრობა", "კვადროციკლი", "თხილამურები"];
  return Array.from({ length: count }, (_, index) => {
    const id = `${index + 1}`;
    const name = `Product ${index + 1}`;
    const category = categories[index % categories.length];
    const price = Math.floor(Math.random() * 1000) + 100;
    const rating = (Math.random() * 2 + 3).toFixed(1);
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
    } as Product;
  });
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

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col overflow-hidden"
              >
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                      {product.category}
                    </span>
                    {product.best_selling && (
                      <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded-full">
                        Best Selling
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-base mb-4 line-clamp-3">
                    {product.description}
                  </p>

                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(parseFloat(product.rating))
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-bold text-green-600">
                      {product.price}₾
                    </span>
                    <Link
                      href={`/products/${product.id}`}
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      ნახე დეტალურად →
                    </Link>
                  </div>
                </div>

                {/* Image placed at the bottom to mimic a Reddit-style post */}
                <div className="w-full h-64 bg-gray-200 flex-shrink-0">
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
              </div>
            ))}

            {loading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">
                  იტვირთება მეტი პროდუქტი...
                </span>
              </div>
            )}

            {!hasMore && products.length > 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600">
                  პროდუქტების ნახვის ლიმიტი ამოიწურა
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