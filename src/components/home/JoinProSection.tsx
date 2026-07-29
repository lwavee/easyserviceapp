"use client";

import Link from "next/link";
import { Briefcase, ArrowRight } from "lucide-react";

export default function JoinProSection() {
  return (
    <section className="py-16 md:py-24 bg-background border-t border-border/40 text-center">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="bg-gradient-to-b from-blue-50/60 via-card to-background dark:from-blue-950/40 dark:via-card dark:to-background border border-blue-200/80 dark:border-blue-900/60 rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          
          {/* Decorative Icon */}
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
            <Briefcase className="w-8 h-8" />
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">
            Are you a skilled professional?
          </h3>

          <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
            Elevate your business by joining Easy Service as a Service Expert. Highlight your expertise, engage with homeowners, and expand your reach across your city.
          </p>

          <Link
            href="/employee"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm sm:text-base shadow-xl hover:shadow-blue-500/25 transition-all"
          >
            Join Our Pro Network <ArrowRight className="w-5 h-5" />
          </Link>

        </div>
      </div>
    </section>
  );
}
