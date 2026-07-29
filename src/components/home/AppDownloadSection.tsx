"use client";

import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function AppDownloadSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 via-background to-muted/20 border-y border-border/40 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: App Graphic Preview */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-emerald-600/20 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative bg-card border border-border/80 rounded-3xl p-6 shadow-2xl overflow-hidden">
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-border">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                    ES
                  </div>
                  <div>
                    <h4 className="font-extrabold text-foreground text-sm">Easy Service Doorstep App</h4>
                    <span className="text-xs text-muted-foreground font-medium">4.9 ★ (120,000+ Downloads)</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-muted/60 rounded-2xl border border-border/60 flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">⚡ Quick Booking Instant Pro</span>
                    <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">ACTIVE</span>
                  </div>
                  <div className="p-3 bg-muted/60 rounded-2xl border border-border/60 flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">🛡️ 30-Day Free Warranty Cover</span>
                    <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full">FREE</span>
                  </div>
                  <div className="p-3 bg-muted/60 rounded-2xl border border-border/60 flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">💳 Secure Online Payments</span>
                    <span className="text-[10px] font-extrabold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-full">VERIFIED</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground">
                  <span>Available on Android & iOS</span>
                  <span className="text-blue-600 dark:text-blue-400">v2.4.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Badges */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-wider">
              Mobile App Experience
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
              Get Things Done Easily. Download the Easy Service App Today!
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Book appointments, manage projects, and stay connected with doorstep service experts — all on the go!
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-foreground">Easy booking and appointment scheduling</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-foreground">Secure online payments & instant invoices</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-foreground">Manage communication with service providers in real-time</span>
              </div>
            </div>

            {/* Play Store & App Store Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="/download"
                className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-lg flex items-center gap-3 transition-all border border-slate-700"
              >
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wide">GET IT ON</span>
                  <span className="text-sm font-bold text-white">Google Play</span>
                </div>
              </a>

              <a
                href="/download"
                className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-lg flex items-center gap-3 transition-all border border-slate-700"
              >
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wide">DOWNLOAD ON THE</span>
                  <span className="text-sm font-bold text-white">App Store</span>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
