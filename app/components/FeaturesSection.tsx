"use client";
import { ChartBarIcon, CloudLightning, Heart, Phone, Shield, Smartphone, Users, Users2, Users2Icon } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function FeaturesSection() {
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

  const features = [
    {
      icon: <CloudLightning className="text-red-500"/>,
      title: "სწრაფი.",
      description:
        "ოპტიმიზებულია ვებ-სისწრაფისთვის",
    },
    {
      icon: <Shield className="text-red-500"/>,
      title: "მაღალი დონის უსაფრთხოება",
      description:
        "თქვენი მონაცემები დაცულია დაშიფვრისა და უსაფრთხოების პროტოკოლებით.",
    },
    {
      icon: <ChartBarIcon className="text-red-500"/>,
      title: "პროდუქციის ფართო სპორტსმენისთვის",
      description:
        "დაათვალიერეთ ათასობით სია, რომ იპოვოთ სრულყოფილი აღჭურვილობა.",
    },
    {
      icon: <Smartphone className="text-red-500"/>,
      title: "მობილური წვდომა",
      description:
        "მართეთ თქვენი ფინანსები მოძრაობაში ჩვენი ადაპტირებადი მობილური აპლიკაციით.",
    },
    {
      icon: <Users2Icon className="text-red-500"/>,
      title: "ჩვენი ბაზარი",
      description: "განიცადეთ უწყვეტი ბაზარი სპორტის მოყვარულთათვის.",
    },
    {
      icon: <Heart className="text-red-500"/>,
      title: "24/7 მხარდაჭერა",
      description:
        "ჩვენი დამხმარე გუნდი ყოველთვის მზადაა დაგეხმაროთ წარმატების მიღწევაში.",
    },
  ];

  return (
    <div ref={sectionRef} className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            რატომ AgoraX?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            პლატფორმა ოპტიმიზებულია ღრმა პოლიტიკური დისკუსიებისთვის, თუ გინდათ გაიგოთ მეტი გადადით <a href="" className="text-red-500 hover:text-red-700">მეტის სანახავად</a>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => { itemRefs.current[index] = el; }}
              className={`bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-500 ${
                visibleItems.has(index)
                  ? 'opacity-100 translate-y-0 scale-100 animate-popup'
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{
                transitionDelay: visibleItems.has(index) ? `${index * 0.001}s` : '0s'
              }}
            >
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
