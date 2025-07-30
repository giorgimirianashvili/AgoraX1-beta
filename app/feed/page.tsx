"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Link from "next/link";
import Footer from "../components/Footer";

// Mock product data - replace with actual API call
const generateMockProducts = (count: number) => {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `Product ${index + 1}`,
    description: `This is a sample product description for product ${index + 1}. It showcases the product features and benefits.`,
    price: Math.floor(Math.random() * 1000) + 100,
    image: `https://picsum.photos/400/300?random=${index + 1}`,
    category: ["ველოსიპედი", "ლაშქრობა", "კვადროციკლი", "თხილამურები"][
      Math.floor(Math.random() * 4)
    ],
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 500) + 10,
    best_selling: [true, false][Math.floor(Math.random() * 2)],
  }));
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

export default function FeedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  // Map product id to image url
  const [imageMap, setImageMap] = useState<{ [id: string]: string }>({});

  // Load initial products
  useEffect(() => {
    async function fetchfuckassproducts() {
      fetch("/api/products")
        .then((res) => res.json())
        .then((data) => {
          let productsArray = [];
          if (Array.isArray(data)) {
            console.log(data);
            productsArray = data;
          } else if (Array.isArray(data)) {
            console.log(data);
            productsArray = data;
          } else if (typeof data === "object" && data !== null) {
            console.log(data);
            // fallback: flatten all values if they're arrays
            productsArray = Object.values(data).flat();
          }
          setProducts(data);
          setLoading(false);
          // setProducts([]);
        })
        .catch((err) => {
          console.log("err", err);
        });
    }

    fetchfuckassproducts();
    // console.log('fuckass', products[0]);
  }, []);

  useEffect(() => {
    if (products.length === 0) return;
    // Load images for each product and map by product id
    const fetchImages = async () => {
      const newImageMap: { [id: string]: string } = {};
      await Promise.all(
        products.map(async (product) => {
          try {
            // Use product.owner.identifier for image endpoint
            const res = await fetch(`http://localhost:3000/image/${product.owner.identifier}`);
            if (res.ok) {
              const blob = await res.blob();
              newImageMap[product.id] = URL.createObjectURL(blob);
            }
          } catch (e) {
            // fallback: do nothing
          }
        })
      );
      setImageMap(newImageMap);
    };
    fetchImages();
  }, [products]);

  // console.log("images", imageMap);
  // console.log('hash', products[0].hash)

  // const loadProducts = async () => {
  //   if (loading || !hasMore) return;

  //   setLoading(true);

  //   // Simulate API call delay
  //   await new Promise(resolve => setTimeout(resolve, 1000));

  //   const newProducts = generateMockProducts(12);

  //   if (page >= 5) { // Limit to 5 pages for demo
  //     setHasMore(false);
  //   }

  //   setProducts(prev => [...prev, ...newProducts]);
  //   setPage(prev => prev + 1);
  //   setLoading(false);
  // };

  // // Infinite scroll handler
  // useEffect(() => {
  //   const handleScroll = () => {
  //     if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000) {
  //       loadProducts();
  //     }
  //   };

  //   window.addEventListener('scroll', handleScroll);
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, [loading, hasMore]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1">
          {/* Feed Header */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                For You
                <span className="text-blue-600 block">პროდუქტები</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                აღმოაჩინე მეტი პროდუქტი.
              </p>
            </div>
            <form
              className="flex justify-center mb-8 gap-2 p-2 max-w-4xl mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const input = form.elements.namedItem(
                  "search",
                ) as HTMLInputElement;
                console.log("Search:", input.value);
              }}
            >
              <input
                type="text"
                name="search"
                placeholder="პროდუქტის ძიება..."
                className="w-full max-w-md px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-0 focus:border-gray-300 text-lg backdrop-blur-md bg-white/50 text-black shadow-lg"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-r-lg text-lg font-semibold transition-colors shadow"
              >
                ძიება
              </button>
            </form>
          </div>

          {/* Products Grid */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
                >
                  {/* Product Image */}
                  <div className="relative h-48 bg-gray-200">
                    <img
                      src={imageMap[product.id] || product.images?.[0] || `https://picsum.photos/400/300?random=${product.id}`}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {product.category}
                    </div>
                    {product.best_selling && (
                      <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Best Selling
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center mb-3">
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
                      <span className="text-sm text-gray-600 ml-2">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between mt-auto pt-4">
                      <span className="text-2xl font-bold text-green-600">
                        {product.price}₾
                      </span>
                      <Link
                        href={`/products/${product.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">
                  იტვირთება მეტი პროდუქტი...
                </span>
              </div>
            )}

            {/* End of Results */}
            {!hasMore && products.length > 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600">
                  პროდუქტების ნახვის ლიმიტი ამოიწურა
                </p>
              </div>
            )}
          </div>
        </main>

        {/* Sidebar */}
        <Sidebar />
      </div>
      <Footer />
    </div>
  );
}
