"use client";

import { useState } from "react";
import { Search, MapPin, ChevronDown, Check, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CITIES = [
  "Ahmedabad", "Bangalore", "Chennai", "Delhi", "Gurgaon",
  "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Pune",
  "Kochi", "Lucknow", "Noida", "Visakhapatnam"
];

const SEARCH_SERVICES = [
  { title: "Handyman Services", category: "Handyman", href: "/services", price: "₹299" },
  { title: "AC Repair & Jet Service", category: "Appliance", href: "/services/split-ac", price: "₹699" },
  { title: "Full Home Deep Cleaning", category: "Cleaning", href: "/services/cleaning", price: "₹2,499" },
  { title: "Plumbing Repair & Leakage", category: "Plumbing", href: "/services/plumbing", price: "₹399" },
  { title: "Electrician Visit & Repairs", category: "Electrical", href: "/services/electrician", price: "₹299" },
  { title: "Wall Painting & Waterproofing", category: "Painting", href: "/services/painting", price: "₹4,999" },
  { title: "Sofa & Carpet Cleaning", category: "Cleaning", href: "/services/sofa-cleaning", price: "₹799" },
  { title: "Pest & Cockroach Control", category: "Pest", href: "/services/pest-control", price: "₹999" },
  { title: "Cook & Chef Services", category: "Cooking", href: "/services/cook-north-indian", price: "₹499" },
  { title: "Mosquito & Safety Net Fitting", category: "Safety", href: "/services/mosquito-net", price: "₹1,299" },
];

export default function Hero() {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState("Ahmedabad");
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredServices = SEARCH_SERVICES.filter((service) =>
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectService = (href: string) => {
    setSearchQuery("");
    setIsSearchFocused(false);
    router.push(href);
  };

  return (
    <div className="relative w-full bg-white text-slate-800 pt-10 md:pt-16 pb-14 md:pb-20 overflow-hidden border-b border-gray-100">
      
      {/* LEFT BACKGROUND GRAPHIC: Blue Diagonal Stripe Pattern Circle */}
      <div className="absolute top-12 left-0 -translate-x-1/3 pointer-events-none opacity-80 hidden lg:block">
        <svg width="220" height="220" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="90" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.3" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={i}
              x1={20 + i * 7}
              y1="180"
              x2={60 + i * 7}
              y2="20"
              stroke="#3b82f6"
              strokeWidth="2.2"
              opacity="0.85"
            />
          ))}
        </svg>
      </div>

      {/* RIGHT BACKGROUND GRAPHIC: Sky Blue Wavy Blob with White Ring Circle & 3x3 Dot Matrix Grid */}
      <div className="absolute top-0 right-0 pointer-events-none hidden lg:block overflow-hidden w-[420px] h-[340px]">
        {/* Sky Blue Wavy Shape */}
        <svg className="absolute top-0 right-0 w-[420px] h-[340px]" viewBox="0 0 420 340" fill="none">
          <path
            d="M160 0 C240 40, 320 20, 380 90 C440 160, 400 260, 420 340 L420 0 Z"
            fill="#60a5fa"
          />
          <path
            d="M220 0 C280 60, 350 40, 420 120 L420 0 Z"
            fill="#3b82f6"
            opacity="0.5"
          />
        </svg>

        {/* Floating White Ring Circle */}
        <div className="absolute top-14 right-14 w-20 h-20 rounded-full border-4 border-white opacity-90 shadow-xs pointer-events-none" />

        {/* 3x3 Blue Dot Matrix Grid */}
        <div className="absolute bottom-16 right-16 grid grid-cols-4 gap-2 opacity-70">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          
          {/* Main Title: Hiring service experts made easy */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2c3e50] tracking-tight mb-8 leading-snug">
            Hiring service experts made{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="text-[#2c3e50] border-b-3 border-[#3b82f6] pb-0.5">
                easy
              </span>
              {/* Subtle curved underline vector */}
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#3b82f6]" viewBox="0 0 100 20" preserveAspectRatio="none" fill="none">
                <path d="M0 10 Q 50 18 100 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Dual Search Bar Container (Exact HomeTriangle Style) */}
          <div className="w-full max-w-2xl mx-auto relative mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-0 bg-white p-1.5 rounded-2xl sm:rounded-full border border-gray-200 shadow-sm hover:shadow-md transition-all">
              
              {/* Left Box: City Selector */}
              <div className="w-full sm:w-5/12 relative">
                <button
                  type="button"
                  onClick={() => setIsCityModalOpen(true)}
                  className="w-full h-12 px-4 bg-transparent hover:bg-gray-50 rounded-xl sm:rounded-l-full flex items-center justify-between border-0 text-slate-700 transition-colors group"
                >
                  <div className="flex items-center gap-3 truncate">
                    <MapPin className="w-4 h-4 text-slate-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-500 truncate">
                      {selectedCity || "Select your city"}
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 shrink-0" />
                </button>
              </div>

              {/* Vertical Divider Line */}
              <div className="hidden sm:block w-px h-7 bg-gray-200 mx-1" />

              {/* Right Box: Service Search Input */}
              <div className="w-full sm:w-7/12 relative">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="What service do you need?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    className="w-full h-12 pl-4 pr-12 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none font-normal"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (filteredServices.length > 0) {
                        handleSelectService(filteredServices[0].href);
                      }
                    }}
                    className="absolute right-3 text-slate-500 hover:text-blue-600 transition-colors p-1"
                    title="Search Services"
                  >
                    <Search className="w-5 h-5 stroke-[2]" />
                  </button>
                </div>

                {/* Autocomplete Search Results Popup */}
                {isSearchFocused && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setIsSearchFocused(false)}
                    />
                    <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-30 max-h-72 overflow-y-auto p-2 divide-y divide-gray-100 text-left">
                      {filteredServices.length > 0 ? (
                        filteredServices.map((service, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleSelectService(service.href)}
                            className="p-3 hover:bg-blue-50 rounded-xl cursor-pointer flex items-center justify-between transition-colors group"
                          >
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-600">
                                {service.title}
                              </span>
                              <span className="text-xs text-slate-500">
                                Category: {service.category}
                              </span>
                            </div>
                            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                              {service.price}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-sm text-slate-500">
                          No matching services found. Try &quot;AC&quot;, &quot;Cleaning&quot;, or &quot;Plumbing&quot;.
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* City Selector Modal */}
      {isCityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-md w-full p-6 shadow-2xl relative text-slate-800">
            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-800">Select Your City</h3>
              </div>
              <button
                onClick={() => setIsCityModalOpen(false)}
                className="p-1 rounded-xl hover:bg-gray-100 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 mb-4">
              Select your city to view available doorstep service professionals & pricing.
            </p>

            <div className="grid grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
              {CITIES.map((city) => {
                const isSelected = city === selectedCity;
                return (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setIsCityModalOpen(false);
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                        : "bg-gray-50 hover:bg-gray-100 border-gray-200 text-slate-700"
                    }`}
                  >
                    <span>{city}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
