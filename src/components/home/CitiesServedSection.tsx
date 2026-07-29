"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";

const CITIES_LIST = [
  "Bangalore", "Chennai", "Hyderabad", "Mumbai", "Pune",
  "Delhi", "Ahmedabad", "Kolkata", "Coimbatore", "Gurgaon",
  "Jaipur", "Kochi", "Lucknow", "Madurai", "Mysore",
  "Noida", "Trivandrum", "Vijayawada", "Visakhapatnam"
];

export default function CitiesServedSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/20 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" /> Nationwide Presence
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">
              Trusted by over 8M+ clients
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              We <span className="text-blue-600 dark:text-blue-400 font-bold underline decoration-blue-500/40">bring solutions</span> to make life easier for home & business owners across India.
            </p>
          </div>

          {/* Right Column: City Badges Grid (HomeTriangle Style) */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {CITIES_LIST.map((city, idx) => (
                <Link key={idx} href={`/services?city=${city}`}>
                  <span className="inline-flex items-center px-4 py-2.5 rounded-xl bg-card border border-border/80 hover:border-blue-500/60 text-blue-600 dark:text-blue-400 font-bold text-xs sm:text-sm hover:shadow-md transition-all cursor-pointer">
                    {city}
                  </span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
