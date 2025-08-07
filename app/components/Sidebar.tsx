"use client";

import { useState, useEffect } from "react";
import { ArrowRightSquare } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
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
      className={`bg-white shadow-lg border-l border-gray-200 transition-all duration-300 z-30
        ${isMobile
          ? `fixed bottom-0 left-0 w-full ${isCollapsed ? "h-16" : "h-[80%]"} rounded-t-xl`
          : `relative h-screen ${isCollapsed ? "w-16" : "w-80"}`
        }
      `}
    >
      <div className="p-4 h-full overflow-y-auto">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-full flex justify-center items-center p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors ${!isMobile ? "mb-4" : ""}`}
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMobile ? "M5 15l7-7 7 7" : "M13 5l7 7-7 7M5 5l7 7-7 7"}
            />
          </svg>
        </button>

        {!isCollapsed && (
          <>
            {/* Quick Stats */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                ფილტრები
              </h3>
              <div className="space-y-3">
                <div className="bg-blue-50 p-3 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ქართული ოცნება</span>
                  </div>
                </div>
                <div className="bg-red-50 p-3 rounded-lg cursor-pointer hover:bg-red-100 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ნაციონალური მოძრაობა</span>
                  </div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 ">სხვა აღჭურვილობები</span>
                    <span className="text-lg font-bold text-purple-600">892</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                პარტიების:
              </h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">მემარჯვენე</p>
                    <p className="text-xs text-gray-500">ყველაზე პოპულარული</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">მემარცხენე</p>
                    <p className="text-xs text-gray-500">შემდეგი ყველაზე პოპულარული</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">ნეიტრალური</p>
                    <p className="text-xs text-gray-500">10 minutes ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                დეტაულრი ძებნა
              </h3>
              <div className="space-y-2">
                <button
                  onClick={handleRedirect}
                  className="w-full text-left p-3 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span className="text-sm font-medium">დაწყება</span>
                  </div>
                </button>
                <button
                  onClick={handleRedirect1}
                  className="w-full text-left p-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span className="text-sm font-medium">შენახული ფილტრები</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm font-medium">Settings</span>
                  </div>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}