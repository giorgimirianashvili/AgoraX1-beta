"use client";
import { useState, useEffect } from "react";

export default function CookieNotification() {
  const [showNotification, setShowNotification] = useState(false);

  // useEffect(() => {
  //   // Check if user has already made a choice about cookies
  //   const checkCookieConsent = async () => {
  //     try {
  //       const response = await fetch('/api/cookies/check');
  //       const data = await response.json();
  //       if (!data.hasConsent) {
  //         setShowNotification(true);
  //       }
  //     } catch (error) {
  //       console.error('Error checking cookie consent:', error);
  //       // Fallback: show notification if we can't check
  //       setShowNotification(true);
  //     }
  //   };

  //   checkCookieConsent();
  // }, []);

  useEffect(() => {
    const getcookies = async () => {
      try {
        const res0 = await fetch("/api/cookies/check");
        const res1 = await res0.json();
        console.log("Cookie check response:", res1);
        if (!res1.hasConsent) {
          setShowNotification(true);
        }
      } catch (error) {
        console.error("err", error);
        setShowNotification(true);
      }
    };

    getcookies();
  }, []);

  const handleAccept = async () => {
    try {
      await fetch("/api/cookies/accept", { method: "POST" });
      setShowNotification(false);
    } catch (error) {
      console.error("Error accepting cookies:", error);
    }
  };

  const handleDecline = async () => {
    try {
      await fetch("/api/cookies/decline", { method: "POST" });
      setShowNotification(false);
    } catch (error) {
      console.error("Error declining cookies:", error);
    }
  };

  if (!showNotification) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="text-3xl">🍪</div>
          <div>
            <p className="text-sm text-gray-700">
              ჩვენ ვიყენებთ cookies-ებს თქვენი გამოცდილების გასაუმჯობესებლად.
              ჩვენი ვებსაიტის გამოყენებით თქვენ ეთანხმებით ჩვენს{" "}
              <a
                href="/privacy"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                კონფიდენციალურობის პოლიტიკას
              </a>{" "}
              და{" "}
              <a
                href="/cookies"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                cookies-ების გამოყენებას
              </a>
              .
            </p>
          </div>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={handleDecline}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            უარყოფა
          </button>
          <button
            onClick={handleAccept}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            მიღება
          </button>
        </div>
      </div>
    </div>
  );
}
