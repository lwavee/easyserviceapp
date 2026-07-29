"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

export interface CityOption {
  name: string;
  icon?: string;
  isPopular?: boolean;
}

const POPULAR_CITIES: CityOption[] = [
  { name: "Bangalore", isPopular: true },
  { name: "Chennai", isPopular: true },
  { name: "Hyderabad", isPopular: true },
  { name: "Mumbai", isPopular: true },
  { name: "Pune", isPopular: true },
  { name: "Delhi", isPopular: true },
  { name: "Ahmedabad", isPopular: true },
  { name: "Kolkata", isPopular: true },
];

const OTHER_CITIES: string[] = [
  "Coimbatore", "Gurgaon", "Jaipur", "Kochi", "Lucknow",
  "Madurai", "Mysore", "Noida", "Trivandrum", "Vijayawada", "Visakhapatnam"
];

interface CitySelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
  targetHref?: string;
}

export default function CitySelectionModal({
  isOpen,
  onClose,
  serviceName = "Home",
  targetHref = "/services/electrician",
}: CitySelectionModalProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectCity = (city: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("selected_city", city);
    }
    
    // Build target navigation URL with city query param or path
    let url = targetHref;
    if (url.includes("?")) {
      url += `&city=${encodeURIComponent(city.toLowerCase())}`;
    } else {
      url += `?city=${encodeURIComponent(city.toLowerCase())}`;
    }
    
    onClose();
    router.push(url);
  };

  const filteredPopular = POPULAR_CITIES.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOther = OTHER_CITIES.filter((c) =>
    c.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-xl bg-background rounded-3xl p-6 sm:p-8 shadow-2xl z-10 border border-border overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo & Title */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                ES
              </div>
              <span className="text-lg font-bold text-foreground">Easy Service</span>
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground">
              Where do you need <span className="font-extrabold text-blue-600 dark:text-blue-400">{serviceName}</span> service
            </h2>
          </div>

          {/* Search Input Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for your city"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-muted/40 border border-border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-foreground transition-all"
            />
          </div>

          {/* Popular Cities Grid */}
          {filteredPopular.length > 0 && (
            <div className="mb-6">
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 text-center">
                {filteredPopular.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => handleSelectCity(city.name)}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-300 transition-all group border border-transparent"
                  >
                    <div className="w-10 h-10 rounded-xl bg-muted/60 dark:bg-muted/40 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/60 flex items-center justify-center text-muted-foreground group-hover:text-blue-600 transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium text-foreground/80 group-hover:text-blue-600 leading-tight">
                      {city.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Other Cities Section */}
          {filteredOther.length > 0 && (
            <div className="border-t border-border/60 pt-4">
              <h4 className="text-center text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
                Other cities
              </h4>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center text-xs">
                {filteredOther.map((c) => (
                  <button
                    key={c}
                    onClick={() => handleSelectCity(c)}
                    className="py-1.5 px-2 rounded-lg text-muted-foreground hover:text-blue-600 hover:bg-muted/60 transition-colors text-[12px] font-medium truncate"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
