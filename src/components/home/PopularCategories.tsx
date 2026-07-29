"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Wrench, Monitor, Sparkles, Paintbrush, 
  Truck, Home, Heart, Grid, LayoutGrid
} from "lucide-react";
import CategoryBottomSheet, { CategoryData } from "./CategoryBottomSheet";
import { CATEGORIES_DATA } from "@/data/categoriesData";

export interface CategoryItem {
  id: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  colorBg: string;
  iconColor: string;
}

const categories: CategoryItem[] = [
  {
    id: "handyman",
    name: "Handyman Services",
    icon: Wrench,
    colorBg: "bg-amber-50 dark:bg-amber-950/40 border-amber-200/60 dark:border-amber-900/40",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    id: "appliance",
    name: "Appliance Repair",
    icon: Monitor,
    colorBg: "bg-blue-50 dark:bg-blue-950/40 border-blue-200/60 dark:border-blue-900/40",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "cleaning",
    name: "Cleaning & Pest Control",
    icon: Sparkles,
    colorBg: "bg-teal-50 dark:bg-teal-950/40 border-teal-200/60 dark:border-teal-900/40",
    iconColor: "text-teal-600 dark:text-teal-400",
  },
  {
    id: "painting",
    name: "Painting & Waterproofing",
    icon: Paintbrush,
    colorBg: "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200/60 dark:border-indigo-900/40",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    id: "movers",
    name: "Movers & Storage",
    icon: Truck,
    colorBg: "bg-orange-50 dark:bg-orange-950/40 border-orange-200/60 dark:border-orange-900/40",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  {
    id: "renovation",
    name: "Renovation",
    icon: Home,
    colorBg: "bg-purple-50 dark:bg-purple-950/40 border-purple-200/60 dark:border-purple-900/40",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    id: "makeup",
    name: "Makeup & Styling",
    icon: Heart,
    colorBg: "bg-rose-50 dark:bg-rose-950/40 border-rose-200/60 dark:border-rose-900/40",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    id: "safety",
    name: "Mosquito & Safety Net",
    icon: Grid,
    colorBg: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/60 dark:border-emerald-900/40",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: "more",
    name: "More Categories",
    icon: LayoutGrid,
    colorBg: "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800",
    iconColor: "text-slate-700 dark:text-slate-300",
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
    <section className="py-6 md:py-12 bg-background w-full">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Desktop Title Header */}
        <div className="hidden md:block text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground mb-3">
            Explore <span className="text-blue-600 dark:text-blue-400">Services & Repairs</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Select a category to view instant booking options, pricing, and certified doorstep professionals.
          </p>
        </div>

        {/* Dynamic Category Grid: 3 cols on mobile, 4 on sm, 5 on md, 6 on lg */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                onClick={() => handleOpenCategory(cat.id)}
                className="group flex flex-col items-center justify-between p-3.5 sm:p-5 min-h-[125px] md:min-h-[160px] rounded-2xl md:rounded-3xl bg-card border border-border/70 hover:border-blue-500/50 shadow-2xs hover:shadow-lg cursor-pointer transition-all duration-200 text-center"
              >
                {/* Illustration Badge Container */}
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${cat.colorBg} border flex items-center justify-center mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-200 shadow-2xs`}>
                  <Icon className={`w-7 h-7 md:w-8 md:h-8 ${cat.iconColor}`} strokeWidth={1.8} />
                </div>

                {/* Service Label */}
                <span className="text-[12px] sm:text-sm font-semibold text-foreground/90 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {cat.name}
                </span>
              </motion.div>
            );
          })}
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
