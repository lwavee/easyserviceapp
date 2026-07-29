export interface SubServicePackage {
  id: string;
  title: string;
  categorySection: string;
  rating: number;
  reviewsCount: number;
  price: number;
  duration: string;
  bullets: string[];
  image: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  locality: string;
  date: string;
  rating: number;
  comment: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  bannerTitle: string;
  bannerSubtitle: string;
  heroImage: string;
  rating: number;
  reviewsCount: number;
  packages: SubServicePackage[];
  faqs: FaqItem[];
  reviews: ReviewItem[];
}

export const SERVICES_DATABASE: Record<string, ServiceData> = {
  // ==========================================
  // CARPENTRY & WOODWORK
  // ==========================================
  carpentry: {
    slug: "carpentry",
    title: "Carpenters",
    bannerTitle: "Restore & Repair",
    bannerSubtitle: "Expert Carpentry by Verified Master Craftsmen",
    heroImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    rating: 4.5,
    reviewsCount: 6180,
    packages: [
      {
        id: "c-1",
        title: "Carpenter Consultation",
        categorySection: "Book a consultation",
        rating: 4.5,
        reviewsCount: 608,
        price: 199,
        duration: "1 hrs 30 mins",
        bullets: [
          "A certified carpenter visits, identifies the issue.",
          "Consultation fee will be adjusted in the final service cost."
        ],
        image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "c-2",
        title: "Door Repair & Installation Consultation",
        categorySection: "Doors & Windows",
        rating: 4.5,
        reviewsCount: 632,
        price: 199,
        duration: "2 hrs",
        bullets: [
          "Consultation fee will be adjusted in the final repair quote.",
          "Window installation, window hinge & lock repair, glass panel fixing."
        ],
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "c-3",
        title: "Furniture Repair & Restoration Consultation",
        categorySection: "Furniture & Storage",
        rating: 4.5,
        reviewsCount: 629,
        price: 199,
        duration: "2 hrs",
        bullets: [
          "Consultation fee will be adjusted in the final repair quote.",
          "Chair & table repair, sofa frame repair, wooden cabinet repair."
        ],
        image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "c-4",
        title: "Bed Assembly & Repair Consultation",
        categorySection: "Furniture & Storage",
        rating: 4.5,
        reviewsCount: 614,
        price: 199,
        duration: "2 hrs",
        bullets: [
          "Consultation fee will be adjusted in the final repair quote.",
          "Wooden bed assembly, cot & frame repair, fixing loose joints & screws."
        ],
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "c-5",
        title: "Wardrobe Assembly & Repair Consultation",
        categorySection: "Furniture & Storage",
        rating: 4.5,
        reviewsCount: 607,
        price: 199,
        duration: "2 hrs",
        bullets: [
          "Consultation fee will be adjusted in the final repair quote.",
          "Wardrobe assembly, sliding door wardrobe fixing, hinge & lock repair."
        ],
        image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "c-6",
        title: "Modular Kitchen Installation & Repair Consultation",
        categorySection: "Furniture & Storage",
        rating: 4.6,
        reviewsCount: 625,
        price: 199,
        duration: "2 hrs",
        bullets: [
          "Consultation fee will be adjusted in the final repair quote.",
          "Kitchen cabinet assembly & repair, drawer & shelf installation."
        ],
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [
      { question: "What types of carpentry services do you offer?", answer: "We offer door repair, bed assembly, wardrobe hinges, modular kitchen cabinet repair, and custom furniture fitting." },
      { question: "Are your carpenters trained and qualified?", answer: "Yes, all carpenters pass a 5-level background verification and trade assessment test." },
      { question: "Can you provide an estimate before starting work?", answer: "Our professional will inspect on-site and provide an exact upfront estimate before starting." }
    ],
    reviews: [
      { id: "r1", name: "Bhamini Desai", locality: "Whitefield", date: "May 2026", rating: 5, comment: "Kitchen cabinet looked loose suddenly. Setup became stable after the visit. Good fixing." },
      { id: "r2", name: "Myra Badal", locality: "Indiranagar", date: "May 2026", rating: 5, comment: "TV unit was hanging unevenly from one side. Fixed perfectly." },
      { id: "r3", name: "Anika Ahuja", locality: "HSR Layout", date: "May 2026", rating: 5, comment: "Wooden partition looked misaligned. Daily use movement fixed smoothly." }
    ]
  },

  // ==========================================
  // COOKING & CULINARY SERVICES
  // ==========================================
  cooking: {
    slug: "cooking",
    title: "Home Cook & Chef Services",
    bannerTitle: "Delicious Home Cooked Meals",
    bannerSubtitle: "Hygienic & Authentic Meals Prepared Right in Your Kitchen",
    heroImage: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 4210,
    packages: [
      {
        id: "cook-1",
        title: "Daily North & South Indian Meal Cook",
        categorySection: "Daily Cooking",
        rating: 4.8,
        reviewsCount: 1420,
        price: 299,
        duration: "2 hrs",
        bullets: [
          "Prepares fresh breakfast, lunch or dinner for up to 6 family members.",
          "Custom spice levels, oil preference, and complete kitchen cleanup."
        ],
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "cook-2",
        title: "Party & Event Chef Consultation",
        categorySection: "Party & Special Occasions",
        rating: 4.9,
        reviewsCount: 890,
        price: 499,
        duration: "4 hrs",
        bullets: [
          "Specialist chef for family gatherings, housewarming & birthday parties.",
          "Multi-course starters, main course curries & dessert prep."
        ],
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [
      { question: "Do cooks bring ingredients?", answer: "No, you provide raw groceries and vegetables. The cook prepares meals using your kitchen setup." },
      { question: "Are cooks background verified and hygienic?", answer: "Yes, all cooks undergo strict health checks, medical clearance, and identity verification." }
    ],
    reviews: [
      { id: "rc1", name: "Priya Sharma", locality: "Koramangala", date: "June 2026", rating: 5, comment: "The North Indian thali prepared by the chef tasted just like home! Very clean work." },
      { id: "rc2", name: "Rohan Nair", locality: "JP Nagar", date: "June 2026", rating: 5, comment: "Booked for weekend party of 15 guests. Biryani and starters were outstanding." }
    ]
  },
  "cook-north-indian": {
    slug: "cook-north-indian",
    title: "North Indian Gourmet Cook",
    bannerTitle: "Authentic North Indian Flavors",
    bannerSubtitle: "Rich Gravies, Paneer, Dal Makhani & Fresh Chapatis",
    heroImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewsCount: 3100,
    packages: [
      {
        id: "ni-1",
        title: "North Indian Daily Meal Chef",
        categorySection: "Daily Cooking",
        rating: 4.9,
        reviewsCount: 1100,
        price: 299,
        duration: "2 hrs",
        bullets: [
          "Prepares Roti/Paratha, Sabzi, Dal Makhani/Tadka, Rice & Salad.",
          "Hygienic preparation with customized oil and salt levels."
        ],
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [{ question: "Can the cook make stuffed parathas for breakfast?", answer: "Yes, our cooks are experts in Aloo, Paneer, and Gobi parathas." }],
    reviews: [{ id: "rni1", name: "Vikram Mehta", locality: "Bellandur", date: "May 2026", rating: 5, comment: "Soft phulkas and delicious Kadhai Paneer. Highly recommended!" }]
  },

  // ==========================================
  // SALON, HAIR CUTTING & MAKEUP ARTIST
  // ==========================================
  makeup: {
    slug: "makeup",
    title: "Makeup & Salon Services",
    bannerTitle: "Glamour & Beauty at Home",
    bannerSubtitle: "Certified Salon Stylists & Bridal Makeup Artists",
    heroImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewsCount: 5200,
    packages: [
      {
        id: "m-1",
        title: "Hair Cutting & Styling at Home",
        categorySection: "Hair Care",
        rating: 4.9,
        reviewsCount: 1840,
        price: 349,
        duration: "1 hrs",
        bullets: [
          "Precision haircut, blow-dry styling, split end trim & hair consultation.",
          "Single-use cape & sanitized professional shears."
        ],
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "m-2",
        title: "Party & HD Makeup Consultation",
        categorySection: "Makeup Studio",
        rating: 4.9,
        reviewsCount: 1250,
        price: 1499,
        duration: "2 hrs",
        bullets: [
          "HD waterproof party makeup, lash application & hair draping.",
          "Premium brands: MAC, Huda Beauty, NARS & Kryolan."
        ],
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "m-3",
        title: "Full Body Glow Salon Package",
        categorySection: "Salon & Spa",
        rating: 4.8,
        reviewsCount: 980,
        price: 999,
        duration: "2 hrs 30 mins",
        bullets: [
          "Rica waxing, Cheryl's facial, pedicure & manicure combo.",
          "Disposables & mess-free cleanup after service."
        ],
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [
      { question: "Are salon beauticians trained and hygienic?", answer: "Yes, beauticians wear masks, use disposable kits, and sanitize all tools before every appointment." }
    ],
    reviews: [
      { id: "rm1", name: "Kavya Menon", locality: "Indiranagar", date: "June 2026", rating: 5, comment: "Amazing haircut and blow dry at home! Super convenient." }
    ]
  },
  "salon-men": {
    slug: "salon-men",
    title: "Men's Haircut & Grooming",
    bannerTitle: "Barber & Grooming at Home",
    bannerSubtitle: "Precision Haircuts, Beard Styling & Relaxing Head Massage",
    heroImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 3400,
    packages: [
      {
        id: "sm-1",
        title: "Men's Haircut & Beard Trim Combo",
        categorySection: "Grooming Packages",
        rating: 4.8,
        reviewsCount: 1520,
        price: 299,
        duration: "45 mins",
        bullets: [
          "Custom haircut, razor edge lining, beard shape & head wash.",
          "Sanitized clippers and disposable neck strip."
        ],
        image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [{ question: "Does the barber bring clean tools?", answer: "Yes, tools are UV-sanitized and blade replaced in front of you." }],
    reviews: [{ id: "rsm1", name: "Karthik Raja", locality: "Sarjapur", date: "May 2026", rating: 5, comment: "Great fade haircut and beard trimming at home." }]
  },

  // ==========================================
  // CLEANING & PEST CONTROL
  // ==========================================
  cleaning: {
    slug: "cleaning",
    title: "Deep Home Cleaning",
    bannerTitle: "Sparkling Clean Home",
    bannerSubtitle: "Mechanized Floor Scrubbing & Hospital-Grade Sanitization",
    heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewsCount: 8900,
    packages: [
      {
        id: "cl-1",
        title: "Full Home Deep Cleaning",
        categorySection: "Home Deep Cleaning",
        rating: 4.9,
        reviewsCount: 3100,
        price: 1499,
        duration: "5 hrs",
        bullets: [
          "Living room, bedroom, balcony, kitchen degreasing & bathroom scrub.",
          "Uses Taski eco-friendly chemicals & single-disc floor scrubbers."
        ],
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: "cl-2",
        title: "Sofa & Carpet Shampooing",
        categorySection: "Upholstery Care",
        rating: 4.8,
        reviewsCount: 1650,
        price: 499,
        duration: "1 hrs 30 mins",
        bullets: [
          "Injection-extraction foam shampooing & stain removal.",
          "Dries completely in 2-3 hours with zero lingering odor."
        ],
        image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [
      { question: "Do I need to supply cleaning machines?", answer: "No, our team arrives with vacuum cleaners, scrubbing machines, and eco-friendly chemicals." }
    ],
    reviews: [
      { id: "rcl1", name: "Ananya Roy", locality: "Koramangala", date: "June 2026", rating: 5, comment: "Left my 3BHK flat looking brand new. Kitchen grease is 100% gone." }
    ]
  },

  // ==========================================
  // REPAIRING & APPLIANCES
  // ==========================================
  electrician: {
    slug: "electrician",
    title: "Electrician Services",
    bannerTitle: "Fast & Safe Electrical Repairs",
    bannerSubtitle: "Certified Electricians for Wiring, Switches & Light Fitting",
    heroImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 7200,
    packages: [
      {
        id: "el-1",
        title: "Electrical Inspection & Fault Repair",
        categorySection: "Book a consultation",
        rating: 4.8,
        reviewsCount: 940,
        price: 199,
        duration: "1 hrs",
        bullets: [
          "Short circuit troubleshooting, MCB tripping & voltage earthing check.",
          "Fee fully adjusted against final repair bill."
        ],
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [{ question: "Are your electricians certified?", answer: "Yes, licensed electricians trained in safety protocols." }],
    reviews: [{ id: "rel1", name: "Suresh P", locality: "Jayanagar", date: "May 2026", rating: 5, comment: "Diagnosed MCB tripping problem in 15 mins." }]
  },

  plumbing: {
    slug: "plumbing",
    title: "Plumbing Services",
    bannerTitle: "Leakproof Plumbing Solutions",
    bannerSubtitle: "Express Dispatch Plumbers for Leaks, Blockages & Taps",
    heroImage: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=1200&auto=format&fit=crop",
    rating: 4.7,
    reviewsCount: 5400,
    packages: [
      {
        id: "pl-1",
        title: "Plumbing Leak & Blockage Consultation",
        categorySection: "Book a consultation",
        rating: 4.7,
        reviewsCount: 820,
        price: 199,
        duration: "1 hrs",
        bullets: [
          "Drain blockage unclogging, tap dripping & hidden leak detection.",
          "Inspection fee adjusted in final bill."
        ],
        image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [{ question: "How quickly can a plumber arrive?", answer: "We offer express dispatch within 60 minutes for plumbing emergencies." }],
    reviews: [{ id: "rpl1", name: "Deepak Verma", locality: "Indiranagar", date: "June 2026", rating: 5, comment: "Unclogged kitchen sink pipe quickly." }]
  },

  "ac-repair": {
    slug: "ac-repair",
    title: "AC Repair & Servicing",
    bannerTitle: "Chilling AC Performance",
    bannerSubtitle: "Deep Foam Jet Servicing, Gas Refill & Inverter Board Fix",
    heroImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    rating: 4.9,
    reviewsCount: 9400,
    packages: [
      {
        id: "ac-1",
        title: "AC Foam Jet Deep Servicing",
        categorySection: "AC Servicing",
        rating: 4.9,
        reviewsCount: 2100,
        price: 499,
        duration: "1 hrs 30 mins",
        bullets: [
          "Indoor foam jet wash, outdoor high-pressure wash & filter sanitization.",
          "Restores maximum cooling efficiency with 30-day warranty."
        ],
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop"
      }
    ],
    faqs: [{ question: "What is included in AC jet service?", answer: "Includes deep foam wash of cooling coils, blower fan, drain tray, and high pressure outdoor wash." }],
    reviews: [{ id: "rac1", name: "Amitabh Sen", locality: "Whitefield", date: "May 2026", rating: 5, comment: "Cooling is ice cold now after the jet foam wash!" }]
  }
};

// ==========================================
// DYNAMIC MATCHING ENGINE FOR ANY SLUG
// ==========================================
export function getServiceDataBySlug(slug: string, city: string = "Bangalore"): ServiceData {
  const normSlug = slug.toLowerCase();

  // If exact match in database
  if (SERVICES_DATABASE[normSlug]) {
    return SERVICES_DATABASE[normSlug];
  }

  // Format title from slug
  const titleWords = normSlug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  const formattedTitle = titleWords.join(" ");

  // Default Image & Package sets based on keywords
  let categorySection = "General Service";
  let bannerTitle = `${formattedTitle} Experts`;
  let bannerSubtitle = `Top Rated Doorstep ${formattedTitle} in ${city}`;
  let heroImage = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop";

  let packages: SubServicePackage[] = [];

  if (normSlug.includes("cook") || normSlug.includes("chef") || normSlug.includes("food") || normSlug.includes("kitchen")) {
    heroImage = "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop";
    bannerTitle = `Authentic ${formattedTitle} Chef`;
    bannerSubtitle = `Hygienic & Delicious Meal Prep in Your Kitchen`;
    categorySection = "Culinary & Meals";

    packages = [
      {
        id: `${normSlug}-1`,
        title: `${formattedTitle} Meal Preparation`,
        categorySection: "Daily Cooking",
        rating: 4.8,
        reviewsCount: 420,
        price: 299,
        duration: "2 hrs",
        bullets: [
          `Specialist cook for authentic ${formattedTitle} recipes & daily meals.`,
          "Customized taste, spice level, and thorough kitchen cleanup post cooking."
        ],
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: `${normSlug}-2`,
        title: `Special Party & Event Chef for ${formattedTitle}`,
        categorySection: "Special Events",
        rating: 4.9,
        reviewsCount: 310,
        price: 599,
        duration: "4 hrs",
        bullets: [
          "Gourmet chef for up to 15 guests with multi-course meal preparation.",
          "Pre-event menu planning and customized dish presentation."
        ],
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=400&auto=format&fit=crop"
      }
    ];
  } else if (normSlug.includes("hair") || normSlug.includes("salon") || normSlug.includes("cut") || normSlug.includes("makeup") || normSlug.includes("beauty")) {
    heroImage = "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop";
    bannerTitle = `Professional ${formattedTitle}`;
    bannerSubtitle = `Certified Stylists & Salon Specialists at Your Doorstep`;
    categorySection = "Hair & Beauty";

    packages = [
      {
        id: `${normSlug}-1`,
        title: `${formattedTitle} Service & Styling`,
        categorySection: "Salon & Styling",
        rating: 4.9,
        reviewsCount: 680,
        price: 349,
        duration: "1 hrs",
        bullets: [
          `Certified beautician for ${formattedTitle} with branded products.`,
          "Sanitized equipment, single-use capes & zero mess guarantee."
        ],
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: `${normSlug}-2`,
        title: `Premium Package for ${formattedTitle}`,
        categorySection: "Grooming Packages",
        rating: 4.9,
        reviewsCount: 450,
        price: 799,
        duration: "1 hrs 45 mins",
        bullets: [
          "Complete makeover combo including deep conditioning & styling.",
          "Uses top international salon products."
        ],
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400&auto=format&fit=crop"
      }
    ];
  } else if (normSlug.includes("clean") || normSlug.includes("wash") || normSlug.includes("pest") || normSlug.includes("sofa")) {
    heroImage = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop";
    bannerTitle = `Deep ${formattedTitle}`;
    bannerSubtitle = `Hospital-Grade Sanitization & Mechanized Cleaning`;
    categorySection = "Cleaning & Hygiene";

    packages = [
      {
        id: `${normSlug}-1`,
        title: `Full ${formattedTitle} Package`,
        categorySection: "Deep Cleaning",
        rating: 4.9,
        reviewsCount: 890,
        price: 499,
        duration: "2 hrs",
        bullets: [
          `Mechanized deep cleaning & stain removal for ${formattedTitle}.`,
          "Uses Taski eco-friendly chemicals & high-suction extraction."
        ],
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=400&auto=format&fit=crop"
      }
    ];
  } else if (normSlug.includes("paint") || normSlug.includes("wall") || normSlug.includes("leak")) {
    heroImage = "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200&auto=format&fit=crop";
    bannerTitle = `Professional ${formattedTitle}`;
    bannerSubtitle = `Dust-Free Mechanized Sanding & Laser Precision Finish`;
    categorySection = "Painting & Waterproofing";

    packages = [
      {
        id: `${normSlug}-1`,
        title: `${formattedTitle} Consultation & Inspection`,
        categorySection: "Book a consultation",
        rating: 4.8,
        reviewsCount: 540,
        price: 199,
        duration: "1 hrs 30 mins",
        bullets: [
          "Laser wall measurement, moisture check & shade consultation.",
          "Consultation fee 100% adjusted in final bill."
        ],
        image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=400&auto=format&fit=crop"
      }
    ];
  } else {
    // Default Repair / Handyman fallback with matched images
    heroImage = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop";
    packages = [
      {
        id: `${normSlug}-1`,
        title: `${formattedTitle} Consultation`,
        categorySection: "Book a consultation",
        rating: 4.6,
        reviewsCount: 410,
        price: 199,
        duration: "1 hrs 30 mins",
        bullets: [
          `Certified professional visits your home to inspect ${formattedTitle}.`,
          "Consultation fee will be adjusted in the final service cost."
        ],
        image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=400&auto=format&fit=crop"
      },
      {
        id: `${normSlug}-2`,
        title: `${formattedTitle} Fitting & Repair`,
        categorySection: "Standard Repair",
        rating: 4.7,
        reviewsCount: 320,
        price: 299,
        duration: "2 hrs",
        bullets: [
          "Full service execution using authentic spare parts.",
          "30-day rework warranty with digital tax invoice."
        ],
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400&auto=format&fit=crop"
      }
    ];
  }

  return {
    slug: normSlug,
    title: formattedTitle,
    bannerTitle,
    bannerSubtitle,
    heroImage,
    rating: 4.7,
    reviewsCount: 2890,
    packages,
    faqs: [
      { question: `What is included in ${formattedTitle}?`, answer: "Includes professional inspection, diagnosis, doorstep service execution, and 30-day warranty cover." },
      { question: "Are your service technicians verified?", answer: "Yes, all professionals pass a 5-level background check and skill trade test." }
    ],
    reviews: [
      { id: "dr1", name: "Neha Gupta", locality: "HSR Layout", date: "June 2026", rating: 5, comment: `Punctual technician and excellent work quality for ${formattedTitle}.` },
      { id: "dr2", name: "Aman Malhotra", locality: "Indiranagar", date: "June 2026", rating: 5, comment: "Very satisfied with the quick turnaround and transparent pricing." }
    ]
  };
}
