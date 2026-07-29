"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const banners = [
  {
    title: "Reliable home repair services",
    subtitle: "Electricians • Plumbers • Carpenters",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop",
    href: "/services/handyman",
    btnText: "Book Now",
  },
  {
    title: "AC Servicing & Jet Cleaning",
    subtitle: "Up to 25% Off on Summer Packs",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    href: "/services/ac-repair",
    btnText: "Explore Packs",
  },
  {
    title: "Deep Home & Kitchen Spa",
    subtitle: "Trained & Verified Cleaning Crew",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop",
    href: "/services/cleaning",
    btnText: "View Packages",
  },
];

export default function PromoBanners() {
  return (
    <section className="py-6 md:py-10 bg-background w-full">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Desktop View: 3 Wide Columns Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
          {banners.map((banner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="relative min-h-[250px] rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-border/40"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${banner.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent" />

              <div className="relative z-10 p-6 flex flex-col justify-between h-full min-h-[250px]">
                <div className="max-w-[80%] space-y-2">
                  <h3 className="text-xl lg:text-2xl font-extrabold text-white leading-tight">
                    {banner.title}
                  </h3>
                  <p className="text-slate-200 text-sm font-medium">
                    {banner.subtitle}
                  </p>
                </div>

                <div>
                  <Link href={banner.href}>
                    <button className="px-5 py-2 bg-white text-slate-900 font-extrabold text-sm rounded-xl shadow-md hover:bg-slate-100 transition-colors">
                      {banner.btnText}
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View: Single Featured Card matching Screenshot 1 */}
        <div className="block md:hidden">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative min-h-[220px] rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-border/40"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent" />

            <div className="relative z-10 p-6 flex flex-col justify-between h-full min-h-[220px]">
              <div className="max-w-[70%] space-y-2">
                <h3 className="text-2xl font-extrabold text-white leading-tight tracking-tight">
                  Reliable home repair services
                </h3>
                <div className="text-slate-200 text-sm font-medium leading-relaxed">
                  <p>Electricians</p>
                  <p>Plumbers</p>
                  <p>Carpenters</p>
                </div>
              </div>

              <div className="pt-4">
                <Link href="/services/handyman">
                  <button className="px-6 py-2.5 bg-white text-slate-900 font-extrabold text-sm rounded-xl shadow-md hover:bg-slate-100 transition-colors">
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
