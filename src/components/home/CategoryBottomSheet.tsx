"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import CitySelectionModal from "./CitySelectionModal";

export interface SubService {
  id: string;
  name: string;
  iconName?: string;
  image?: string;
  tag?: string;
  href?: string;
}

export interface SubCategoryGroup {
  groupTitle: string;
  services: SubService[];
}

export interface CategoryData {
  id: string;
  title: string;
  groups: SubCategoryGroup[];
}

interface CategoryBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  category: CategoryData | null;
  onSelectService?: (serviceName: string) => void;
}

// Icon mapper for subservices
import { 
  Zap, Wrench, Droplets, Armchair, 
  Tv, Shirt, Bug, Shield, Snowflake, 
  Flame, GlassWater, Wind, Disc,
  Scissors, UserCheck, Car,
  Box, Home, Paintbrush, Hammer
} from "lucide-react";

const getSubServiceIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("electrician")) return Zap;
  if (n.includes("carpenter") || n.includes("furniture")) return Hammer;
  if (n.includes("plumber") || n.includes("water") || n.includes("grouting")) return Droplets;
  if (n.includes("sofa")) return Armchair;
  if (n.includes("tv")) return Tv;
  if (n.includes("hanger") || n.includes("saree")) return Shirt;
  if (n.includes("mesh") || n.includes("mosquito")) return Bug;
  if (n.includes("safety") || n.includes("net")) return Shield;
  if (n.includes("ac")) return Snowflake;
  if (n.includes("stove") || n.includes("geyser") || n.includes("gas")) return Flame;
  if (n.includes("purifier") || n.includes("tank")) return GlassWater;
  if (n.includes("chimney")) return Wind;
  if (n.includes("washing") || n.includes("refrigerator") || n.includes("microwave")) return Disc;
  if (n.includes("hair") || n.includes("salon")) return Scissors;
  if (n.includes("makeup") || n.includes("styling")) return Sparkles;
  if (n.includes("men")) return UserCheck;
  if (n.includes("car")) return Car;
  if (n.includes("paint")) return Paintbrush;
  if (n.includes("mover") || n.includes("storage")) return Box;
  if (n.includes("home") || n.includes("renovation")) return Home;
  return Wrench;
};

export default function CategoryBottomSheet({
  isOpen,
  onClose,
  category,
  onSelectService
}: CategoryBottomSheetProps) {
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [pendingService, setPendingService] = useState<{ name: string; href: string } | null>(null);

  // Prevent background scroll when modal open
  useEffect(() => {
    if (isOpen || cityModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, cityModalOpen]);

  const handleSubServiceClick = (serviceName: string, serviceHref?: string) => {
    const defaultHref = serviceHref || `/services/${serviceName.toLowerCase().replace(/[^a-z0-0]+/g, "-")}`;
    setPendingService({ name: serviceName, href: defaultHref });
    setCityModalOpen(true);
  };

  if (!isOpen || !category) return null;

  return (
    <>
      <AnimatePresence>
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Sheet Modal Container */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="relative w-full max-w-lg bg-background rounded-t-[32px] sm:rounded-3xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl z-10 border border-border/40"
          >
            {/* Top Drag Handle Indicator */}
            <div className="pt-3 pb-1 flex justify-center items-center bg-background cursor-grab active:cursor-grabbing">
              <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full" />
            </div>

            {/* Header */}
            <div className="px-6 py-3 border-b border-border/40 flex items-center justify-between bg-background sticky top-0 z-20">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {category.title}
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subcategory Scrollable List */}
            <div className="px-6 py-5 overflow-y-auto space-y-6 flex-1 hide-scrollbar">
              {category.groups.map((group, idx) => (
                <div key={idx} className="space-y-3">
                  {/* Group Title */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold tracking-wider text-muted-foreground/80 uppercase">
                      {group.groupTitle}
                    </span>
                    <div className="h-px bg-border/60 flex-1" />
                  </div>

                  {/* Subservice 3-Column Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    {group.services.map((service) => {
                      const IconComponent = getSubServiceIcon(service.name);
                      
                      return (
                        <div
                          key={service.id}
                          onClick={() => handleSubServiceClick(service.name, service.href)}
                          className="group flex flex-col items-center text-center p-3 rounded-2xl bg-muted/40 hover:bg-muted/80 border border-border/40 hover:border-blue-400 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-sm"
                        >
                          {/* Service Icon Container */}
                          <div className="w-14 h-14 rounded-2xl bg-background dark:bg-card shadow-xs border border-border/50 flex items-center justify-center mb-2 group-hover:scale-105 group-hover:-translate-y-0.5 transition-all duration-200">
                            <IconComponent className="w-7 h-7 text-blue-600 dark:text-blue-400 group-hover:text-blue-700" strokeWidth={1.75} />
                          </div>

                          {/* Title */}
                          <span className="text-[12px] font-semibold text-foreground/90 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                            {service.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </AnimatePresence>

      {/* City Selection Modal */}
      {pendingService && (
        <CitySelectionModal
          isOpen={cityModalOpen}
          onClose={() => {
            setCityModalOpen(false);
            onClose();
          }}
          serviceName={pendingService.name}
          targetHref={pendingService.href}
        />
      )}
    </>
  );
}

