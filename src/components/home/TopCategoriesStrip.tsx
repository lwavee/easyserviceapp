"use client";

import { useState } from "react";
import { 
  Wrench, 
  MonitorSpeaker, 
  Sparkles, 
  Paintbrush, 
  Truck, 
  Car,
  Snowflake
} from "lucide-react";
import CategoryBottomSheet, { CategoryData } from "./CategoryBottomSheet";
import { CATEGORIES_DATA } from "@/data/categoriesData";

const categories = [
  { id: "appliance", name: "AC Repair & Jet Service", icon: Snowflake, color: "text-cyan-500" },
  { id: "cleaning", name: "Car & Bike Cleaning", icon: Car, color: "text-blue-500" },
  { id: "cleaning", name: "Deep Home Cleaning", icon: Sparkles, color: "text-teal-500" },
  { id: "handyman", name: "Handyman & Repairs", icon: Wrench, color: "text-orange-500" },
  { id: "appliance", name: "Appliance Servicing", icon: MonitorSpeaker, color: "text-indigo-500" },
  { id: "painting", name: "Painting & Waterproofing", icon: Paintbrush, color: "text-purple-500" },
  { id: "movers", name: "Movers & Packers", icon: Truck, color: "text-amber-600" },
];

export default function TopCategoriesStrip() {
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
    <section className="py-8 bg-background border-b border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex overflow-x-auto pb-4 md:pb-0 hide-scrollbar gap-4 md:gap-6 justify-start xl:justify-center items-center">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <div
                key={i}
                onClick={() => handleOpenCategory(cat.id)}
                className="shrink-0 group cursor-pointer"
              >
                <div className="flex flex-col items-center justify-center w-28 md:w-36 h-28 md:h-36 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md hover:border-blue-400 hover:-translate-y-1 transition-all duration-300">
                  <div className={`mb-3 p-3 rounded-full bg-muted/60 group-hover:bg-blue-50 dark:group-hover:bg-blue-950 transition-colors`}>
                    <Icon className={`w-7 h-7 md:w-9 md:h-9 ${cat.color}`} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs md:text-sm text-center font-semibold text-foreground px-2 leading-tight">
                    {cat.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CategoryBottomSheet
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={selectedCategory}
      />
    </section>
  );
}

