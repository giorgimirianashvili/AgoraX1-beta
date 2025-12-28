"use client"
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1">
          <HeroSection />
          <FeaturesSection />
          <StatsSection />
          <CTASection />
        </main>

        {/* Sidebar */}
        {/* <Sidebar /> */}
      </div>
      <Footer />
    </div>
  );
}
