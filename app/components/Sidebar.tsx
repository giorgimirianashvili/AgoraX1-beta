"use client";

import { useState, useEffect } from "react";
import { 
  ArrowRightSquare, 
  Filter, 
  Bookmark, 
  Settings, 
  ChevronLeft, 
  ChevronUp,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  X
} from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handleRedirect() {
    window.location.href = "/filters";
  }

  function handleRedirect1() {
    window.location.href = "/filters/saved";
  }

  return (
    <div
      className={`bg-white shadow-xl border-l border-gray-200 transition-all duration-300 z-30 ${
        isMobile
          ? `fixed bottom-0 left-0 w-full ${isCollapsed ? "h-16" : "h-[85vh]"} rounded-t-2xl backdrop-blur-sm bg-white/95`
          : `relative h-screen ${isCollapsed ? "w-16" : "w-80"}`
      } ${
        mounted 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="p-4 h-full overflow-y-auto flex flex-col">
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-full flex justify-center items-center p-3 rounded-xl bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 transition-all duration-200 group ${
            !isMobile ? "mb-4" : ""
          } ${!isCollapsed && isMobile ? "mb-4" : ""}`}
        >
          {isMobile ? (
            <ChevronUp
              className={`w-5 h-5 text-red-600 transition-transform duration-300 ${
                isCollapsed ? "" : "rotate-180"
              }`}
            />
          ) : (
            <ChevronLeft
              className={`w-5 h-5 text-red-600 transition-transform duration-300 ${
                isCollapsed ? "" : "rotate-180"
              }`}
            />
          )}
          {!isCollapsed && (
            <span className="ml-2 text-sm font-medium text-red-700">
              {isMobile ? "დახურვა" : "დამალვა"}
            </span>
          )}
        </button>

        {!isCollapsed && (
          <div className="space-y-6 animate-fade-in-up">
            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Filter className="w-4 h-4 text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">ფილტრები</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg cursor-pointer hover:from-blue-100 hover:to-blue-200 transition-all duration-200 border border-blue-200 hover:shadow-md transform hover:scale-[1.02]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700">ქართული ოცნება</span>
                    </div>
                    <span className="text-xs font-semibold text-blue-700 bg-blue-200 px-2 py-1 rounded-full">78%</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg cursor-pointer hover:from-red-100 hover:to-red-200 transition-all duration-200 border border-red-200 hover:shadow-md transform hover:scale-[1.02]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-medium text-gray-700">ნაციონალური მოძრაობა</span>
                    </div>
                    <span className="text-xs font-semibold text-red-700 bg-red-200 px-2 py-1 rounded-full">62%</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg cursor-pointer hover:from-purple-100 hover:to-purple-200 transition-all duration-200 border border-purple-200 hover:shadow-md transform hover:scale-[1.02]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700">სხვა აღჭურვილობები</span>
                    </div>
                    <span className="text-lg font-bold text-purple-600">892</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Party Categories */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">პარტიების:</h3>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 transition-all duration-200 cursor-pointer group">
                  <div className="w-3 h-3 bg-red-500 rounded-full shadow-lg shadow-red-200 group-hover:scale-125 transition-transform"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">მემარჯვენე</p>
                    <p className="text-xs text-gray-500">ყველაზე პოპულარული</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-all duration-200 cursor-pointer group">
                  <div className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-200 group-hover:scale-125 transition-transform"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">მემარცხენე</p>
                    <p className="text-xs text-gray-500">შემდეგი ყველაზე პოპულარული</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-yellow-50 transition-all duration-200 cursor-pointer group">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-lg shadow-yellow-200 group-hover:scale-125 transition-transform"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">ნეიტრალური</p>
                    <p className="text-xs text-gray-500">10 წუთის წინ</p>
                  </div>
                  <Minus className="w-4 h-4 text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">დეტალური ძებნა</h3>
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleRedirect}
                  className="w-full text-left p-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
                      <Filter className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold block">დაწყება</span>
                      <span className="text-xs text-red-100">ძიების ფილტრები</span>
                    </div>
                    <ArrowRightSquare className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
                <button
                  onClick={handleRedirect1}
                  className="w-full text-left p-4 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all duration-200 border border-gray-200 hover:shadow-md transform hover:scale-[1.02] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-200 rounded-lg group-hover:bg-gray-300 transition-colors">
                      <Bookmark className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold block">შენახული ფილტრები</span>
                      <span className="text-xs text-gray-500">ძიების ისტორია</span>
                    </div>
                  </div>
                </button>
                <button className="w-full text-left p-4 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all duration-200 border border-gray-200 hover:shadow-md transform hover:scale-[1.02] group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-200 rounded-lg group-hover:bg-gray-300 transition-colors">
                      <Settings className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold block">პარამეტრები</span>
                      <span className="text-xs text-gray-500">კონფიგურაცია</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
