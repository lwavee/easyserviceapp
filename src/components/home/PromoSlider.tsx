"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const slides = [
  {
    title: "Home cleaning made easy",
    subtitle: "Trusted Cleaning Professionals",
    btnText: "Book Now",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000&auto=format&fit=crop",
    href: "/services/cleaning",
  },
  {
    title: "Reliable home repair services",
    subtitle: "Electricians • Plumbers • Carpenters",
    btnText: "Book Now",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop",
    href: "/services/handyman",
  },
  {
    title: "AC Servicing & Jet Repair",
    subtitle: "30-Day Warranty Cover",
    btnText: "Explore Packs",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1000&auto=format&fit=crop",
    href: "/services/ac-repair",
  },
  {
    title: "Salon & Studio at Home",
    subtitle: "Clean & Hygienic Beauticians",
    btnText: "Book Studio",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop",
    href: "/services/makeup-studio",
  },
  {
    title: "Car Foam Wash & Polish",
    subtitle: "Doorstep Exterior Spa",
    btnText: "Book Spa",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=1000&auto=format&fit=crop",
    href: "/services/car-foam-wash",
  },
];

export default function PromoSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[currentIndex];

  return (
    <div className="w-full py-4">
      <div className="relative min-h-[210px] sm:min-h-[240px] rounded-3xl overflow-hidden shadow-md group border border-border/40">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${currentSlide.image}')` }}
          />
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/50 to-transparent" />

        {/* Slide Content matching Screenshot 1 */}
        <div className="relative z-10 p-6 flex flex-col justify-between h-full min-h-[210px] sm:min-h-[240px]">
          <div className="max-w-[70%] space-y-1.5">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {currentSlide.title}
            </h3>
            <p className="text-slate-200 text-sm font-medium">
              {currentSlide.subtitle}
            </p>
          </div>

          <div className="pt-3">
            <Link href={currentSlide.href}>
              <button className="px-6 py-2.5 bg-white text-slate-900 font-extrabold text-sm rounded-xl shadow-md hover:bg-slate-100 transition-colors">
                {currentSlide.btnText}
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Pagination Indicator Dots matching Screenshot 1 (. . . . .) */}
      <div className="flex items-center justify-center gap-2 mt-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all rounded-full ${
              index === currentIndex
                ? "w-4 h-2 bg-blue-600 dark:bg-blue-400"
                : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
