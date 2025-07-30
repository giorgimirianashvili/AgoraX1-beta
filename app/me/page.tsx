"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Star,
  ThumbsUp,
  ThumbsDown,
  Package,
  Upload,
  LogOut,
  Inbox,
  Plus,
  Settings,
} from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

interface Seller {
  id: string;
  name: {
    name: string;
    surname: string;
  };
  profilepic: string;
  phone: string;
  totalSells: number;
  totalUploads: number;
  description: string;
  totalLikes: number;
  totalDislikes: number;
  totalProducts: number;
  verified?: boolean;
}

export default function SellerProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState("");

  const verified = false;

  async function handleSignOut() {
    const _ = await fetch("/api/cookies/token-del");
    window.location.href = "/";
  }

  useEffect(() => {
    const loadSeller = async () => {
      const resolvedParams = await params;

      const getcookie = await fetch("/api/cookies/token-get");
      const getcookiejson = await getcookie.json();
      console.log(getcookiejson);

      // const identifier0 = await fetch("/api/cookies/token-set", {
      //   method: "POST",
      //   headers: {
      //     "access-token": getcookiejson.consent as string
      //   }
      // });
      // const identifier0json = await identifier0.json();

      // console.log('identifier', identifier0json);

      const user0 = await fetch("http://localhost:3000/user", {
        method: "POST",
        headers: {
          "access-token": getcookiejson.consent as string,
        },
      });

      const user1 = await user0.json();

      // Mock data - replace with actual API call
      const response = await fetch(
        `http://localhost:3000/auth/${user1.identifier}`,
      );
      const data = await response.json();
      console.log("data", data);

      // if(data.status === "not ok"){
      //   window.location.href = "/login"
      //   return;
      // }
      setSeller(data);
      setLoading(false);

      const imageresponse = await fetch(
        `http://localhost:3000/image/${user1.identifier}`,
        {},
      );

      console.log("image0", imageresponse);

      const image0 = await imageresponse.blob();

      console.log("image1", image0);
      setImage(URL.createObjectURL(image0));

      if (image === undefined) {
        return;
      }

      console.log(image);
      // const mockSeller: Seller = {
      //   id: resolvedParams.id,
      //   name: {
      //     name: "გიორგი",
      //     surname: "მირიანაშვილი",
      //   },
      //   profilepic: "https://picsum.photos/200/200",
      //   phone: "+995 599 123 456",
      //   totalSells: 45,
      //   totalUploads: 23,
      //   totalLikes: 156,
      //   totalDislikes: 3,
      //   totalProducts: 18,
      // };

      // Simulate API call
      // setTimeout(() => {
      //   setSeller(mockSeller);
      //   setLoading(false);
      // }, 500);

      // setSeller(mockSeller);
      // setLoading(false);
    };

    loadSeller();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Seller not found
          </h2>
          <p className="text-gray-600">
            The seller you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  console.log(seller.profilepic);

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Container */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              {/* Left Side - Seller Info */}
              <div className="lg:w-1/3 bg-gradient-to-br from-blue-50 to-indigo-100 p-6 lg:p-8">
                {/* Profile Section */}
                <div className="text-center lg:text-left mb-8">
                  <div className="relative inline-block mb-4">
                    <img
                      src={image}
                      alt={`${seller.name.name} ${seller.name.surname}`}
                      width={120}
                      height={120}
                      className="rounded-full border-4 border-white shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-2 border-white"></div>
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-1">
                    {seller.name.name} {seller.name.surname}
                  </h1>
                  {verified ? (
                    <p className="text-gray-600 text-sm flex items-center justify-center lg:justify-start gap-1">
                      Verified Seller
                      <span className="inline-flex items-center justify-center w-4 h-4 bg-green-500 rounded-full">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 16 16"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 8l3 3 5-5"
                          />
                        </svg>
                      </span>
                    </p>
                  ) : (
                    <p className="text-red-600 text-sm flex items-center justify-center lg:justify-start gap-1">
                      <a href="/email-verification">Unverified Seller</a>
                      <span className="inline-flex items-center justify-center w-4 h-4 bg-red-500 rounded-full">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 16 16"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 4l8 8M12 4l-8 8"
                          />
                        </svg>
                      </span>
                    </p>
                  )}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="flex items-center justify-center mb-2">
                      <Package className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-800">
                      {seller.totalSells}
                    </div>
                    <div className="text-xs text-gray-600">Total Sells</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="flex items-center justify-center mb-2">
                      <Upload className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-800">
                      {seller.totalUploads}
                    </div>
                    <div className="text-xs text-gray-600">Total Uploads</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="flex items-center justify-center mb-2">
                      <ThumbsUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-800">
                      {seller.totalLikes}
                    </div>
                    <div className="text-xs text-gray-600">Likes</div>
                  </div>

                  <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <div className="flex items-center justify-center mb-2">
                      <ThumbsDown className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-800">
                      {seller.totalDislikes}
                    </div>
                    <div className="text-xs text-gray-600">Dislikes</div>
                  </div>
                </div>

                {/* Rating */}
                <div className="bg-white rounded-lg p-4 mb-8 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      Rating
                    </span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm font-bold">4.8</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{ width: "96%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on {seller.totalSells} transactions
                  </p>
                </div>

                {/* Contact Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Contact Information
                  </h3>

                  {/* Phone */}
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="font-medium text-gray-800">
                          {seller.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Message Button */}
                  <Link
                    href={`/messages/${seller.id}`}
                    className="block w-full bg-white text-black font-medium py-3 px-4 rounded-lg flex items-center justify-center space-x-2"
                  >
                    <Settings className="w-5 h-5" />
                    <span>Settings</span>
                  </Link>

                  {/* Call Button */}
                  <a
                    onClick={handleSignOut}
                    className="block w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Log Out</span>
                  </a>
                </div>
              </div>

              {/* Right Side - Content Area */}
              <div className="lg:w-2/3 p-6 lg:p-8">
                {/* Total Products Summary */}
                <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        Total Products
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Currently available for purchase
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-blue-600">
                        {seller.totalProducts}
                      </div>
                      <div className="text-sm text-gray-500">
                        Active Listings
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    About Me
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {seller.description}
                  </p>
                </div>

                {/* Recent Activity */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          New product uploaded
                        </p>
                        <p className="text-xs text-gray-500">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Completed sale
                        </p>
                        <p className="text-xs text-gray-500">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Received positive review
                        </p>
                        <p className="text-xs text-gray-500">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Upload product:
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="/products/upload"
                      className="flex items-center space-x-3 p-3 bg-green-100 rounded-lg hover:bg-green-200 transition-colors duration-200 cursor-pointer"
                    >
                      {/* <div className="w-2 h-2 bg-green-500 rounded-full"></div> */}
                      <Plus className="text-green-500"></Plus>
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Upload new product
                        </p>
                        <p className="text-xs text-gray-500">Click here</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Seller's Products */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    Seller's Products
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          No products available
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Check back later for new listings
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
