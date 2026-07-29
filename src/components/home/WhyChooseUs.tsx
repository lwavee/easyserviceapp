"use client";

import { ShieldCheck, Clock, Headphones } from "lucide-react";
import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-28 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Timeline Feature List */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3">
                Why choose Easy Service?
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                With Easy Service you will find the best Professionals in the area, whatever your doorstep need.
              </p>
            </div>

            <div className="space-y-8 relative before:absolute before:left-6 before:top-8 before:bottom-8 before:w-0.5 before:border-l-2 before:border-dashed before:border-border/80">
              
              {/* Feature 1 */}
              <div className="relative flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20 relative z-10">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    Verified & vetted professionals
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Get service from trusted and verified partners with professional skills, identity verification, and hands-on experience.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="relative flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20 relative z-10">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    Matched to your needs
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Avail tailored, service-specific options according to your precise needs, schedule, and custom preferences.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="relative flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20 relative z-10">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    Customer support at every step
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Ensuring smooth connections, 30-day rework warranty, and transparent assistance at every step for our users.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Hero Graphic Card & 8M+ / 4M+ Stats Overlay (HomeTriangle Style) */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="relative w-full max-w-xl mx-auto lg:max-w-none">
              
              {/* Outer Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-emerald-500/20 rounded-[36px] blur-2xl pointer-events-none" />

              {/* Image Card Container */}
              <div className="relative rounded-[32px] overflow-hidden border border-border/80 bg-card shadow-2xl aspect-[4/3] sm:aspect-[16/10]">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"
                  alt="Verified Service Expert"
                  className="w-full h-full object-cover"
                />

                {/* Gradient Overlay for bottom text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Floating Badge (HomeTriangle Style: 8M+ Projects & 4M+ Customers) */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-blue-600/90 dark:bg-blue-900/90 backdrop-blur-md border border-blue-400/30 rounded-2xl p-5 shadow-2xl text-white">
                  <div className="grid grid-cols-2 gap-4 text-center divide-x divide-white/20">
                    <div className="flex flex-col items-center">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">8M+</span>
                      <span className="text-xs sm:text-sm font-semibold text-blue-100 mt-0.5">Completed Projects</span>
                    </div>
                    <div className="flex flex-col items-center pl-4">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight">4M+</span>
                      <span className="text-xs sm:text-sm font-semibold text-blue-100 mt-0.5">Happy Customers</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
