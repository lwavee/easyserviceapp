"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Hero from "@/components/home/Hero";
import MobileAppHeader from "@/components/home/MobileAppHeader";
import PopularCategories from "@/components/home/PopularCategories";
import PromoSlider from "@/components/home/PromoSlider";
import PromoBanners from "@/components/home/PromoBanners";
import TopCategoriesStrip from "@/components/home/TopCategoriesStrip";
import ServiceCarousel, { ServiceItem } from "@/components/home/ServiceCarousel";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AppDownloadSection from "@/components/home/AppDownloadSection";
import CitiesServedSection from "@/components/home/CitiesServedSection";
import JoinProSection from "@/components/home/JoinProSection";
import CustomerReviews from "@/components/home/CustomerReviews";
import FaqSection from "@/components/home/FaqSection";
import ContactSection from "@/components/home/ContactSection";
import { Smartphone, Monitor, LogOut, Sparkles } from "lucide-react";
import Link from "next/link";

const mostBookedServices: ServiceItem[] = [
  {
    title: "Plumber Repair & Fitting",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800&auto=format&fit=crop",
    href: "/services/plumbing",
    tag: "Popular",
  },
  {
    title: "AC Foam Jet Service & Repair",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    href: "/services/split-ac",
    tag: "Best Seller",
  },
  {
    title: "Bathroom Deep Cleaning",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
    href: "/services/cleaning",
  },
  {
    title: "Electrician Inspection & Wiring",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    href: "/services/electrician",
  },
];

const cleaningPestServices: ServiceItem[] = [
  {
    title: "Full Home Deep Clean",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop",
    href: "/services/cleaning",
    tag: "Top Rated",
  },
  {
    title: "Sofa & Carpet Shampooing",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop",
    href: "/services/sofa-cleaning",
  },
  {
    title: "Pest & Cockroach Control",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=800&auto=format&fit=crop",
    href: "/services/pest-control",
  },
];

export default function Home() {
  const { isLoggedIn, profile, logout } = useAuth();
  const [viewMode, setViewMode] = useState<"responsive" | "mobile-frame">("responsive");

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Top Welcome Bar for Logged-In Users */}
      {isLoggedIn && (
        <div className="bg-slate-900 text-slate-200 py-2 px-4 flex items-center justify-between text-xs font-semibold z-30 shadow-md">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Welcome, {profile?.name || "Customer"} ({profile?.location || "Ahmedabad"})
          </span>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setViewMode("responsive")}
                className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
                  viewMode === "responsive" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 text-slate-400"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop / Responsive
              </button>
              <button
                onClick={() => setViewMode("mobile-frame")}
                className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-colors ${
                  viewMode === "mobile-frame" ? "bg-blue-600 text-white font-bold" : "hover:bg-slate-800 text-slate-400"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile App Simulator
              </button>
            </div>

            <button
              onClick={logout}
              className="px-2.5 py-1 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors flex items-center gap-1 font-bold text-xs"
            >
              <LogOut className="w-3 h-3" /> Log Out
            </button>
          </div>
        </div>
      )}

      {/* Main HomeTriangle-Style Landing Page Layout */}
      {viewMode === "mobile-frame" ? (
        /* Mobile Simulator Mode */
        <div className="w-full py-8 flex justify-center bg-slate-200 dark:bg-slate-950">
          <div className="w-full max-w-[420px] bg-background border-[10px] border-slate-900 rounded-[44px] shadow-2xl overflow-hidden min-h-[820px] relative">
            <MobileAppHeader
              locationName={profile?.location || "Ahmedabad"}
              locationAddress="Select your doorstep service..."
              cartCount={1}
            />
            <div className="px-4 py-2">
              <PromoSlider />
            </div>
            <PopularCategories />
            
            <div className="py-2 space-y-4">
              <ServiceCarousel
                title="Most Booked Services"
                items={mostBookedServices}
                viewAllHref="/services"
              />
              <ServiceCarousel
                title="Cleaning & Pest Services"
                items={cleaningPestServices}
                viewAllHref="/services/cleaning"
              />
            </div>
            <WhyChooseUs />
            <AppDownloadSection />
            <FaqSection />
          </div>
        </div>
      ) : (
        /* Standard Responsive Landing Page Mode */
        <div className="w-full">
          {/* Main Hero Header Section with Dual Search Bar */}
          <Hero />

          {/* Top Categories Strip */}
          <TopCategoriesStrip />

          {/* Category Grid */}
          <PopularCategories />

          {/* Promotional Banner Carousel */}
          <div className="container mx-auto px-4 md:px-8 max-w-7xl my-6">
            <PromoSlider />
          </div>

          {/* Service Carousels: Most Booked & Cleaning */}
          <div className="py-6 space-y-6">
            <ServiceCarousel
              title="Most Booked Services"
              items={mostBookedServices}
              viewAllHref="/services"
            />
            <ServiceCarousel
              title="Cleaning & Pest Services"
              items={cleaningPestServices}
              viewAllHref="/services/cleaning"
            />
          </div>

          {/* App Download Showcase Section */}
          <AppDownloadSection />

          {/* Why Choose Us & Stat Overlay Section */}
          <WhyChooseUs />

          {/* Cities Served Grid Section */}
          <CitiesServedSection />

          {/* Service Expert / Pro Network Callout */}
          <JoinProSection />

          {/* How It Works Section */}
          <HowItWorks />

          {/* Customer Reviews & Social Proof */}
          <CustomerReviews />

          {/* FAQ Accordion Section */}
          <FaqSection />

          {/* Contact Section */}
          <ContactSection />
        </div>
      )}
    </div>
  );
}
