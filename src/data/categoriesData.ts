import { CategoryData } from "@/components/home/CategoryBottomSheet";

export const CATEGORIES_DATA: Record<string, CategoryData> = {
  handyman: {
    id: "handyman",
    title: "Handyman Services",
    groups: [
      {
        groupTitle: "MAINTENANCE",
        services: [
          { id: "hm-1", name: "Electrician", href: "/services/electrician" },
          { id: "hm-2", name: "Carpenter", href: "/services/carpentry" },
          { id: "hm-3", name: "Plumber", href: "/services/plumbing" },
          { id: "hm-4", name: "Sofa Repair", href: "/services/sofa-repair" },
          { id: "hm-5", name: "Tile Grouting", href: "/services/tile-grouting" },
        ],
      },
      {
        groupTitle: "INSTALLATION",
        services: [
          { id: "hm-6", name: "Furniture Assembly", href: "/services/furniture-assembly" },
          { id: "hm-7", name: "TV Installation", href: "/services/tv-installation" },
          { id: "hm-8", name: "Hanger Installation", href: "/services/hanger-installation" },
          { id: "hm-9", name: "Mosquito Mesh", href: "/services/mosquito-mesh" },
          { id: "hm-10", name: "Safety Net", href: "/services/safety-net" },
        ],
      },
    ],
  },
  appliance: {
    id: "appliance",
    title: "Appliance Repair",
    groups: [
      {
        groupTitle: "AC & APPLIANCE REPAIR",
        services: [
          { id: "ap-1", name: "AC Repair & Services", href: "/services/ac-repair" },
          { id: "ap-2", name: "Washing Machine Repair", href: "/services/washing-machine" },
          { id: "ap-3", name: "Refrigerator Repair & Services", href: "/services/refrigerator" },
          { id: "ap-4", name: "TV Repair & Services", href: "/services/tv-repair" },
        ],
      },
      {
        groupTitle: "OTHER APPLIANCES",
        services: [
          { id: "ap-5", name: "Geyser Repair & Services", href: "/services/geyser-repair" },
          { id: "ap-6", name: "Water Purifier & Services", href: "/services/water-purifier" },
          { id: "ap-7", name: "Gas Stove & Hob Services", href: "/services/gas-stove" },
          { id: "ap-8", name: "Chimney Repair & Services", href: "/services/chimney-repair" },
          { id: "ap-9", name: "Gas Pipeline Installation", href: "/services/gas-pipeline" },
          { id: "ap-10", name: "Microwave Repair & Services", href: "/services/microwave" },
        ],
      },
    ],
  },
  makeup: {
    id: "makeup",
    title: "Makeup & Styling",
    groups: [
      {
        groupTitle: "MAKEUP",
        services: [
          { id: "mk-1", name: "Makeup & Styling Studio", href: "/services/makeup-studio" },
          { id: "mk-2", name: "Saree Draping", href: "/services/saree-draping" },
          { id: "mk-3", name: "Hair Styling for Women", href: "/services/hair-styling" },
          { id: "mk-4", name: "Salon for Women", href: "/services/salon-women" },
        ],
      },
      {
        groupTitle: "MEN SALON",
        services: [
          { id: "mk-5", name: "Salon for Men", href: "/services/salon-men" },
        ],
      },
    ],
  },
  cleaning: {
    id: "cleaning",
    title: "Cleaning & Pest Control",
    groups: [
      {
        groupTitle: "DEEP CLEANING",
        services: [
          { id: "cl-1", name: "Full Home Deep Cleaning", href: "/services/deep-cleaning" },
          { id: "cl-2", name: "Bathroom Sanitization", href: "/services/bathroom-cleaning" },
          { id: "cl-3", name: "Kitchen Deep Clean", href: "/services/kitchen-cleaning" },
          { id: "cl-4", name: "Sofa & Carpet Shampooing", href: "/services/sofa-cleaning" },
        ],
      },
      {
        groupTitle: "PEST CONTROL",
        services: [
          { id: "cl-5", name: "Cockroach Control", href: "/services/cockroach-control" },
          { id: "cl-6", name: "Termite Control", href: "/services/termite-control" },
          { id: "cl-7", name: "Bed Bugs Control", href: "/services/bed-bugs-control" },
        ],
      },
    ],
  },
  painting: {
    id: "painting",
    title: "Painting & Waterproofing",
    groups: [
      {
        groupTitle: "PAINTING",
        services: [
          { id: "pt-1", name: "Full Home Painting", href: "/services/home-painting" },
          { id: "pt-2", name: "Wall Repainting & Touchups", href: "/services/wall-repainting" },
          { id: "pt-3", name: "Exterior Wall Paint", href: "/services/exterior-painting" },
        ],
      },
      {
        groupTitle: "WATERPROOFING",
        services: [
          { id: "pt-4", name: "Terrace Waterproofing", href: "/services/terrace-waterproofing" },
          { id: "pt-5", name: "Wall Leakage Repair", href: "/services/leakage-repair" },
        ],
      },
    ],
  },
  movers: {
    id: "movers",
    title: "Movers & Storage",
    groups: [
      {
        groupTitle: "RELOCATION",
        services: [
          { id: "mv-1", name: "House Shifting", href: "/services/house-shifting" },
          { id: "mv-2", name: "Office Relocation", href: "/services/office-relocation" },
          { id: "mv-3", name: "Vehicle Transport", href: "/services/vehicle-transport" },
        ],
      },
      {
        groupTitle: "STORAGE",
        services: [
          { id: "mv-4", name: "Short Term Storage", href: "/services/short-storage" },
          { id: "mv-5", name: "Household Storage", href: "/services/household-storage" },
        ],
      },
    ],
  },
  renovation: {
    id: "renovation",
    title: "Renovation",
    groups: [
      {
        groupTitle: "HOME RENOVATION",
        services: [
          { id: "rn-1", name: "Full Flat Interior", href: "/services/interior-renovation" },
          { id: "rn-2", name: "Modular Kitchen", href: "/services/modular-kitchen" },
          { id: "rn-3", name: "Bathroom Remodeling", href: "/services/bathroom-renovation" },
          { id: "rn-4", name: "False Ceiling & Lighting", href: "/services/false-ceiling" },
        ],
      },
    ],
  },
  safety: {
    id: "safety",
    title: "Mosquito & Safety Net",
    groups: [
      {
        groupTitle: "NETTING SOLUTIONS",
        services: [
          { id: "sn-1", name: "Mosquito Mesh for Windows", href: "/services/window-mesh" },
          { id: "sn-2", name: "Balcony Safety Net", href: "/services/balcony-net" },
          { id: "sn-3", name: "Bird Netting Installation", href: "/services/bird-net" },
        ],
      },
    ],
  },
  more: {
    id: "more",
    title: "More Categories",
    groups: [
      {
        groupTitle: "SPECIALTY SERVICES",
        services: [
          { id: "mc-1", name: "EV Charger Installation", href: "/services/ev-charger" },
          { id: "mc-2", name: "Solar Panel Cleaning", href: "/services/solar-cleaning" },
          { id: "mc-3", name: "Smart Home Automation", href: "/services/smart-home" },
          { id: "mc-4", name: "Water Tank Disinfection", href: "/services/water-tank" },
        ],
      },
    ],
  },
};
