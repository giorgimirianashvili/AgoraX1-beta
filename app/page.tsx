import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import { createPageMetadata, siteConfig } from "./seo";

// SEO: Homepage-specific metadata gives the landing page a focused search title and canonical URL.
export const metadata: Metadata = createPageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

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
