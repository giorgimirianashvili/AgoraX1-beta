"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Smartphone, Clock, Bell, Star, Download } from "lucide-react";
import { useEffect, useState } from "react";

export default function MobileAppPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Main Icon/Animation */}
          <div className={`mb-8 sm:mb-12 transition-all duration-1000 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-red-500 to-red-600 p-6 sm:p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <Smartphone className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 transition-all duration-1000 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            მობაილ აპპი
            <span className="block text-red-600 mt-2">Coming Soon</span>
          </h1>

          {/* Subtitle */}
          <p className={`text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-2xl mx-auto mb-8 sm:mb-12 px-4 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            ჩვვენ ვმუშაობთ რათა AgoraX მით მეტი ხალხისთვუს გავხადოთ ხელმისაწვდომი შედარებით მარტივად
          </p>

          {/* Features Grid */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 w-full max-w-5xl transition-all duration-1000 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-red-200">
              <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Download className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">მარტივად ჩამოსატვირში</h3>
              <p className="text-sm text-gray-600">ხელმისაწვდომი იქნება IOS-ზე და Android-ზე</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-red-200">
              <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Bell className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">მესიჯები</h3>
              <p className="text-sm text-gray-600">იყავით ყოვლელთვის ინფორმირებული</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-red-200">
              <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">უკეთესი გამოცდილება</h3>
              <p className="text-sm text-gray-600">აპპი შედარებით ოპრიმიზებულია მობილურზე ვიდრე ვებსაიტი მობილურზე</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-red-200">
              <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">მალე</h3>
              <p className="text-sm text-gray-600">ჩვენ ამაზე ვმუშაობთ</p>
            </div>
          </div>

          {/* Notification Banner */}
          <div className={`bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl p-6 sm:p-8 max-w-2xl w-full mb-8 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="bg-white rounded-full p-3 shadow-md">
                <Bell className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
                  მიიღე მესიჯი
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  იყავი პრიველი ვინც გაიგებს რომ გამოვიდა აპპი
                </p>
              </div>
            </div>
          </div>

          {/* Countdown or Status Message */}
          <div className={`text-center transition-all duration-1000 delay-600 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md border border-gray-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm sm:text-base text-gray-700 font-medium">
                დეველოპმენტი მიმდინარეობს
              </span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
