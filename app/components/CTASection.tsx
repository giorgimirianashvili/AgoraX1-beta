"use client";
import { useEffect, useState, useRef } from "react";

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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

  return (
    <div ref={sectionRef} className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className={`text-4xl font-bold text-red-500 mb-6 transition-all duration-1000 delay-200 ${
          isVisible 
            ? 'opacity-100 translate-y-0 scale-100' 
            : 'opacity-0 translate-y-10 scale-95'
        }`}>
          მზად ხართ შემოგვიერთდეთ?
        </h2>
        <p className={`text-xl text-black mb-8 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-10'
        }`}>
          შემოუერთდით AgoraX-ს ახლავე
        </p>
        <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-400 ${
          isVisible 
            ? 'opacity-100 translate-y-0 scale-100' 
            : 'opacity-0 translate-y-10 scale-95'
        }`}>
          <button className={`bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 ${
            isVisible ? 'animate-popup' : ''
          }`}>
            რეგისტრაცია
          </button>
          <button className={`border-2 border-red-500 text-red-500 hover:bg-white hover:text-red-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 ${
            isVisible ? 'animate-popup' : ''
          }`} style={{ animationDelay: '0.1s' }}>
            შესვლა
          </button>
        </div>
      </div>
    </div>
  );
}
