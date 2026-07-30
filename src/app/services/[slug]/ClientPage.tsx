"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Star, ShieldCheck, Clock, MapPin, ChevronDown, ChevronUp,
  Search, Plus, Minus, ShoppingCart, Check, Award,
  PhoneCall, ArrowRight, HelpCircle, User
} from "lucide-react";
import CitySelectionModal from "@/components/home/CitySelectionModal";
import LoginSignupModal from "@/components/auth/LoginSignupModal";
import { getServiceDataBySlug, SubServicePackage } from "@/data/servicesData";
import { useAuth } from "@/context/AuthContext";
import { useIsApp } from "@/lib/useIsApp";

export default function ServiceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { isLoggedIn } = useAuth();
  const isApp = useIsApp();

  const slugParam = (params?.slug as string) || "carpentry";
  const cityParam = searchParams.get("city") || "Bangalore";

  const [selectedCity, setSelectedCity] = useState<string>("Bangalore");
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = useState("");

  // Accordion toggle states for FAQs and Quick Links
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [openQuickLinks, setOpenQuickLinks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem("selected_city");
    if (cityParam) {
      const formatted = cityParam.charAt(0).toUpperCase() + cityParam.slice(1);
      setSelectedCity(formatted);
    } else if (saved) {
      setSelectedCity(saved);
    }
  }, [cityParam]);

  // Fetch service data with keyword matching fallback
  const service = getServiceDataBySlug(slugParam, selectedCity);

  const handleAddToCart = (pkgId: string) => {
    setCart((prev) => ({ ...prev, [pkgId]: (prev[pkgId] || 0) + 1 }));
  };

  const handleRemoveFromCart = (pkgId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (copy[pkgId] > 1) {
        copy[pkgId] -= 1;
      } else {
        delete copy[pkgId];
      }
      return copy;
    });
  };

  const handleProceedToCheckout = () => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
    } else {
      router.push(`/book?service=${service.slug}`);
    }
  };

  // Cart calculation
  const cartItems = service.packages.filter((pkg) => (cart[pkg.id] || 0) > 0);
  const cartTotal = cartItems.reduce((acc, pkg) => acc + pkg.price * cart[pkg.id], 0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const toggleQuickLink = (key: string) => {
    setOpenQuickLinks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter packages based on search bar query
  const filteredPackages = service.packages.filter((pkg) =>
    pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.categorySection.toLowerCase().includes(searchQuery.toLowerCase())
  );


  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-background text-foreground pb-24 ${isApp ? 'pt-0' : 'pt-16'}`}>
      
      {/* Top Search Bar (Header overlay) */}
      <div className={`bg-white dark:bg-card border-b border-border shadow-2xs py-3 px-4 sticky z-30 ${isApp ? 'top-0' : 'top-16'}`}>
        <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for services?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted/40 border border-border rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/partner"
              className="hidden sm:inline-flex text-xs font-semibold px-4 py-1.5 rounded-full border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 transition-colors"
            >
              Join as a pro
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl mt-6">
        
        {/* Location Dropdown Pill Bar */}
        <div className="mb-4">
          <button
            onClick={() => setCityModalOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-card border border-border text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 shadow-2xs transition-all"
          >
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>{selectedCity}</span>
            <span className="text-muted-foreground text-xs font-normal">Richmond Town, {selectedCity} - 560001</span>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground ml-1" />
          </button>
        </div>

        {/* Category Header & Rating */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {service.title} in {selectedCity}
          </h1>
          <div className="flex items-center gap-2 mt-1 text-sm">
            <span className="flex items-center gap-1 font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-md text-xs">
              <Star className="w-3.5 h-3.5 fill-current" /> {service.rating}
            </span>
            <span className="text-muted-foreground text-xs font-medium">({service.reviewsCount} reviews)</span>
          </div>
        </div>

        {/* Main Grid: Left Service Items + Right Sticky Sidebar */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column (Banner + Packages) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Service Banner */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-border bg-gradient-to-r from-blue-900 to-slate-900 text-white min-h-[200px] flex items-center p-6 sm:p-8">
              <div className="relative z-10 max-w-md space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Easy Service Guarantee</span>
                <h2 className="text-2xl sm:text-3xl font-black">{service.bannerTitle}</h2>
                <p className="text-sm text-slate-300 font-medium">{service.bannerSubtitle}</p>
                <div className="pt-2 flex items-center gap-2 text-xs text-blue-200">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>30-Day Service Guarantee • Background Verified Technicians</span>
                </div>
              </div>
              <img
                src={service.heroImage}
                alt={service.title}
                className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-40 mix-blend-overlay hidden sm:block"
              />
            </div>

            {/* Quick Filter Navigation Pills */}
            <div className="flex overflow-x-auto gap-2.5 pb-2 hide-scrollbar">
              <button className="px-4 py-2 rounded-xl bg-card border border-blue-500 text-blue-600 dark:text-blue-400 font-bold text-xs shrink-0 shadow-2xs">
                What service do you need ?
              </button>
              {Array.from(new Set(service.packages.map((p) => p.categorySection))).map((cat, i) => (
                <button
                  key={i}
                  className="px-4 py-2 rounded-xl bg-card border border-border hover:border-blue-400 text-slate-700 dark:text-slate-300 font-semibold text-xs shrink-0 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Service Packages List */}
            <div className="space-y-6">
              {filteredPackages.map((pkg) => {
                const qty = cart[pkg.id] || 0;
                return (
                  <div
                    key={pkg.id}
                    className="bg-card border border-border rounded-2xl p-5 sm:p-6 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 justify-between items-start"
                  >
                    {/* Content */}
                    <div className="space-y-3 flex-1">
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                        {pkg.title}
                      </h3>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="flex items-center gap-1 font-bold text-yellow-600 dark:text-yellow-400">
                          <Star className="w-3.5 h-3.5 fill-current" /> {pkg.rating}
                        </span>
                        <span className="text-muted-foreground">({pkg.reviewsCount} reviews)</span>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-lg font-black text-slate-900 dark:text-white">
                          ₹{pkg.price}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {pkg.duration}
                        </span>
                      </div>

                      <ul className="space-y-1.5 pt-1">
                        {pkg.bullets.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Matched Image & Add Button */}
                    <div className="flex flex-col items-center gap-3 shrink-0 w-full sm:w-36">
                      <div className="w-32 h-24 rounded-xl overflow-hidden border border-border bg-muted">
                        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                      </div>

                      {qty > 0 ? (
                        <div className="flex items-center justify-between w-32 px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-md">
                          <button onClick={() => handleRemoveFromCart(pkg.id)} className="hover:opacity-80">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span>{qty}</span>
                          <button onClick={() => handleAddToCart(pkg.id)} className="hover:opacity-80">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(pkg.id)}
                          className="w-32 py-2 rounded-xl border border-blue-600 text-blue-600 dark:text-blue-400 font-bold text-xs hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors shadow-2xs"
                        >
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Sticky Sidebar (Cart & Offers) */}
          <div className="lg:col-span-4 space-y-6 sticky top-36">
            
            {/* Cart Package Card */}
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
              {cartItems.length === 0 ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-muted/60 flex items-center justify-center mx-auto text-muted-foreground">
                    <ShoppingCart className="w-7 h-7" />
                  </div>
                  <p className="text-sm font-semibold text-muted-foreground">No package selected</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-border pb-3">
                    Your Selected Package
                  </h3>

                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">{item.title}</p>
                          <p className="text-muted-foreground">Qty: {cart[item.id]} × ₹{item.price}</p>
                        </div>
                        <span className="font-extrabold text-slate-900 dark:text-white">
                          ₹{item.price * cart[item.id]}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-3 flex items-center justify-between font-black text-base text-slate-900 dark:text-white">
                    <span>Total Amount</span>
                    <span className="text-blue-600">₹{cartTotal}</span>
                  </div>

                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Offers Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs">
                  %
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-amber-300">Amazon cashback up to ₹500</p>
                  <p className="text-[11px] text-muted-foreground">Valid on Amazon Pay balance payments</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                  %
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-emerald-300">CRED cashback up to ₹500</p>
                  <p className="text-[11px] text-muted-foreground">Applicable on CRED Pay UPI transactions</p>
                </div>
              </div>
            </div>

            {/* Why Easy Service */}
            <div className="bg-card border border-border rounded-3xl p-6 shadow-2xs space-y-4">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Why Easy Service?
              </h4>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Verified & Vetted professionals</p>
                    <p className="text-muted-foreground text-[11px]">5-level identity check & skill certification</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Matched to your Needs</p>
                    <p className="text-muted-foreground text-[11px]">Upfront fixed pricing with zero surprises</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Customer support at every step</p>
                    <p className="text-muted-foreground text-[11px]">Dedicated assistance before & post service</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* ========================================== */}
        {/* FREQUENTLY ASKED QUESTIONS (FAQ Section) */}
        {/* ========================================== */}
        <section className="border-t border-border pt-12 pb-16">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-card border border-border rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-blue-500 shrink-0" />
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-4 pt-1 text-xs text-muted-foreground leading-relaxed border-t border-border/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================== */}
        {/* CUSTOMER REVIEWS SECTION */}
        {/* ========================================== */}
        <section className="border-t border-border pt-12 pb-16">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">
            {service.title} Customer Reviews
          </h2>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            
            {/* Left Rating Breakdown */}
            <div className="md:col-span-4 bg-card border border-border rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  ★ {service.rating}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  {service.reviewsCount} reviews
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  { star: "5★", pct: 79 },
                  { star: "4★", pct: 17 },
                  { star: "3★", pct: 1 },
                  { star: "2★", pct: 1 },
                  { star: "1★", pct: 2 },
                ].map((row, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-6 text-muted-foreground font-medium">{row.star}</span>
                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-muted-foreground">{row.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Review Cards Grid */}
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-4">
              {service.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-card border border-border rounded-2xl p-4 space-y-2 shadow-2xs"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 font-bold flex items-center justify-center text-xs">
                        {rev.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{rev.name}</p>
                        <p className="text-[10px] text-muted-foreground">{rev.locality} • {rev.date}</p>
                      </div>
                    </div>
                    <span className="font-bold text-amber-500">★ {rev.rating}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ========================================== */}
        {/* QUICK LINKS ACCORDIONS SECTION */}
        {/* ========================================== */}
        <section className="border-t border-border pt-12 pb-16 space-y-4">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-4">
            Quick Links
          </h3>

          {[
            {
              key: "cities",
              label: "Also available in",
              items: ["Bangalore", "Chennai", "Hyderabad", "Mumbai", "Pune", "Delhi", "Ahmedabad", "Kolkata", "Coimbatore", "Gurgaon", "Jaipur", "Kochi", "Lucknow"]
            },
            {
              key: "localities",
              label: "Serving near you in",
              items: ["Whitefield", "Indiranagar", "HSR Layout", "Koramangala", "Jayanagar", "JP Nagar", "Bellandur", "Sarjapur Road", "Marathahalli", "BTM Layout"]
            },
            {
              key: "services",
              label: "Other services we provide",
              items: ["Electrician", "Plumber", "Carpenter", "AC Repair", "Washing Machine Repair", "Deep Home Cleaning", "Painting & Waterproofing", "Home Cook", "Salon for Women", "Men's Haircut"]
            }
          ].map((sec) => {
            const isOpen = !!openQuickLinks[sec.key];
            return (
              <div key={sec.key} className="bg-card border border-border rounded-2xl overflow-hidden">
                <button
                  onClick={() => toggleQuickLink(sec.key)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  <span>{sec.label}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {isOpen && (
                  <div className="px-6 pb-4 pt-1 flex flex-wrap gap-2 text-xs border-t border-border/40">
                    {sec.items.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-muted/60 text-muted-foreground font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>

      </div>

      {/* City Modal */}
      <CitySelectionModal
        isOpen={cityModalOpen}
        onClose={() => setCityModalOpen(false)}
        serviceName={service.title}
        targetHref={`/services/${slugParam}`}
      />

      {/* Login / Signup Phone Modal */}
      <LoginSignupModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => router.push(`/book?service=${service.slug}`)}
      />
    </div>
  );
}
