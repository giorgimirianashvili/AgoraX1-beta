"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  createdAt: string;
}

// Add mock product list type
interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  createdAt: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mock stats (replace with real data when available)
  const mockStats = {
    uploaded: 12,
    sold: 7,
    bought: 5,
  };

  // Mock uploaded products (replace with real data when available)
  const mockProducts: Product[] = [
    {
      id: "1",
      name: "Mountain Bike",
      image: "https://picsum.photos/200/150?random=1",
      price: 1200,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Hiking Backpack",
      image: "https://picsum.photos/200/150?random=2",
      price: 350,
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      name: "Ski Set",
      image: "https://picsum.photos/200/150?random=3",
      price: 800,
      createdAt: new Date().toISOString(),
    },
  ];

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
          setUser(null);
        } else {
          setUser(data);
        }
      })
      .catch(() => setError("Network error"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8 flex flex-col items-center gap-8">
          {loading ? (
            <div className="w-full text-center text-grey-500">Loading...</div>
          ) : error ? (
            <div className="w-full text-center text-red-500">{error}</div>
          ) : user ? (
            <>
              <div className="flex flex-col items-center gap-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-32 h-32 rounded-full border object-cover"
                />
                <h1 className="text-3xl font-bold text-gray-900">
                  {user.name}
                </h1>
                <div className="text-lg text-gray-700">{user.email}</div>
                <div className="text-sm text-gray-400">
                  Registered: {new Date(user.createdAt).toLocaleString()}
                </div>
              </div>
              {/* Stats Row */}
              <div className="flex flex-row justify-center gap-8 w-full mt-4">
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {mockStats.uploaded}
                  </span>
                  <span className="text-sm text-gray-500">Uploaded</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold text-green-600">
                    {mockStats.sold}
                  </span>
                  <span className="text-sm text-gray-500">Sold</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-bold text-purple-600">
                    {mockStats.bought}
                  </span>
                  <span className="text-sm text-gray-500">Bought</span>
                </div>
              </div>
              {/* Account Settings Button */}
              <button className="mt-6 w-full md:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg shadow transition">
                Account Settings
              </button>
              {/* Uploaded Products List */}
              <div className="w-full mt-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Uploaded Products
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mockProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-gray-50 rounded-lg shadow p-4 flex flex-col items-center"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                      <div className="font-semibold text-gray-900 text-lg mb-1">
                        {product.name}
                      </div>
                      <div className="text-green-600 font-bold text-md mb-1">
                        {product.price}₾
                      </div>
                      <div className="text-xs text-gray-400">
                        Uploaded:{" "}
                        {new Date(product.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
