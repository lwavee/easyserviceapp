"use client";

import { useState } from "react";
import CategoryBottomSheet, { CategoryData } from "./CategoryBottomSheet";
import { CATEGORIES_DATA } from "@/data/categoriesData";

export interface CategoryCard {
  id: string;
  name: string;
  renderIcon: () => React.ReactNode;
}

const CATEGORY_ITEMS: CategoryCard[] = [
  {
    id: "handyman",
    name: "Handyman Services",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Construction worker helmet & wrench */}
        <circle cx="32" cy="24" r="12" fill="#3b82f6" opacity="0.15" />
        <path d="M22 24 C22 16, 42 16, 42 24 L44 24 C44 24, 44 27, 40 27 L24 27 C20 27, 20 24, 20 24 Z" fill="#f59e0b" />
        <path d="M26 27 L38 27 L40 44 L24 44 Z" fill="#3b82f6" />
        <path d="M38 32 L48 22 C50 20, 52 22, 50 24 L40 34 Z" fill="#d97706" />
        <circle cx="32" cy="22" r="5" fill="#fde047" />
      </svg>
    ),
  },
  {
    id: "appliance",
    name: "Appliance Repair",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Washing machine & fridge */}
        <rect x="14" y="16" width="22" height="32" rx="3" fill="#60a5fa" opacity="0.2" stroke="#2563eb" strokeWidth="2" />
        <circle cx="25" cy="34" r="7" stroke="#2563eb" strokeWidth="2.5" fill="#dbeafe" />
        <rect x="40" y="12" width="14" height="36" rx="3" fill="#3b82f6" opacity="0.3" stroke="#1d4ed8" strokeWidth="2" />
        <line x1="40" y1="28" x2="54" y2="28" stroke="#1d4ed8" strokeWidth="2" />
        <line x1="43" y1="20" x2="43" y2="24" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "cleaning",
    name: "Cleaning & Pest Control",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Vacuum cleaner */}
        <rect x="26" y="24" width="16" height="24" rx="8" fill="#38bdf8" opacity="0.25" stroke="#0284c7" strokeWidth="2" />
        <path d="M20 44 C20 30, 32 16, 44 16 L48 16" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="34" cy="40" rx="4" ry="4" fill="#0284c7" />
        <path d="M16 48 L32 48" stroke="#0369a1" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M42 12 L46 8" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "painting",
    name: "Painting & Waterproofing",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Paint roller & tray */}
        <rect x="18" y="14" width="28" height="14" rx="4" fill="#60a5fa" stroke="#2563eb" strokeWidth="2" />
        <path d="M46 21 L52 21 L52 36 L36 36 L36 48" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="32" y="44" width="8" height="12" rx="2" fill="#1d4ed8" />
      </svg>
    ),
  },
  {
    id: "movers",
    name: "Movers & Storage",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Delivery truck with cardboard box */}
        <rect x="12" y="24" width="28" height="20" rx="3" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
        <path d="M40 30 L52 30 L54 38 L54 44 L40 44 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <circle cx="22" cy="46" r="4" fill="#334155" />
        <circle cx="46" cy="46" r="4" fill="#334155" />
        <rect x="18" y="16" width="12" height="12" rx="2" fill="#d97706" opacity="0.8" />
      </svg>
    ),
  },
  {
    id: "renovation",
    name: "Renovation & Fabrication",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* House with hammer */}
        <path d="M16 32 L32 16 L48 32 L44 32 L44 48 L20 48 L20 32 Z" fill="#f87171" opacity="0.25" stroke="#dc2626" strokeWidth="2" />
        <path d="M28 28 L40 16 M38 14 L42 18 L38 22 L34 18 Z" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="#fdba74" />
        <rect x="28" y="34" width="8" height="14" fill="#dc2626" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: "makeup",
    name: "Makeup & Styling",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Salon girl with hair dryer */}
        <circle cx="28" cy="24" r="10" fill="#f472b6" opacity="0.3" stroke="#db2777" strokeWidth="2" />
        <path d="M20 44 C20 34, 36 34, 36 44" stroke="#db2777" strokeWidth="2.5" />
        <path d="M38 22 L50 20 L52 28 L42 28 Z" fill="#f472b6" stroke="#c026d3" strokeWidth="2" />
        <line x1="44" y1="28" x2="44" y2="40" stroke="#c026d3" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "safety",
    name: "Mosquito & Safety Net",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* Safety mesh window grid */}
        <rect x="16" y="16" width="32" height="32" rx="4" fill="#38bdf8" opacity="0.15" stroke="#0284c7" strokeWidth="2.5" />
        <line x1="26.6" y1="16" x2="26.6" y2="48" stroke="#0284c7" strokeWidth="1.8" />
        <line x1="37.3" y1="16" x2="37.3" y2="48" stroke="#0284c7" strokeWidth="1.8" />
        <line x1="16" y1="26.6" x2="48" y2="26.6" stroke="#0284c7" strokeWidth="1.8" />
        <line x1="16" y1="37.3" x2="48" y2="37.3" stroke="#0284c7" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    id: "more",
    name: "More Categories",
    renderIcon: () => (
      <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
        {/* 4 grid squares */}
        <rect x="16" y="16" width="12" height="12" rx="3" fill="#fde047" opacity="0.2" stroke="#eab308" strokeWidth="2" />
        <rect x="36" y="16" width="12" height="12" rx="3" fill="#fde047" opacity="0.2" stroke="#eab308" strokeWidth="2" />
        <rect x="16" y="36" width="12" height="12" rx="3" fill="#fde047" opacity="0.2" stroke="#eab308" strokeWidth="2" />
        <rect x="36" y="36" width="12" height="12" rx="3" fill="#fde047" opacity="0.2" stroke="#eab308" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function PopularCategories() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenCategory = (categoryId: string) => {
    const data = CATEGORIES_DATA[categoryId];
    if (data) {
      setSelectedCategory(data);
      setIsModalOpen(true);
    }
  };

  return (
    <section className="py-8 md:py-14 bg-white w-full border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        {/* Clean 9-Card Grid matching HomeTriangle screenshot */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-9 gap-3 sm:gap-4">
          {CATEGORY_ITEMS.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleOpenCategory(cat.id)}
              className="group flex flex-col items-center justify-center p-3.5 sm:p-4 h-36 rounded-xl bg-white border border-gray-200/80 shadow-2xs hover:shadow-lg hover:border-blue-400 cursor-pointer transition-all duration-200 text-center"
            >
              {/* Category Icon */}
              <div className="w-14 h-14 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-200">
                {cat.renderIcon()}
              </div>

              {/* Category Label */}
              <span className="text-[12px] font-semibold text-slate-700 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                {cat.name}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Sub-Category Bottom Sheet Modal */}
      <CategoryBottomSheet
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={selectedCategory}
      />
    </section>
  );
}
