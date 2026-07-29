"use client";

import { useState } from "react";
import { Search, MapPin, ChevronDown, Sparkles, Check, X } from "lucide-react";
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
    <div className="relative w-full bg-background pt-8 pb-12 md:py-20 overflow-hidden border-b border-border/40">
      {/* Decorative background gradients & SVG doodles */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Doodle SVGs */}
      <div className="absolute top-8 left-4 lg:left-12 pointer-events-none opacity-20 dark:opacity-40 hidden md:block">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="3" strokeDasharray="6 6" className="text-blue-500" />
          <path d="M30 60 Q 60 10 90 60 T 150 60" stroke="currentColor" strokeWidth="2" className="text-emerald-500" />
        </svg>
      </div>

      <div className="absolute bottom-6 right-4 lg:right-12 pointer-events-none opacity-20 dark:opacity-40 hidden md:block">
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <rect x="20" y="20" width="100" height="100" rx="20" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" className="text-purple-500" />
          <circle cx="70" cy="70" r="30" fill="currentColor" className="text-blue-500/20" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-wider mb-6">
            <Sparkles size={14} /> Doorstep Experts & Home Services
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.25]">
            Hiring service experts made{" "}
            <span className="relative whitespace-nowrap">
              <span className="text-blue-600 dark:text-blue-400 underline decoration-blue-500/80 decoration-4 underline-offset-8">
                easy
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto mb-8 font-medium">
            Find verified home repair, appliance servicing, cleaning, painting & handyman professionals tailored to your precise needs.
          </p>

          {/* Dual Search Bar Container (HomeTriangle Style) */}
          <div className="w-full max-w-3xl mx-auto relative">
            <div className="bg-card border border-border shadow-xl rounded-2xl md:rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2">
              
              {/* Left Pill: City Selector */}
              <div className="w-full md:w-5/12 relative">
                <button
                  type="button"
                  onClick={() => setIsCityModalOpen(true)}
                  className="w-full h-13 px-4 py-3 bg-muted/50 hover:bg-muted rounded-xl flex items-center justify-between border border-border/80 text-foreground transition-all group"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <div className="flex flex-col text-left truncate">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider leading-none">City</span>
                      <span className="text-sm font-bold text-foreground truncate mt-0.5">{selectedCity}</span>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-transform shrink-0" />
                </button>
              </div>

              {/* Divider for Desktop */}
              <div className="hidden md:block w-px h-8 bg-border" />

              {/* Right Pill: Service Search Input */}
              <div className="w-full md:w-7/12 relative">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="What service do you need?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    className="w-full h-13 pl-4 pr-14 bg-background rounded-xl border border-border focus:border-blue-500 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (filteredServices.length > 0) {
                        handleSelectService(filteredServices[0].href);
                      }
                    }}
                    className="absolute right-1.5 h-10 w-10 md:w-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-all shadow-md shrink-0"
                    title="Search Services"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </div>

                {/* Autocomplete Service Search Results Dropdown */}
                {isSearchFocused && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setIsSearchFocused(false)}
                    />
                    <div className="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-2xl shadow-2xl z-30 max-h-72 overflow-y-auto p-2 divide-y divide-border/40 text-left">
                      {filteredServices.length > 0 ? (
                        filteredServices.map((service, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleSelectService(service.href)}
                            className="p-3 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl cursor-pointer flex items-center justify-between transition-colors group"
                          >
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                {service.title}
                              </span>
                              <span className="text-xs text-muted-foreground font-medium">
                                Category: {service.category}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                {service.price}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-sm text-muted-foreground font-medium">
                          No matching services found. Try &quot;AC&quot;, &quot;Cleaning&quot;, or &quot;Plumbing&quot;.
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

            </div>

            {/* Popular Search Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
              <span className="text-muted-foreground font-bold mr-1">Popular:</span>
              {[
                { label: "AC Jet Service", href: "/services/split-ac" },
                { label: "Home Deep Clean", href: "/services/cleaning" },
                { label: "Plumber", href: "/services/plumbing" },
                { label: "Electrician", href: "/services/electrician" },
                { label: "Pest Control", href: "/services/pest-control" }
              ].map((tag, i) => (
                <Link key={i} href={tag.href}>
                  <span className="px-3 py-1 rounded-full bg-muted/80 hover:bg-blue-600 hover:text-white text-muted-foreground border border-border/80 font-bold transition-all cursor-pointer">
                    {tag.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* City Selector Modal */}
      {isCityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-bold text-foreground">Select Your City</h3>
              </div>
              <button
                onClick={() => setIsCityModalOpen(false)}
                className="p-1 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-4">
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
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-md"
                        : "bg-muted/40 hover:bg-muted border-border/60 text-foreground"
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
