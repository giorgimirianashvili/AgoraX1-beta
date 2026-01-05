"use client";
import { ArrowBigRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if element is already visible on mount
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
      if (isInViewport) {
        setIsVisible(true);
        return;
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  function goToFeed(){
    window.location.href = "/feed";
  }
  return (
    <div 
      ref={sectionRef}
      className={`py-16 md:py-24 px-6 md:px-8 transition-all duration-1000 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16">
          {/* Logo */}
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-2">
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 md:mb-8 lg:mb-10 leading-tight transition-all duration-1000 delay-200 ${
              isVisible 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-8 scale-95'
            }`}>
              AgoraX
              <span className="text-red-600 block mt-3 md:mt-4">თავისუფალი სიტყვა</span>
            </h1>
            <p className={`text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 md:mb-10 lg:mb-12 max-w-3xl mx-auto lg:mx-0 px-2 md:px-0 leading-relaxed transition-all duration-1000 delay-300 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}>
              თავისუფალი სიტყვის პლატფორმა. პლატფორმა რომელიც განკუთვნილია პოლიტიკური დისკუსიებისათვის და ცივილური საუბრებისათვის.
            </p>
            {/* Search Bar */}
            {/* <form
              className="flex flex-col sm:flex-row justify-center lg:justify-start mb-8 md:mb-10 lg:mb-12 gap-3 p-2 max-w-md sm:max-w-lg mx-auto lg:mx-0"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const input = form.elements.namedItem("search") as HTMLInputElement;
                console.log("Search:", input.value);
              }}
            >
              <input
                type="text"
                name="search"
                placeholder="პროდუქტის ძიება..."
                className="w-full px-5 sm:px-5 py-4 sm:py-4 rounded-lg sm:rounded-l-lg sm:rounded-r-none border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-base md:text-lg bg-white text-black shadow-md hover:shadow-lg transition-shadow"
              />
            </form> */}
              <button
                type="submit"
                onClick={goToFeed}
                className={`bg-red-600 hover:bg-red-700 text-white px-8 sm:px-8 py-4 sm:py-4 rounded-lg text-base sm:text-base md:text-lg font-semibold transition-all duration-500 delay-0.5 hover:scale-105 active:scale-95 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 scale-100 animate-popup' 
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
              >
                For You გვერდზე გადასვლა
              </button>
            {/* <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 md:gap-6 justify-center lg:justify-start px-2 sm:px-4 md:px-0">
              <Link
                href="/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 sm:px-8 md:px-10 py-4 sm:py-4 md:py-5 rounded-lg text-base sm:text-base md:text-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              >
                ყიდი?
              </Link>
              <Link
                href="/feed"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 sm:px-8 md:px-10 py-4 sm:py-4 md:py-5 rounded-lg text-base sm:text-base md:text-lg font-semibold transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                ყიდულობ?
              </Link>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
