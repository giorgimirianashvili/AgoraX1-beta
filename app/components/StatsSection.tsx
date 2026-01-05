"use client";
import { useEffect, useState, useRef } from "react";

export default function StatsSection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    
    itemRefs.current.forEach((ref, index) => {
      if (!ref) return;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const stats = [
    {
      icon: (
        <svg
          className="w-12 h-12 mx-auto mb-4"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      ),
      label: "ფილტრები",
      description:
        "თქვენ შეგიძლიათ დაასეივოთ ყველაზე ხშირად გამოყენებული ფილტრები და გაფილტროთ ინფორმაცია.",
    },
    {
      icon: (
        <svg
          className="w-12 h-12 mx-auto mb-4"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />
        </svg>
      ),
      label: "AI-თ გაძლიერებული",
      description:
        "პროდუქტის ნახვის დროს თქვენ AI შემოგთავაზებთ მიახლოვებულ პროდუქტებს",
    },
    {
      icon: (
        <svg
          className="w-12 h-12 mx-auto mb-4"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      ),
      label: "მოდიფიკაციები",
      description:
        "თქვენ შეგიძლიათ ფილტრების გამოყენებით ძალიან დეტალურად მონახოთ პროდუქტი",
    },
    {
      icon: (
        <svg
          className="w-12 h-12 mx-auto mb-4"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
        </svg>
      ),
      label: "ვერიფიკაცია",
      description:
        "ყველა პროფილი მნიშვნელობა არ აქვს თუ ის ყიდის თუ ყიდულობს, გადიც ვერიფიციკაციას",
    },
  ];

  return (
    <div ref={sectionRef} className="bg-gradient-to-r from-red-500 to-red-600 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            სპეციალურად სპორტული პლატფორმა ყიდვა-გაყიდვისთვის
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            ოპტიმიზებულია სპორტული აქსესიარების ყიდვა-გაყიდვისათვის
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              ref={(el) => { itemRefs.current[index] = el; }}
              className={`text-center transition-all duration-500 ${
                visibleItems.has(index)
                  ? 'opacity-100 translate-y-0 scale-100 animate-popup'
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{
                transitionDelay: visibleItems.has(index) ? `${index * 0.15}s` : '0s'
              }}
            >
              <div className="text-white mb-2">{stat.icon}</div>
              <div className="text-lg font-semibold text-blue-100 mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-blue-200">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
