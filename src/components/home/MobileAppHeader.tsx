"use client";

import { useState } from "react";
import { MapPin, ShoppingCart, Search, ChevronDown } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface MobileAppHeaderProps {
  cartCount?: number;
  locationName?: string;
  locationAddress?: string;
  onSearchSubmit?: (query: string) => void;
}

export default function MobileAppHeader({
  cartCount = 1,
  locationName = "Ahmedabad",
  locationAddress = "OTHER - 1, Udaipur City Railwa...",
  onSearchSubmit,
}: MobileAppHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showLocationModal, setShowLocationModal] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery);
    }
  };

  return (
    <header className="md:hidden bg-background pt-3 pb-3 px-4 border-b border-border/40 sticky top-0 z-30 shadow-xs w-full">
      <div className="max-w-xl mx-auto space-y-3">
        {/* Top Location Bar & Cart */}
        <div className="flex items-center justify-between gap-2">
          {/* Location Picker Button */}
          <button
            onClick={() => setShowLocationModal(true)}
            className="flex items-center gap-2 text-left group transition-all"
          >
            <div className="p-2 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 shrink-0">
              <MapPin className="w-5 h-5 fill-blue-600/20 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <div className="flex items-center gap-1">
                <span className="font-bold text-base md:text-lg text-blue-600 dark:text-blue-400 leading-tight">
                  {locationName}
                </span>
                <ChevronDown className="w-4 h-4 text-blue-600/70 dark:text-blue-400/70 group-hover:translate-y-0.5 transition-transform" />
              </div>
              <span className="text-xs text-muted-foreground truncate max-w-[210px] sm:max-w-xs font-medium">
                {locationAddress}
              </span>
            </div>
          </button>

          {/* Cart Icon Button with Badge */}
          <Link
            href="/cart"
            className="relative p-2.5 rounded-full border border-border/80 bg-card hover:bg-muted/80 text-foreground transition-all shadow-xs"
            aria-label="View Cart"
          >
            <ShoppingCart className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-red-600 text-white text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background shadow-xs"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>
        </div>

        {/* Search Bar Input */}
        <form onSubmit={handleSearch} className="relative flex items-center">
          <div className="relative w-full flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What service do you need?"
              className="w-full h-12 pl-4 pr-14 text-sm sm:text-base font-normal bg-card border border-border/90 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 shadow-2xs transition-all placeholder:text-muted-foreground/70 text-foreground"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center transition-colors shadow-2xs"
              aria-label="Search service"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>
          </div>
        </form>
      </div>

      {/* Location Modal Simple Drawer */}
      {showLocationModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-md bg-background border border-border rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-bold text-lg text-foreground">Select Location</h3>
              <button
                onClick={() => setShowLocationModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-semibold"
              >
                Close
              </button>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">POPULAR CITIES</p>
              <div className="grid grid-cols-2 gap-2">
                {["Ahmedabad", "Mumbai", "Delhi NCR", "Bengaluru", "Pune", "Hyderabad"].map((city) => (
                  <button
                    key={city}
                    onClick={() => setShowLocationModal(false)}
                    className="p-3 rounded-xl border border-border/70 text-left text-sm font-semibold hover:border-blue-500 hover:bg-blue-500/5 transition-all text-foreground"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
