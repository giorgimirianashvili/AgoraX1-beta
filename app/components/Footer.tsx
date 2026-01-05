"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { 
  Facebook, 
  Instagram, 
  Github, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp,
  Heart,
  Construction,
  Hammer
} from "lucide-react";

export default function Footer() {
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Link
                href="/"
                className="text-3xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent hover:from-red-400 hover:to-red-500 transition-all duration-300 inline-block"
              >
                AgoraX
              </Link>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              თავისუფალი სიტყვის პლატფორმა. პლატფორმა რომელიც განკუთვნილია პოლიტიკური დისკუსიებისათვის და ცივილური საუბრებისათვის.
            </p>
            
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="p-3 bg-gray-800 hover:bg-red-600 rounded-xl text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-red-500/50"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-800 hover:bg-pink-600 rounded-xl text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/giorgimirianashvili"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-gray-700 rounded-xl text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@agorax.ge"
                className="p-3 bg-gray-800 hover:bg-blue-600 rounded-xl text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+995 XXX XXX XXX</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">თბილისი, საქართველო</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-red-600 rounded-full"></div>
              სწრაფი ბმულები
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "მთავარი" },
                { href: "/feed", label: "For You" },
                { href: "/parties", label: "პარტიები" },
                { href: "/medias", label: "მედია" },
                { href: "/mobile-app", label: "მობილური აპლიკაცია" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-red-500 transition-all duration-200 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-red-500 group-hover:w-3 transition-all duration-200"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
              ინფორმაცია
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "ჩვენს შესახებ" },
                { href: "/contact", label: "კონტაქტი" },
                { href: "/help", label: "დახმარება" },
                { href: "/privacy", label: "კონფიდენციალურობა" },
                { href: "/terms", label: "გამოყენების პირობები" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-all duration-200 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-blue-400 group-hover:w-3 transition-all duration-200"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700/50 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} AgoraX. ყველა უფლება დაცულია.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
              <p className="flex items-center gap-2 hover:text-red-500 transition-colors">
                <Hammer className="w-4 h-4 fill-red-500 text-red-500" />
                Made by Giorgi Mirianashvili
              </p>
              <span className="hidden md:inline">•</span>
              <p className="hover:text-blue-400 transition-colors">
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-50 animate-popup"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </footer>
  );
}
