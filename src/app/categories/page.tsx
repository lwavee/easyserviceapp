"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Wrench, Monitor, Sparkles, Paintbrush, Truck, Home, Heart, Grid } from "lucide-react";
import { CATEGORIES_DATA } from "@/data/categoriesData";

const sidebarCategories = [
  { id: "handyman", name: "Handyman Services", icon: Wrench },
  { id: "appliance", name: "Appliance Repair", icon: Monitor },
  { id: "cleaning", name: "Cleaning & Pest Control", icon: Sparkles },
  { id: "painting", name: "Painting & Waterproofing", icon: Paintbrush },
  { id: "movers", name: "Movers & Storage", icon: Truck },
  { id: "renovation", name: "Renovation", icon: Home },
  { id: "makeup", name: "Makeup & Styling", icon: Heart },
  { id: "safety", name: "Mosquito & Safety Net", icon: Grid },
];

export default function CategoriesPage() {
  const [activeCategoryId, setActiveCategoryId] = useState("handyman");

  const currentCategoryData = CATEGORIES_DATA[activeCategoryId] || CATEGORIES_DATA["handyman"];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background pb-20 flex flex-col">
      {/* Header matching Screenshot 4 */}
      <header className="bg-background border-b border-border/40 py-3.5 px-4 sticky top-[76px] md:top-0 z-20">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <Link href="/" className="text-foreground p-1.5 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-xl font-bold text-foreground">
            Categories
          </h1>
        </div>
      </header>

      {/* Split View Container matching Screenshot 4 */}
      <div className="flex-1 max-w-4xl mx-auto w-full flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-28 sm:w-36 md:w-44 bg-slate-100 dark:bg-muted/40 border-r border-border/60 overflow-y-auto shrink-0 space-y-1 p-1 sm:p-2">
          {sidebarCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategoryId === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`w-full flex flex-col items-center justify-center p-3 rounded-2xl transition-all text-center ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800 shadow-xs"
                    : "text-muted-foreground hover:bg-background/80 hover:text-foreground font-medium"
                }`}
              >
                <div className={`p-2 rounded-xl mb-1.5 ${isActive ? "bg-blue-600 text-white" : "bg-muted text-muted-foreground"}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] sm:text-xs leading-tight">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Right Content Area */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto bg-background space-y-6">
          {currentCategoryData.groups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <h2 className="text-xs font-bold tracking-wider text-muted-foreground uppercase border-b border-border/50 pb-1">
                {group.groupTitle}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {group.services.map((service) => (
                  <Link
                    key={service.id}
                    href={service.href || "/services"}
                    className="flex flex-col items-center text-center p-3 rounded-2xl bg-muted/40 hover:bg-muted/80 border border-border/40 hover:border-blue-500/40 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-card shadow-xs border border-border/50 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                      <Wrench className="w-7 h-7 text-blue-600 dark:text-blue-400 stroke-[1.75]" />
                    </div>
                    <span className="text-xs font-semibold text-foreground leading-tight group-hover:text-blue-600 transition-colors">
                      {service.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
